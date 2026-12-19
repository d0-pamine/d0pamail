<h1 align="center">d0pamail</h1>

<p align="center">A self-hosted temporary mailbox for sending, receiving and scheduling email.<br />English, فارسی and Русский · PHP and MySQL · cPanel / VPS deployment</p>

<p align="center">
  <a href="https://github.com/d0-pamine/d0pamail">Repository</a> &nbsp; · &nbsp;
  <a href="#installation">Install</a> &nbsp; · &nbsp;
  <a href="#architecture">Architecture</a> &nbsp; · &nbsp;
  <a href="#configuration">Configuration</a> &nbsp; · &nbsp;
  <a href="#credits">Credits</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/PHP-8.0%2B-777BB4?logo=php&logoColor=white" alt="PHP 8.0+" />
  <img src="https://img.shields.io/badge/MySQL-MariaDB-4479A1?logo=mysql&logoColor=white" alt="MySQL / MariaDB" />
  <img src="https://img.shields.io/badge/build-none-brightgreen" alt="No build step" />
  <img src="https://img.shields.io/badge/UI-EN%20%7C%20FA%20%7C%20RU-1f6feb" alt="English, Persian, Russian" />
  <img src="https://img.shields.io/badge/license-MIT-green" alt="MIT License" />
</p>

<p align="center"><sub>Pick an address on your own domain. Send, receive, attach files, catch one-time codes and schedule mail — then let the inbox wipe itself on a timer.</sub></p>

## What a mailbox can do

| In the inbox | On the server |
| --- | --- |
| Receive a message and open its attachments | The IMAP poller (or the built-in SMTP receiver) reads incoming mail and routes it by recipient. |
| Compose a reply or schedule it for later | The send endpoint delivers straight to the recipient's MX. A cron job fires the scheduled queue. |
| Switch between English, فارسی (RTL) and Русский | The whole interface — landing page, mail client and admin panel — is trilingual, with light and dark themes. |

| Mail client | Admin panel |
| :---: | :---: |
| `index.html` — landing page + full mailbox (single file, no build step) | `admin/index.html` — stats, accounts, requests, messages, files, scheduled queue, settings, maintenance |

<details>
<summary><b>Mobile view, themes and administration</b></summary>

- The mail client is fully responsive: the inbox, reading pane, composer and QR modal adapt to phones.
- Light and dark themes are one click apart and the choice is remembered by the browser.
- The admin panel is a separate single-file app at `/admin/`, protected by the same account system (admin role only).
- The landing page ships with `WebApplication` JSON-LD, Open Graph tags and a generator that suggests a password for a new address.

</details>

## Before you deploy

Use a mail domain you control and a dedicated catch-all mailbox (or open port 25 to the built-in SMTP receiver). Check your host's outbound mail policy, cron support and database access first. Confirm your retention settings before inviting users. Temporary addresses are unsuitable for long-term account recovery.

Then read the next section for the feature reference, admin controls and the exact thing every self-hoster trips over: `.htaccess` ships with production host rules that you must edit for your own domain.

<details>
<summary><b>Feature reference and admin controls</b></summary>

## Features

- **⚡ 10-second signup** — pick a username and a password. No phone, no captcha, no personal data.
- **📥 Real receiving** — two interchangeable paths:
  - *cPanel / shared hosting:* a catch-all mailbox + `cron/imap_poll.php` (every minute, PHP `imap` extension with a built-in raw-socket IMAP client as fallback) delivers mail from any external sender into the right inbox.
  - *VPS / no-IMAP hosts:* `pipe/smtp_server.php` listens on port 25 as a catch-all SMTP server, or an MTA can pipe raw mail into `pipe/pipe.php`.
  - Both paths share `includes/mail_parser.php` (RFC-2047 headers, nested multipart, base64/quoted-printable, inline + attachment parts, sender MIME preserved).
- **🧹 Dedupe & sanity filters** — exact dedupe by `Message-ID` (SHA-256) plus a 5-minute from+subject fuzzy dedupe; mailer-daemon bounces and auto-responders are filtered out before they reach an inbox.
- **📤 Real sending** — `includes/mailer.php` builds a proper MIME message (UTF-8 text + HTML twin, attachments) and delivers **directly to the recipient's MX** over SMTP (opportunistic STARTTLS, plaintext retry if the handshake fails), with the local MTA via `mail()` as a fallback and for same-domain delivery.
- **🔑 Automatic OTP extraction** — one-time codes in unread mail are detected in the client and shown in a big card with a one-click copy button.
- **📎 Attachments both ways** — up to 2 MB per file (free: 1 outgoing attachment, premium: 5, admin: 10). Incoming mail caps at 10 attachments and 2× the upload limit in aggregate. Files are stored with random names outside the public path.
- **⏰ Scheduled sending** — write now, pick a date and time (up to 90 days ahead, Tehran wall-clock), watch the live countdown; the cron fires it on schedule. One scheduled mail per calendar day, max 5 pending, optional single attachment up to 1 MB.
- **📱 QR scan-to-login** — mint a single-use, 10-minute login token (64-hex random value) and render it as a QR on screen; scan it with a phone and that device lands inside the account, already signed in. Replay-proof: tokens are marked used on first scan.
- **🌍 Trilingual UI** — English, فارسی (full RTL) and Русский, switchable from the navbar and persisted to the session and the account.
- **🌗 Dark / light theme** with the whole design system.
- **💎 Premium tier** — per-plan limits, `$10` default price, 30-day grants, per-user quota overrides set by an admin.
- **🧾 EML export** — export any message (with attachments) as a standard `.eml` file that opens in Outlook, Thunderbird or Apple Mail.
- **🛡 Hardened by default** — bcrypt + server-side pepper, login rate-limiting (10 fails / 15 min per email and per IP), registration throttling (20/hour/IP), password policy (8+ chars, letter + number), per-account MySQL `GET_LOCK` serialization for send and schedule quota races, session regeneration on login, `httponly` + `SameSite=Lax` cookies, security headers and private-directory blocks via `.htaccess`.

### Admin panel (trilingual)

- 📊 **Stats** — accounts, premium count, messages (inbox / sent), attachments, sends this cycle, cycles, orphan files on disk, database size.
- 👥 **Accounts** — promote/demote premium with a custom day count, set per-user quota overrides (send / inbox / attachment), delete accounts (never admins), pending-request badges.
- 🎁 **Requests queue** — users ask for more quota with a reason; admins approve or reject with a note. Approving a quota request applies the override instantly; approving `premium` grants 30 days.
- 📨 **Message viewer & moderation** — browse messages across all accounts, read the body, delete individual messages.
- 🏋️ **Heavy-message explorer** — filter by attachment kind (images / video / audio / PDF / archives / text) and minimum size.
- 🗂 **File tree by extension** — sizes, counts, orphan counts; purge a whole extension or just orphan files.
- ⏰ **Scheduled queue** — every pending / sent / failed / canceled scheduled message across accounts, cancel any of them.
- ⚙️ **Settings** — send / inbox / attachment limits for the free, premium and admin tiers; premium price; admin-unlimited toggle; add or promote an admin; revoke admins (the last admin cannot be removed); change the admin password (the seed password is rejected).
- 🧹 **Maintenance** — full reset (same as the 6-hour cron), self-inbox reset, orphan cleanup, inactive-account purge, smart purge by content type (deletes only matching attachments), text-only message purge with a minimum-size filter.

</details>

<a name="architecture"></a>

## Architecture

```
                 ┌────────────────────────────────────────────────────────────┐
                 │                   cPanel / VPS / Windows                   │
                 │                                                            │
  Incoming SMTP  │  A) catch-all mailbox ──► cron/imap_poll.php (every min)   │
 ──────────────► │        (IMAP ext, or the built-in socket client fallback)  │
  (any sender)   │                     │                                      │
                 │  B) pipe/smtp_server.php :25  (or MTA pipe → pipe/pipe.php)│
                 │                     │                                      │
                 │                     ▼                                      │
                 │        includes/mail_parser.php ──► MySQL                  │
                 │        (MIME parse · daemon filter · dedupe ·              │
                 │         attachment budget → storage/att)                   │
                 │                     │                                      │
                 │  index.html ◄── api/*.php (JSON + session)                 │
                 │     ▲               │                                      │
                 │     │               ▼                                      │
                 │   you ──► api/send.php ──► includes/mailer.php             │
                 │                              ├─► Direct-to-MX SMTP         │
                 │                              │   (STARTTLS if offered)     │
                 │                              └─► mail() (local MTA)        │
                 │                                                            │
                 │  cron: imap_poll (1m) · process_scheduled (1m) ·           │
                 │        reset_cycle (6h) · purge_inactive (daily)           │
                 │        or cron/runner.php on hosts without cron            │
                 └────────────────────────────────────────────────────────────┘
```

**Why direct SMTP?** On many shared hosts the local exim queue stalls silently for app-generated mail (PHP `mail()` returns `true`, the message never leaves). d0pamail therefore talks **directly to the recipient's MX** — the same hop Gmail itself accepts — and only falls back to the local MTA when every MX refuses or STARTTLS is unavailable. Same-domain recipients skip the network and go through the catch-all pipeline as before.

<details>
<summary><b>📁 File map</b></summary>

| Path | Purpose |
|---|---|
| `index.html` | Landing page + full mail client (single file, no build step) |
| `admin/index.html` | Trilingual admin panel |
| `assets/js/i18n.js` | EN / FA / RU dictionaries + language engine |
| `assets/js/qrcode.min.js` | QR renderer for scan-to-login |
| `api/auth.php` | Login / register / QR-login / brute-force guard |
| `api/send.php` | Atomic send (quota lock → direct SMTP → sent copy) |
| `api/schedule.php` | Scheduled sends (create / list / cancel) |
| `api/messages.php`, `api/message.php` | Inbox / sent fetch and message view |
| `api/download.php`, `api/delete.php`, `api/export.php` | Attachments, message deletion, `.eml` export |
| `api/me.php`, `api/quotas.php`, `api/lang.php`, `api/logout.php` | Session / public quotas / language / sign-out |
| `api/qr.php` | Mint single-use QR login tokens |
| `api/requests.php` | Resource requests (user side) |
| `api/admin.php` | All admin actions (CSRF-protected) |
| `includes/mailer.php` | MIME builder + direct-SMTP engine + sent-copy persistence |
| `includes/mail_parser.php` | RFC-2822/MIME parser, daemon filter, dedupe, delivery |
| `includes/db.php` | PDO, schema installer (`db_install`) and migrations (`db_migrate`) |
| `includes/helpers.php`, `includes/helpers_standalone.php` | Sessions, quotas, CSRF, uploads / CLI-only helpers |
| `includes/config.sample.php` | Copy to `config.php` and fill in |
| `cron/imap_poll.php`, `cron/imap_socket.php` | Pull the catch-all over IMAP (+ raw-socket fallback) |
| `cron/process_scheduled.php` | Fire scheduled sends, prune history |
| `cron/reset_cycle.php` | 6-hour wipe of messages, attachments and send logs |
| `cron/purge_inactive.php` | Daily inactive-account purge |
| `cron/runner.php` | Long-running scheduler for hosts without cron |
| `pipe/smtp_server.php` | Built-in catch-all SMTP receiver on port 25 |
| `pipe/pipe.php` | MTA pipe handler (reads raw mail on STDIN) |
| `setup.php` | CLI installer: schema + seed admin + migrations (safe to re-run) |
| `renamed.html` | Static notice page served on the old domain |
| `.htaccess` | Rewrite rules, private-directory blocks, security headers |

</details>

<details>
<summary><b>🗄 Database tables</b></summary>

| Table | Purpose |
|---|---|
| `accounts` | Users and admins: username, email, bcrypt hash, role, premium flag + expiry, language, per-user quota overrides, activity timestamps |
| `messages` | Inbox and sent messages: from/to, subject, text + HTML body, size, read flag, `dedupe_key` (SHA-256 of Message-ID) |
| `attachments` | Files linked to messages: original name, MIME, size, random storage path |
| `cycles` | Reset windows used for the 6-hour send quota |
| `send_log` | One row per outgoing mail per cycle — the quota counter |
| `settings` | Runtime key/value settings edited from Admin → Settings |
| `scheduled_messages` | Queued scheduled sends: recipient, subject, body, optional attachment JSON, `send_at`, status |
| `qr_tokens` | Single-use QR login tokens with 10-minute expiry |
| `resource_requests` | User → admin quota/premium requests with reason, status and admin note |

`setup.php` creates everything in one go; `db_migrate()` adds the newer columns and tables to an existing install.

</details>

---

<a name="installation"></a>

## Installation on cPanel

### Requirements

| Component | Version / notes |
|---|---|
| PHP | 8.0 or newer (CLI + web). Required extensions: `pdo_mysql`, `mbstring`, `fileinfo`. Optional: `imap` (otherwise the raw-socket poller is used), `openssl` (STARTTLS), `getmxrr`/`dns_get_record` (MX lookup) |
| Database | MySQL 5.7+ or MariaDB 10.3+ — `GET_LOCK`, `utf8mb4` and `ENUM` are used |
| Web server | Apache with `mod_rewrite` and `.htaccess` overrides (cPanel default), or an equivalent Nginx config |
| Network | Inbound port 25 only if you use the built-in SMTP receiver; outbound port 25 for direct-to-MX sending (otherwise `mail()` is used) |
| Cron | cPanel cron jobs, or a long-running PHP CLI process via `cron/runner.php` |

### Steps

1. **Database** — cPanel → *MySQL® Databases*: create a database and a user, grant **ALL PRIVILEGES**. Note the full prefixed names (e.g. `user_tempmail`).
2. **Upload** — clone this repo or upload its contents into your subdomain folder (e.g. `public_html/d0pamail`). Keep `state/` and `storage/` writable by PHP.
3. **Config** — copy `includes/config.sample.php` → `includes/config.php` and fill in DB credentials, your mail domain, `APP_URL`, the seed admin and a fresh random `PEPPER`. Every constant is commented. `config.php` is gitignored — never commit it.
4. **`.htaccess`** — the shipped file is locked to the production host (`mango-orbit-5837.d3x.team`) and redirects the old root domain to `renamed.html`. For your own deployment, edit the two `RewriteCond` host checks (or delete the block) and adjust `APP_URL` / `renamed.html` usage. If you skip this step every request returns 403.
5. **Setup** — from cPanel → *Terminal* (or SSH): `php setup.php`. It creates all tables, seeds default settings and the admin account, and applies migrations. Safe to re-run. Web requests to `setup.php` are refused.
6. **Catch-all mailbox (option A — cPanel mail)** — create a mailbox on your mail domain (e.g. `tempmail@yoursite.com`), put its address and password in `CATCHALL_USER` / `CATCHALL_PASS`.
7. **Default Address** — set the domain's *Default Address* to **Forward to** that mailbox, so every `anything@yoursite.com` flows in.
8. **MX** — if the domain's email lives elsewhere, point its MX to this host in *Zone Editor*.
9. **Cron jobs** — add these four (replace `/home/USER/d0pamail` with your path):

```
* * * * *          php -q /home/USER/d0pamail/cron/imap_poll.php
* * * * *          php -q /home/USER/d0pamail/cron/process_scheduled.php
0 0,6,12,18 * * *  php -q /home/USER/d0pamail/cron/reset_cycle.php
30 3 * * *         php -q /home/USER/d0pamail/cron/purge_inactive.php
```

Done 🎉 — sign in at `/admin/` with the seed admin, change the password immediately, then tune quotas from the admin panel.

### Option B — VPS / Windows host without cPanel IMAP

Instead of the catch-all mailbox and `imap_poll.php`, run the built-in receiver:

```
php pipe/smtp_server.php     # listens on 0.0.0.0:25, accepts any address @MAIL_DOMAIN
```

Point the domain's MX record at the server and keep the process alive (systemd unit, Supervisor, or a Windows startup task named `d0pamail SMTP`). Some MTAs prefer piping into a script; for those, wire them to `php pipe/pipe.php` (reads the raw message from STDIN). Both use the same parser as the IMAP poller.

On hosts without cron, run the long-lived scheduler instead of the four cron lines:

```
php cron/runner.php          # process_scheduled every minute, reset at 00/06/12/18, purge at 03:30
```

It is meant for a Windows startup task (`d0pamail Cron`) or a systemd service. `imap_poll.php` is not part of `runner.php` because the SMTP receiver delivers directly; schedule it separately if you still use a catch-all mailbox.

### Upgrading from an earlier version

Replace `index.html`, `admin/index.html`, `assets/js/i18n.js`, `setup.php`, everything under `api/`, `includes/`, `cron/` and `pipe/`. Your `config.php` and database are untouched. Then re-run `php setup.php` once — the new columns and tables (`dedupe_key`, `qr_tokens`, `resource_requests`, quota overrides, language) are added idempotently.

---

<a name="configuration"></a>

## ⚙️ Configuration reference

All settings live in `includes/config.php`. The important ones:

| Constant | Meaning |
|---|---|
| `DB_HOST`, `DB_NAME`, `DB_USER`, `DB_PASS`, `DB_CHARSET` | MySQL / MariaDB connection |
| `APP_DOMAIN`, `MAIL_DOMAIN` | Your domain and the domain temp addresses live on (e.g. `yourdomain.com`) |
| `APP_URL` | Public base URL — used for QR login links and redirects; must match your real host |
| `APP_NAME` | Display name (`d0pamail`) |
| `ADMIN_EMAIL`, `ADMIN_SEED_PASSWORD` | Seed admin created by `setup.php`; change the password after first login |
| `SUPPORT_EMAIL` | Shown in the client / admin panel |
| `PEPPER`, `BCRYPT_COST` | Server-side password pepper and bcrypt cost (change `PEPPER` before going live — it cannot be changed later without resetting passwords) |
| `SESSION_NAME`, `SESSION_LIFETIME` | Session cookie name and lifetime (`0` = until the browser closes) |
| `TTL_DAYS` | Days of inactivity before `purge_inactive.php` deletes an account (admins are never purged) |
| `RESET_HOURS` | Nominal cycle length (6 hours); the actual wipe runs from the `reset_cycle.php` cron schedule |
| `MAX_UPLOAD_MB` | Per-file attachment cap (default 2 MB; incoming aggregate cap is 2×) |
| `SEND_LIMIT_FREE`, `SEND_LIMIT_PREMIUM`, `INBOX_LIMIT_FREE`, `INBOX_LIMIT_PREMIUM`, `ATTACH_LIMIT_FREE`, `ATTACH_LIMIT_PREMIUM`, `PREMIUM_PRICE` | Seed values for the `settings` table — edit the live values in **Admin → Settings**, no code change needed |
| `CATCHALL_USER`, `CATCHALL_PASS` | Catch-all mailbox credentials used by `cron/imap_poll.php` (option A) |
| `STATE_DIR`, `STORAGE_DIR` | Private state/log directory and local attachment storage (keep both outside the public web path, or rely on `.htaccess` blocks) |

Quota *values* are editable at runtime from **Admin → Settings**. Per-user overrides take precedence over plan values, and the admin account is unlimited while `admin_unlimited` is on.

### Plans and quotas

| Limit | Free | Premium | Admin |
|---|---|---|---|
| Outgoing sends per 6-hour cycle | 10 | 100 | Unlimited (toggle) |
| Stored inbox messages | 50 | 500 | Unlimited (toggle) |
| Outgoing attachments per mail | 1 | 5 | 10 |
| Max attachment size | 2 MB | 2 MB | 2 MB |
| Premium price | — | $10 (configurable) | — |

Scheduled sending is available to every account with its own guard rails: **one scheduled message per calendar day (Tehran time)**, **5 pending at most**, up to **90 days ahead**, optional single attachment up to **1 MB**.

---

## 🔒 Security notes

- **Passwords**: bcrypt (`PASSWORD_BCRYPT`, cost 11) with a server-side pepper; minimum 8 characters with at least one letter and one digit.
- **Rate limiting**: 10 failed logins per email or per IP within 15 minutes → lockout; 20 registrations/hour/IP. Implemented file-based under the system temp dir, so it works on shared hosting.
- **Sessions**: regenerated on login/register/QR login; `httponly`, `SameSite=Lax`, `secure` when HTTPS is detected.
- **CSRF**: every admin mutation (`POST` to `api/admin.php`) must carry the session's `X-CSRF` token (double-submit, `hash_equals` check).
- **Quota races**: sends and scheduling run inside per-account MySQL `GET_LOCK`; the send slot is reserved before delivery and released only if the mail never left the server.
- **File safety**: attachments are stored under `storage/att` and `storage/sched` with random 24-hex prefixes and sanitized names; downloads go through an ownership-checked PHP endpoint; direct access to `includes/`, `storage/`, `state/`, `cron/` and `pipe/` is blocked in `.htaccess`; incoming attachments are capped at 10 files / 2× max upload.
- **Headers**: `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: same-origin`, `Options -Indexes`.
- **QR logins**: 64-hex single-use tokens with a 10-minute TTL, marked used on first scan.
- **Filters**: daemon, bounce and auto-responder mail is dropped; duplicate delivery is blocked by `Message-ID` hash and a 5-minute fuzzy check.

---

## 🗺 Roadmap

- [ ] WebAuthn / passkey login
- [ ] Multiple addresses per account
- [ ] REST API + API keys for automation
- [ ] Click reports for ad slots
- [ ] Full-mailbox export / import archive

---

## 🤝 Contributing

Issues and pull requests are welcome on [d0-pamine/d0pamail](https://github.com/d0-pamine/d0pamail). Keep changes consistent with the existing style: no build step, plain PHP + single-file front-ends, and never commit `includes/config.php` or anything under `state/` and `storage/`.

---

<a name="credits"></a>

## Credits

**d0pamail** is built and maintained by **[d0pamine](https://github.com/d0-pamine)**.

- Repository: [github.com/d0-pamine/d0pamail](https://github.com/d0-pamine/d0pamail)
- Author / maintainer: [d0-pamine](https://github.com/d0-pamine)

## 📄 License

[MIT](LICENSE) — do whatever you want, attribution appreciated.
