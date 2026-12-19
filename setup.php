<?php
/**
 * d0pamail installer.
 *
 * Creates the database schema, seeds the default settings and the first
 * admin account, and applies the latest migrations. Safe to re-run: every
 * step is idempotent.
 *
 * Usage (SSH or cPanel → Terminal):
 *     php setup.php
 *
 * CLI only — web requests are refused with 403.
 */
if (PHP_SAPI !== 'cli') {
    http_response_code(403);
    exit("CLI only\n");
}

require_once __DIR__ . '/includes/db.php';

try {
    db();                       // connect early so bad credentials fail loudly
    echo "Connected to database.\n";

    db_install();
    echo "Schema ready: tables, default settings and seed admin created.\n";

    db_migrate();
    echo "Migrations applied.\n";

    echo "Admin login: " . ADMIN_EMAIL . "\n";
    echo "Done. Sign in at /admin/ and change the admin password right away.\n";
} catch (Throwable $e) {
    fwrite(STDERR, "Setup failed: " . $e->getMessage() . "\n");
    exit(1);
}
