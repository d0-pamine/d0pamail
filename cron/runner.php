<?php
/**
 * Cron runner for hosts without cron (Windows VPS).
 * Runs the other cron scripts on schedule:
 *   - process_scheduled.php: every minute
 *   - reset_cycle.php:       every 6 hours (00:00 / 06:00 / 12:00 / 18:00)
 *   - purge_inactive.php:    daily at 03:30
 *
 * Run: php cron/runner.php        (startup task "d0pamail Cron" / service)
 */
if (PHP_SAPI !== 'cli') exit(1);

$home = dirname(__DIR__);
$php = PHP_BINARY;
$stateDir = $home . '/state';
if (!is_dir($stateDir)) @mkdir($stateDir, 0750, true);

function runner_job(string $php, string $script, string $stateDir): void {
    $out = [];
    $code = 0;
    @exec(escapeshellarg($php) . ' ' . escapeshellarg($script) . ' 2>&1', $out, $code);
    if ($code !== 0) {
        @file_put_contents($stateDir . '/cron_errors.txt',
            date('c') . ' ' . basename($script) . " exit=$code " . implode(' | ', array_slice($out, -3)) . "\n",
            FILE_APPEND);
    }
}

$lastResetHour = '';
$lastPurgeDay = '';
while (true) {
    runner_job($php, __DIR__ . '/process_scheduled.php', $stateDir);

    $ymdH = date('YmdH');
    if (date('i') === '00' && in_array((int)date('G'), [0, 6, 12, 18], true) && $lastResetHour !== $ymdH) {
        runner_job($php, __DIR__ . '/reset_cycle.php', $stateDir);
        $lastResetHour = $ymdH;
    }

    $ymd = date('Ymd');
    if (date('Hi') === '0330' && $lastPurgeDay !== $ymd) {
        runner_job($php, __DIR__ . '/purge_inactive.php', $stateDir);
        $lastPurgeDay = $ymd;
    }

    sleep(max(5, 60 - (int)date('s')));
}
