<?php
/**
 * d0pamail SMTP receiver (catch-all) for hosts without cPanel/IMAP.
 * Listens on port 25, accepts mail for any address @MAIL_DOMAIN and
 * delivers it with the shared parser (includes/mail_parser.php).
 *
 * Run: php pipe/smtp_server.php        (startup task "d0pamail SMTP" / service)
 */
if (PHP_SAPI !== 'cli') exit(1);

$home = dirname(__DIR__);
require_once $home . '/includes/config.php';
require_once $home . '/includes/db.php';
require_once $home . '/includes/mail_parser.php';

const SMTP_PORT = 25;
const SMTP_MAX_SIZE = 12582912;   // 12 MB hard cap per message

function smtp_log(string $line): void {
    $f = STATE_DIR . '/smtp.log';
    @file_put_contents($f, date('c') . ' ' . $line . "\n", FILE_APPEND);
    if (@filesize($f) > 1048576) {              // keep the log small
        $lines = @file($f) ?: [];
        @file_put_contents($f, implode('', array_slice($lines, -500)));
    }
}

function smtp_send($conn, string $line): void {
    @fwrite($conn, $line . "\r\n");
}

function smtp_read_line($conn): ?string {
    $line = @fgets($conn, 2048);
    if ($line === false) return null;
    return rtrim($line, "\r\n");
}

function smtp_handle($conn): void {
    stream_set_timeout($conn, 30);
    smtp_send($conn, '220 ' . MAIL_DOMAIN . ' ESMTP d0pamail');
    $helo = ''; $from = ''; $rcpts = [];
    while (true) {
        $line = smtp_read_line($conn);
        if ($line === null) break;
        $up = strtoupper($line);

        if (str_starts_with($up, 'EHLO') || str_starts_with($up, 'HELO')) {
            $helo = trim(substr($line, 4));
            if (str_starts_with($up, 'EHLO')) {
                smtp_send($conn, '250-' . MAIL_DOMAIN);
                smtp_send($conn, '250-SIZE ' . SMTP_MAX_SIZE);
                smtp_send($conn, '250-8BITMIME');
                smtp_send($conn, '250 OK');
            } else {
                smtp_send($conn, '250 ' . MAIL_DOMAIN);
            }
        } elseif (str_starts_with($up, 'MAIL FROM:')) {
            if (preg_match('/<([^>]*)>/', $line, $m)) $from = $m[1];
            else $from = trim(substr($line, 10));
            $rcpts = [];
            smtp_send($conn, '250 OK');
        } elseif (str_starts_with($up, 'RCPT TO:')) {
            if (preg_match('/<([^>]*)>/', $line, $m)) $addr = strtolower(trim($m[1]));
            else $addr = strtolower(trim(substr($line, 8)));
            $domain = substr(strrchr($addr, '@') ?: '', 1);
            if ($from !== '' && filter_var($addr, FILTER_VALIDATE_EMAIL) && strtolower($domain) === strtolower(MAIL_DOMAIN)) {
                $rcpts[] = $addr;
                smtp_send($conn, '250 OK');
            } else {
                smtp_send($conn, '550 5.1.1 No such user here');
            }
        } elseif (str_starts_with($up, 'DATA')) {
            if (!$rcpts || $from === '') { smtp_send($conn, '503 5.5.1 Need MAIL and RCPT first'); continue; }
            smtp_send($conn, '354 End data with <CR><LF>.<CR><LF>');
            $raw = ''; $tooBig = false;
            while (true) {
                $chunk = @fgets($conn, 8192);
                if ($chunk === false) break;
                if ($chunk === ".\r\n" || $chunk === ".\n") break;
                if (str_starts_with($chunk, '..')) $chunk = substr($chunk, 1);   // dot-unstuffing
                if (strlen($raw) + strlen($chunk) > SMTP_MAX_SIZE) { $tooBig = true; continue; }
                if (!$tooBig) $raw .= $chunk;
            }
            if ($tooBig) {
                smtp_log('too big from=' . $from . ' rcpt=' . implode(',', $rcpts));
                smtp_send($conn, '552 5.3.4 Message too big');
                $raw = ''; $rcpts = []; $from = ''; $helo = '';
                continue;
            }

            $received = 'Received: from ' . ($helo !== '' ? preg_replace('/[^\w.\-\[\]:]/', '', $helo) : 'unknown')
                      . ' by ' . MAIL_DOMAIN . ' (d0pamail SMTP) with ESMTP; ' . date('r') . "\r\n";
            $rawFull = $received . $raw;
            $parsed = mp_parse_mail($rawFull);

            $accepted = false; $err = '';
            foreach (array_unique($rcpts) as $rcpt) {
                try {
                    $r = mp_deliver($parsed, $rcpt, $rawFull);
                    if ($r === 'ok' || $r === 'daemon' || $r === 'unknown') $accepted = true;
                    else $err = $r;
                } catch (Throwable $e) {
                    $err = $e->getMessage();
                }
            }
            if ($accepted) {
                smtp_log('accepted from=' . $from . ' rcpt=' . implode(',', $rcpts) . ' size=' . strlen($raw));
                smtp_send($conn, '250 2.0.0 OK queued');
            } else {
                smtp_log('FAILED from=' . $from . ' rcpt=' . implode(',', $rcpts) . ' err=' . $err);
                smtp_send($conn, '451 4.3.0 Temporary local problem, try again later');
            }
            $raw = ''; $rcpts = []; $from = ''; $helo = '';
        } elseif ($up === 'RSET') {
            $from = ''; $rcpts = [];
            smtp_send($conn, '250 OK');
        } elseif ($up === 'NOOP') {
            smtp_send($conn, '250 OK');
        } elseif ($up === 'QUIT') {
            smtp_send($conn, '221 Bye');
            break;
        } else {
            smtp_send($conn, '502 5.5.1 Command not implemented');
        }
    }
}

$server = @stream_socket_server('tcp://0.0.0.0:' . SMTP_PORT, $errno, $errstr);
if (!$server) {
    fwrite(STDERR, "SMTP bind failed: $errstr ($errno)\n");
    smtp_log("bind failed on port " . SMTP_PORT . ": $errstr ($errno)");
    exit(1);
}
smtp_log('listening on port ' . SMTP_PORT);
while (true) {
    $conn = @stream_socket_accept($server, 3600);
    if (!$conn) continue;
    try { smtp_handle($conn); }
    catch (Throwable $e) { smtp_log('handler error: ' . $e->getMessage()); }
    @fclose($conn);
}
