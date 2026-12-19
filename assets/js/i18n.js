/* ═══════════════════════════════════════════════════════════
 d0pamail — i18n engine (EN / FA / RU)
 Data attributes: data-i18n="key" (text), data-i18n-ph="key" (placeholder),
 data-i18n-title="key" (title attr)
 ═══════════════════════════════════════════════════════════ */
const I18N = {
en: {
 dir: 'ltr', name: 'English',
 /* meta */
 title: 'd0pamail — disposable email that works',
 desc: 'Free temporary email with real send & receive, attachments, scheduled sending and automatic OTP code extraction. No spam, no phone number.',
 /* nav */
 nav_features: 'Features', nav_how: 'How it works', nav_pricing: 'Premium',
 nav_login: 'Sign in', nav_logout: 'Sign out',
 /* hero */
 hero_tag: 'Disposable email, without the noise',
 hero_l1: 'Give out an address,', hero_l2: 'not your identity.', hero_l3: '— gone when you say so',
 hero_sub: 'd0pamail gives you a working @d3x.team inbox for sign-ups and codes. Send mail, receive mail and attach files. Then let it all expire.',
 hero_cta: 'Claim an address', hero_cta2: 'I already have one',
  hp1: 'No phone number', hp2: 'No captcha', hp3: 'Clears every 6 hours', hc_title: 'New inbox', hc_live: 'live', hc_m1: 'Your verification code', hc_m2: 'Verify your email', hc_m3: 'Order confirmation', hc_att: 'attachment', hc_foot: 'Auto-clears every 6 hours',
 /* marquee */
 mq1: ' <b>10-second</b> signup', mq2: ' Real <b>send &amp; receive</b>', mq3: ' Automatic <b>OTP extraction</b>',
 mq4: ' Attachments up to <b>2MB</b>', mq5: ' Phone hand-off via <b>QR</b>', mq6: ' Auto-wipe every <b>6 hours</b>',
 /* generator */
 gen_num: '01 / Address', gen_h: 'Pick your address',
 gen_p: 'Type a name, get a password, and your inbox is ready. No email, phone or captcha.',
 gen_ph: 'your name here…',
 gen_copy: 'Copy', gen_build: 'Create this address',
 gen_hint: 'English letters, digits and <span class="mono">. _ -</span> only — at least 3 characters.',
 gen_pass: 'Suggested password:', gen_newpass: 'another one',
 /* features */
 f_num: '02 / What you get', f_h1: 'A small inbox', f_h2: 'with a full toolbox',
 f_p: 'Everything you need to sign up, confirm and reply. Nothing you have to clean up later.',
 f1_t: 'Zero setup', f1_p: 'Pick a username and a password. That is all. No phone number and no captcha.',
 f2_t: 'Real incoming mail', f2_p: 'Messages from any sender, like Gmail or a bank, land in your inbox.',
 f3_t: 'Real outgoing mail', f3_p: 'Reply to a message or start a new one. Subject, body and all.',
 f4_t: 'Attachments', f4_p: 'Send and receive files up to 2 MB, then download them from the inbox.',
 f5_t: 'Codes on top', f5_p: 'One-time codes in unread mail show up in a card. Copy them with one tap.',
 f6_t: 'Send later', f6_p: 'Write the message now and choose the exact time it goes out.',
 f7_t: 'Phone hand-off', f7_p: 'Scan one QR code and the inbox opens on your phone, already signed in.',
 f8_t: 'Two themes', f8_p: 'Light or dark. One click, and your choice is saved.',
 f9_t: 'Premium, $10', f9_p: 'More sends, more space and more attachments. Visit d0pamine.ir to turn it on.',
 /* how */
 how_num: '03 / In short', how_h: 'From zero to inbox', how_h2: 'in about a minute',
 how1_t: 'Choose a name', how1_p: 'Any name you like. Add a password you will remember.',
 how2_t: 'Use it anywhere', how2_p: 'Paste <span class="mono">name@d3x.team</span> into any sign-up form or app.',
 how3_t: 'Read and reply', how3_p: 'Codes show up in your inbox. Reply or attach files when you need to.',
 /* pricing */
 pr_num: '04 / Plans', pr_h: 'Free by default.', pr_h2: 'Premium when you need room.',
 free: 'Free', forever: '/forever', prem: 'Premium',
 q_send: 'Send {n} emails per 6h cycle', q_inbox: 'Keep {n} received emails', q_att: '{n} attachment per email (up to 2MB)', q_att5: '{n} attachments per email (2MB each)',
 free_send: 'Send 10 emails per 6h cycle', free_inbox: 'Keep 50 received emails', free_att: '1 attachment per email (up to 2MB)',
 free_all: 'All base features, codes and QR', prem_all: 'Everything in Free',
 prem_send: 'Send 100 emails per 6h cycle', prem_inbox: 'Keep 500 received emails', prem_att: '5 attachments per email (2MB each)',
 prem_sup: 'Email support', pr_start: 'Open generator', pr_act: 'Get premium',
 /* guide */
 /* footer */
 /* auth modal */
 au_login: 'Sign in', au_reg: 'Quick sign-up',
 au_login_hint: 'Enter your inbox with email and password.', au_reg_hint: 'Pick a username; your d0pamail address is created here.',
 au_email: 'Email', au_pass: 'Password', au_user: 'Username (your address: user@d3x.team)', au_newpass: 'New password (min 8 chars)',
 au_btn_login: 'Sign in', au_btn_reg: 'Create address ', au_err: 'Wrong email or password',
 /* ad modal */
 ad_t: ' Advertise on d0pamail', ad_p: 'Put your message in front of people who live in their inboxes.',
 ad_cta: 'Book a slot', ad_close: 'Close',
 ad_soon: 'Coming soon',
 /* QR modal */
 qr_t: ' Scan with your phone', qr_p: 'Scan with the phone camera to INSTANTLY open your inbox on mobile — one scan, logged in.',
 /* app */
 ap_refresh: ' Refresh', ap_new: ' New email', ap_logout: 'Sign out', ap_admin: 'Admin panel',
 ap_qr: ' QR login', ap_auto: ' Auto-refresh: off', ap_auto_on: ' Auto-refresh: on', ap_sound: ' Sound: on', ap_sound_off: ' Sound: off',
 ap_cycle: ' Cycle ends in:', ap_req: ' Request resources', ap_reqs: ' My requests',
 tab_inbox: ' Inbox', tab_sent: ' Sent', tab_sched: ' Scheduled',
 fl_all: 'All', fl_fav: '★ Starred', fl_unread: ' Unread', fl_att: ' Has files',
 otp_meta: ' Verification code detected', otp_copy: ' Copy code',
 empty_inbox: 'Your inbox is empty.<br>Waiting for the first mail…', empty_sent: 'Nothing sent yet.',
 empty_pick: 'No email selected.<br>Open one from the list, or hit “New email”.',
 rd_from: 'From', rd_to: 'To', rd_time: 'Time', rd_body: 'No body', rd_reply: ' Reply', rd_eml: ' EML', rd_del: ' Delete',
 cp_t: ' New email', cp_to: 'To (recipient)', cp_subj: 'Subject', cp_body: 'Body',
 cp_att: 'Attachments (optional)', cp_drop: ' Drag files here, or click to browse',
 cp_sched: ' Scheduled sending', cp_schedon: 'on/off',
 cp_schedatt: ' Optional attachment (max 1 MB)', cp_schednote: 'Time is interpreted as Tehran local time.',
 cp_cancel: 'Cancel', cp_identity: ' Random identity', cp_send: 'Send ', cp_schedbtn: ' Schedule',
 cp_sending: 'Sending…',
 t_copied: 'Copied ✓', t_sent: 'Sent to {to} ', t_left: ' ({n} left)', t_deleted: 'Deleted', t_delq: 'Delete this email?',
 t_otp_copied: 'Code copied ✓',
 /* requests modal */
 rq_t: ' Request more resources', rq_p: 'Need a bigger limit? Tell the team why — reasonable requests from active users get upgraded for FREE.',
 rq_kind: 'What do you want to increase?', rq_send: 'More outgoing emails per cycle', rq_inbox: 'Longer inbox retention',
 rq_att: 'More attachments per email', rq_prem: 'Premium (everything at once)',
 rq_amount: 'How much do you need?', rq_reason: 'Why do you need it? (the better the reason, the faster the approval)',
 rq_submit: 'Send request', rq_hist: 'My previous requests',
 rq_pending: 'pending', rq_approved: 'approved ✓', rq_rejected: 'rejected',
 /* misc */
 err_generic: 'Something went wrong — try again',
 loading: 'Loading…',
 ft_made: '© d0pamail — disposable email, done clean',
 /* v6.1: logo, pricing, ads, guide, badges, quotas, placeholders */
 logo: 'd0pamail<em>.</em>',
 per_month: '/mo',
 ad1_t: ' Your ad here', ad1_s: '970×90 or responsive banner — click for rates and booking',
 ad2_t: ' Your ad here', ad2_s: '970×250 banner — click and book it today',
 ad3_t: ' Your ad here', ad3_s: '728×90 — right in front of active inbox users',
 ad4_t: ' Your ad here', ad4_s: 'Footer — the last thing they see, the first they remember',
 adf1: ' Targeted reach of active email users', adf2: ' Responsive banner or text + icon',
 adf3: ' Flexible window: weekly / monthly', adf4: ' Click report (soon)',
 badge_inf: '∞ unlimited', badge_prem: 'Premium', badge_free: 'Free',
 quota_inf: 'Sends <b>∞</b> · files up to <b>{mb}MB</b>',
 quota_line: 'Sends <b>{used}/{limit}</b> this cycle · files up to <b>{mb}MB</b>',
 ph_subj: 'Hi…', ph_body: 'Write…', dice_title: 'Random name',
},
fa: {
 dir: 'rtl', name: 'فارسی',
 title: 'd0pamail — ایمیل موقت که کار می‌کنه',
 desc: 'آدرس ایمیل موقت رایگان با دریافت و ارسال واقعی، پیوست، زمان‌بندی و استخراج خودکار کد تأیید. بدون اسپم، بدون ثبت شماره.',
 nav_features: 'امکانات', nav_how: 'روش کار', nav_pricing: 'پرمیوم',
 nav_login: 'ورود', nav_logout: 'خروج',
 hero_tag: 'ایمیل موقت، بدون دردسر اضافه',
 hero_l1: 'یه آدرس بده،', hero_l2: 'نه هویتت.', hero_l3: '— هر وقت بخوای محو می‌شه',
 hero_sub: 'd0pamail یه صندوق واقعی @d3x.team بهت می‌ده برای ثبت‌نام و کد تأیید. بفرست، بگیر، پیوست کن و بعد بذار منقضی بشه.',
 hero_cta: 'ساخت آدرس', hero_cta2: 'آدرس دارم',
  hp1: 'بدون شماره تلفن', hp2: 'بدون کپچا', hp3: 'پاک‌سازی هر ۶ ساعت', hc_title: 'صندوق جدید', hc_live: 'فعال', hc_m1: 'کد تأیید شما', hc_m2: 'ایمیلت رو تأیید کن', hc_m3: 'تأیید سفارش', hc_att: 'پیوست', hc_foot: 'هر ۶ ساعت خودکار پاک می‌شه',
 mq1: ' ثبت‌نام <b>۱۰ ثانیه‌ای</b>', mq2: ' دریافت و ارسال <b>واقعی</b>', mq3: ' استخراج <b>خودکار کد تأیید</b>',
 mq4: ' پیوست تا <b>2MB</b>', mq5: ' انتقال به موبایل با <b>QR</b>', mq6: ' حذف خودکار هر <b>۶ ساعت</b>',
 gen_num: '۰۱ / آدرس', gen_h: 'آدرست رو انتخاب کن',
 gen_p: 'یه اسم بنویس، رمز بگیر، صندوقت آماده‌ست. نه ایمیل می‌خواد، نه شماره، نه کپچا.',
 gen_ph: 'اسم دلخواهت...',
 gen_copy: 'کپی', gen_build: 'این آدرس رو بساز',
 gen_hint: 'فقط حروف انگلیسی، عدد و <span class="mono">. _ -</span> — حداقل ۳ کاراکتر.',
 gen_pass: 'رمز پیشنهادی:', gen_newpass: 'یکی دیگه',
 f_num: '۰۲ / چی داری اینجا', f_h1: 'صندوق کوچیک،', f_h2: 'همراه کامل',
 f_p: 'هرچی برای ثبت‌نام، تأیید و جواب دادن لازم داری. و هیچی که بعداً مجبور باشی پاکش کنی.',
 f1_t: 'بدون مقدمات', f1_p: 'یه نام کاربری و رمز. همین. نه شماره تلفن، نه کپچا.',
 f2_t: 'دریافت واقعی', f2_p: 'ایمیل هر فرستنده‌ای، از Gmail تا بانک، میاد تو صندوقت.',
 f3_t: 'ارسال واقعی', f3_p: 'جواب بده یا ایمیل جدید بنویس؛ با موضوع و متن کامل.',
 f4_t: 'پیوست', f4_p: 'فایل تا ۲ مگابایت بفرست و بگیر و مستقیم از صندوق دانلود کن.',
 f5_t: 'کد وسط صفحه', f5_p: 'کد تأیید ایمیل‌های ناخوانده توی یه کارت میاد و با یه کلیک کپی می‌شه.',
 f6_t: 'ارسال با زمان', f6_p: 'الان بنویس و ساعت ارسال رو دقیق انتخاب کن.',
 f7_t: 'انتقال به موبایل', f7_p: 'یه QR اسکن کن تا صندوق روی گوشیت باز بشه، بدون رمز.',
 f8_t: 'دو تم', f8_p: 'روشن یا تیره. یه کلیک، و انتخابت ذخیره می‌مونه.',
 f9_t: 'پرمیوم، ۱۰ دلار', f9_p: 'ارسال بیشتر، جا بیشتر و پیوست بیشتر. برای فعال‌سازی به d0pamine.ir سر بزن.',
 how_num: '۰۳ / خلاصه', how_h: 'از صفر تا صندوق', how_h2: 'کمتر از یه دقیقه',
 how1_t: 'یه اسم انتخاب کن', how1_p: 'هر اسمی که دوست داری، با یه رمز که یادت بمونه.',
 how2_t: 'هرجا خواستی استفاده کن', how2_p: 'آدرس <span class="mono">name@d3x.team</span> رو توی هر فرم یا اپی بذار.',
 how3_t: 'بخوان و جواب بده', how3_p: 'کدها تو صندوقت میان. هر وقت لازم شد جواب بده یا پیوست کن.',
 pr_num: '۰۴ / پلن‌ها', pr_h: 'پیش‌فرض رایگانه.', pr_h2: 'پرمیوم وقتی جا کم آوردی.',
 free: 'رایگان', forever: '/همیشه', prem: 'پرمیوم',
 q_send: 'ارسال {n} ایمیل در هر سیکل ۶ ساعته', q_inbox: 'نگهداری {n} ایمیل دریافتی', q_att: '{n} پیوست در هر ایمیل (تا ۲MB)', q_att5: '{n} پیوست در هر ایمیل (هرکدام ۲MB)',
 free_send: 'ارسال ۱۰ ایمیل در هر سیکل ۶ ساعته', free_inbox: 'نگهداری ۵۰ ایمیل دریافتی', free_att: '۱ پیوست در هر ایمیل (تا ۲MB)',
 free_all: 'همه امکانات پایه، کد و QR', prem_all: 'همه امکانات رایگان',
 prem_send: 'ارسال ۱۰۰ ایمیل در هر سیکل ۶ ساعته', prem_inbox: 'نگهداری ۵۰۰ ایمیل دریافتی', prem_att: '۵ پیوست در هر ایمیل (هرکدام ۲MB)',
 prem_sup: 'پشتیبانی ایمیلی', pr_start: 'رفتن به بخش ساخت', pr_act: 'دریافت پرمیوم',
 au_login: 'ورود', au_reg: 'ثبت‌نام سریع',
 au_login_hint: 'با ایمیل و رمزت وارد صندوقت شو.', au_reg_hint: 'یه نام کاربری انتخاب کن؛ آدرس d0pamail همینجا ساخته می‌شه.',
 au_email: 'ایمیل', au_pass: 'رمز عبور', au_user: 'نام کاربری (ایمیلت می‌شه: کاربر@d3x.team)', au_newpass: 'رمز عبور (حداقل ۸ کاراکتر)',
 au_btn_login: 'ورود', au_btn_reg: 'ساخت ایمیل ', au_err: 'ایمیل یا رمز عبور اشتباه است',
 ad_t: ' رزرو محل تبلیغ', ad_p: 'با تبلیغ در d0pamail، پیامت رو دقیقاً به مخاطبی برسون که هر روز با ایمیل سروکار داره.',
 ad_cta: 'رزرو و تعرفه‌ها', ad_close: 'بستن',
 ad_soon: 'به‌زودی',
 qr_t: ' آدرست رو اسکن کن', qr_p: 'با دوربین گوشی اسکن کن تا صندوقت در یک لحظه روی موبایل باز بشه — یک اسکن، لاگین کامل.',
 ap_refresh: ' تازه‌سازی', ap_new: ' ایمیل جدید', ap_logout: 'خروج', ap_admin: 'پنل ادمین',
 ap_qr: ' QR لاگین', ap_auto: ' بروزرسانی خودکار: خاموش', ap_auto_on: ' بروزرسانی خودکار: روشن', ap_sound: ' صدا: روشن', ap_sound_off: ' صدا: خاموش',
 ap_cycle: ' انقضای سیکل:', ap_req: ' درخواست ریسورس', ap_reqs: ' درخواست‌های من',
 tab_inbox: ' دریافتی', tab_sent: ' ارسالی', tab_sched: ' زمان‌بندی',
 fl_all: 'همه', fl_fav: '★ مهم‌ها', fl_unread: ' خوانده‌نشده', fl_att: ' پیوست‌دار',
 otp_meta: ' کد تأیید شناسایی شد', otp_copy: ' کپی کد',
 empty_inbox: 'صندوق دریافتی خالیه.<br>منتظر اولین ایمیلت باش…', empty_sent: 'هنوز چیزی نفرستادی.',
 empty_pick: 'ایمیلی انتخاب نشده.<br>از لیست کنار یه ایمیل باز کن، یا با «ایمیل جدید» یکی بفرست.',
 rd_from: 'از', rd_to: 'به', rd_time: 'زمان', rd_body: '(بدون متن)', rd_reply: '︎ پاسخ', rd_eml: ' EML', rd_del: ' حذف',
 cp_t: ' ایمیل جدید', cp_to: 'به (گیرنده)', cp_subj: 'موضوع', cp_body: 'متن',
 cp_att: 'پیوست‌ها (اختیاری)', cp_drop: ' فایل رو بکش و اینجا رها کن، یا کلیک کن',
 cp_sched: ' ارسال زمان‌بندی‌شده', cp_schedon: 'روشن/خاموش',
 cp_schedatt: ' پیوست اختیاری (حداکثر ۱ مگابایت)', cp_schednote: 'زمان به ساعت تهران تفسیر می‌شه.',
 cp_cancel: 'انصراف', cp_identity: ' هویت تصادفی', cp_send: 'ارسال ', cp_schedbtn: ' زمان‌بندی کن',
 cp_sending: 'در حال ارسال…',
 t_copied: 'کپی شد ✓', t_sent: 'به {to} ارسال شد ', t_left: ' (باقی‌مانده: {n})', t_deleted: 'حذف شد', t_delq: 'این ایمیل حذف بشه؟',
 t_otp_copied: 'کد کپی شد ✓',
 rq_t: ' درخواست ریسورس بیشتر', rq_p: 'سهمیه بیشتر می‌خوای؟ دلیلش رو بگو — درخواست‌های منطقی از کاربران فعال، رایگان ارتقا می‌گیرن.',
 rq_kind: 'چه چیزی رو بیشتر می‌خوای؟', rq_send: 'ایمیل خروجی بیشتر در هر سیکل', rq_inbox: 'نگهداری طولانی‌تر صندوق',
 rq_att: 'پیوست بیشتر در هر ایمیل', rq_prem: 'پرمیوم (همه‌چیز با هم)',
 rq_amount: 'چقدر لازم داری؟', rq_reason: 'چرا لازمش داری؟ (هرچه دلیل بهتر، تأیید سریع‌تر)',
 rq_submit: 'ارسال درخواست', rq_hist: 'درخواست‌های قبلی من',
 rq_pending: 'در انتظار', rq_approved: 'تأیید شد ✓', rq_rejected: 'رد شد',
 err_generic: 'خطایی رخ داد — دوباره تلاش کنید',
 loading: 'در حال بارگذاری…',
 ft_made: '© d0pamail — disposable email, done clean',
 logo: 'd0pamail<em>.</em>',
 per_month: '/ماه',
 ad1_t: ' این محل تبلیغ شماست', ad1_s: 'بنر ۹۷۰×۹۰ یا بنر ریسپانسیو — برای مشاهده تعرفه و رزرو کلیک کنید',
 ad2_t: ' این محل تبلیغ شماست', ad2_s: 'بنر ۹۷۰×۲۵۰ — کلیک کنید و همین امروز رزرو کنید',
 ad3_t: ' این محل تبلیغ شماست', ad3_s: 'سایز ۷۲۸×۹۰ — در دید کامل کاربران فعال صندوق',
 ad4_t: ' این محل تبلیغ شماست', ad4_s: 'فوتر — آخرین چیزی که کاربر می‌بینه، اولین چیزی که یادش می‌مونه',
 adf1: ' بازدید هدفمند کاربران فعال ایمیل', adf2: ' بنر ریسپانسیو یا متن + آیکون',
 adf3: ' بازه‌ی دلخواه: هفتگی / ماهانه', adf4: ' گزارش کلیک (به‌زودی)',
 badge_inf: '∞ نامحدود', badge_prem: 'پرمیوم', badge_free: 'رایگان',
 quota_inf: 'ارسال <b>∞</b> · فایل حداکثر <b>{mb}MB</b>',
 quota_line: 'ارسال <b>{used}/{limit}</b> در این سیکل · فایل حداکثر <b>{mb}MB</b>',
 ph_subj: 'سلام...', ph_body: 'بنویس...', dice_title: 'نام تصادفی',
},
ru: {
 dir: 'ltr', name: 'Русский',
 title: 'd0pamail — временная почта, которая работает',
 desc: 'Бесплатная временная почта с реальной отправкой и приёмом, вложениями, отложенной отправкой и автоизвлечением OTP-кодов. Без спама и номера телефона.',
 nav_features: 'Возможности', nav_how: 'Как работает', nav_pricing: 'Премиум',
 nav_login: 'Войти', nav_logout: 'Выйти',
 hero_tag: 'Одноразовая почта без лишнего шума',
 hero_l1: 'Отдайте адрес,', hero_l2: 'а не себя.', hero_l3: '— исчезнет по вашему слову',
 hero_sub: 'd0pamail даёт рабочий ящик @d3x.team для регистраций и кодов. Отправляйте, получайте, прикрепляйте файлы. А потом всё само истечёт.',
 hero_cta: 'Получить адрес', hero_cta2: 'У меня уже есть',
  hp1: 'Без телефона', hp2: 'Без капчи', hp3: 'Очистка каждые 6 часов', hc_title: 'Новый ящик', hc_live: 'онлайн', hc_m1: 'Ваш код подтверждения', hc_m2: 'Подтвердите почту', hc_m3: 'Заказ подтверждён', hc_att: 'вложение', hc_foot: 'Автоочистка каждые 6 часов',
 mq1: ' Регистрация за <b>10 секунд</b>', mq2: ' Реальная <b>отправка и приём</b>', mq3: ' Автоизвлечение <b>OTP-кодов</b>',
 mq4: ' Вложения до <b>2 МБ</b>', mq5: ' Передача на телефон по <b>QR</b>', mq6: ' Автоочистка каждые <b>6 часов</b>',
 gen_num: '01 / Адрес', gen_h: 'Выберите адрес',
 gen_p: 'Введите имя, получите пароль — и ящик готов. Без почты, телефона и капчи.',
 gen_ph: 'любое имя…',
 gen_copy: 'Копировать', gen_build: 'Создать адрес',
 gen_hint: 'Только латиница, цифры и <span class="mono">. _ -</span> — минимум 3 символа.',
 gen_pass: 'Предлагаемый пароль:', gen_newpass: 'другой',
 f_num: '02 / Что здесь есть', f_h1: 'Маленький ящик', f_h2: 'с полным набором',
 f_p: 'Всё, что нужно для регистраций, кодов и ответов. И ничего лишнего.',
 f1_t: 'Без настроек', f1_p: 'Логин и пароль. Всё. Без номера телефона и капчи.',
 f2_t: 'Настоящий приём', f2_p: 'Письма от любого отправителя, от Gmail до банка, приходят в ящик.',
 f3_t: 'Настоящая отправка', f3_p: 'Отвечайте или пишите первым: тема, текст и всё как обычно.',
 f4_t: 'Вложения', f4_p: 'Отправляйте и принимайте файлы до 2 МБ и скачивайте их из ящика.',
 f5_t: 'Коды сверху', f5_p: 'Код из непрочитанного письма сразу виден в карточке. Копия в один клик.',
 f6_t: 'Отправка позже', f6_p: 'Напишите сейчас и выберите точное время отправки.',
 f7_t: 'Передача на телефон', f7_p: 'Один QR-код — и ящик открыт на телефоне, уже с входом.',
 f8_t: 'Две темы', f8_p: 'Светлая или тёмная. Один клик, и выбор сохранён.',
 f9_t: 'Премиум, $10', f9_p: 'Больше писем, места и вложений. Подключение на d0pamine.ir.',
 how_num: '03 / Коротко', how_h: 'От нуля до ящика', how_h2: 'за одну минуту',
 how1_t: 'Выберите имя', how1_p: 'Любое имя и пароль, который вы запомните.',
 how2_t: 'Пользуйтесь где угодно', how2_p: 'Вставьте <span class="mono">name@d3x.team</span> в любую форму или приложение.',
 how3_t: 'Читайте и отвечайте', how3_p: 'Коды приходят в ящик. Отвечайте и прикрепляйте файлы при необходимости.',
 pr_num: '04 / Тарифы', pr_h: 'Бесплатно по умолчанию.', pr_h2: 'Премиум, когда нужно больше места.',
 free: 'Бесплатно', forever: '/навсегда', prem: 'Премиум',
 q_send: '{n} писем за 6-часовой цикл', q_inbox: 'Хранение {n} входящих', q_att: '{n} вложение на письмо (до 2 МБ)', q_att5: '{n} вложений на письмо (по 2 МБ)',
 free_send: '10 писем за 6-часовой цикл', free_inbox: 'Хранение 50 входящих', free_att: '1 вложение на письмо (до 2 МБ)',
 free_all: 'Все базовые функции, коды и QR', prem_all: 'Всё из бесплатного',
 prem_send: '100 писем за 6-часовой цикл', prem_inbox: 'Хранение 500 входящих', prem_att: '5 вложений на письмо (по 2 МБ)',
 prem_sup: 'Поддержка по email', pr_start: 'Открыть генератор', pr_act: 'Получить премиум',
 au_login: 'Вход', au_reg: 'Быстрая регистрация',
 au_login_hint: 'Войдите в ящик по email и паролю.', au_reg_hint: 'Выберите логин; адрес d0pamail создастся здесь же.',
 au_email: 'Email', au_pass: 'Пароль', au_user: 'Логин (ваш адрес: user@d3x.team)', au_newpass: 'Пароль (мин. 8 символов)',
 au_btn_login: 'Войти', au_btn_reg: 'Создать адрес ', au_err: 'Неверный email или пароль',
 ad_t: ' Реклама на d0pamail', ad_p: 'Покажите ваше сообщение людям, которые живут в своей почте.',
 ad_cta: 'Забронировать место', ad_close: 'Закрыть',
 ad_soon: 'Скоро',
 qr_t: ' Отсканируйте телефоном', qr_p: 'Отсканируйте камерой — ящик мгновенно откроется на телефоне: одно сканирование, и вы внутри.',
 ap_refresh: ' Обновить', ap_new: ' Новое письмо', ap_logout: 'Выйти', ap_admin: 'Панель админа',
 ap_qr: ' QR-вход', ap_auto: ' Автообновление: выкл', ap_auto_on: ' Автообновление: вкл', ap_sound: ' Звук: вкл', ap_sound_off: ' Звук: выкл',
 ap_cycle: ' До конца цикла:', ap_req: ' Запросить ресурсы', ap_reqs: ' Мои запросы',
 tab_inbox: ' Входящие', tab_sent: ' Отправленные', tab_sched: ' Отложенные',
 fl_all: 'Все', fl_fav: '★ Избранные', fl_unread: ' Непрочитанные', fl_att: ' С файлами',
 otp_meta: ' Найден код подтверждения', otp_copy: ' Копировать код',
 empty_inbox: 'Ящик пуст.<br>Ждём первое письмо…', empty_sent: 'Пока ничего не отправлено.',
 empty_pick: 'Письмо не выбрано.<br>Откройте одно из списка или нажмите «Новое письмо».',
 rd_from: 'От', rd_to: 'Кому', rd_time: 'Время', rd_body: '(нет текста)', rd_reply: ' Ответить', rd_eml: ' EML', rd_del: ' Удалить',
 cp_t: ' Новое письмо', cp_to: 'Кому (получатель)', cp_subj: 'Тема', cp_body: 'Текст',
 cp_att: 'Вложения (необязательно)', cp_drop: ' Перетащите файлы сюда или нажмите',
 cp_sched: ' Отложенная отправка', cp_schedon: 'вкл/выкл',
 cp_schedatt: ' Вложение (макс. 1 МБ)', cp_schednote: 'Время трактуется по Тегерану.',
 cp_cancel: 'Отмена', cp_identity: ' Случайная личность', cp_send: 'Отправить ', cp_schedbtn: ' Запланировать',
 cp_sending: 'Отправка…',
 t_copied: 'Скопировано ✓', t_sent: 'Отправлено {to} ', t_left: ' (осталось: {n})', t_deleted: 'Удалено', t_delq: 'Удалить это письмо?',
 t_otp_copied: 'Код скопирован ✓',
 rq_t: ' Запросить больше ресурсов', rq_p: 'Нужны большие лимиты? Расскажите зачем — разумные запросы от активных пользователей апгрейдятся БЕСПЛАТНО.',
 rq_kind: 'Что увеличить?', rq_send: 'Больше исходящих за цикл', rq_inbox: 'Дольше хранить входящие',
 rq_att: 'Больше вложений на письмо', rq_prem: 'Премиум (всё сразу)',
 rq_amount: 'Сколько вам нужно?', rq_reason: 'Зачем вам это? (чем лучше причина — тем быстрее одобрение)',
 rq_submit: 'Отправить запрос', rq_hist: 'Мои предыдущие запросы',
 rq_pending: 'в ожидании', rq_approved: 'одобрен ✓', rq_rejected: 'отклонён',
 err_generic: 'Что-то пошло не так — попробуйте ещё раз',
 loading: 'Загрузка…',
 ft_made: '© d0pamail — disposable email, done clean',
 logo: 'd0pamail<em>.</em>',
 per_month: '/мес',
 ad1_t: ' Рекламное место — ваше', ad1_s: 'Баннер 970×90 или адаптивный — нажмите, чтобы узнать тарифы',
 ad2_t: ' Рекламное место — ваше', ad2_s: 'Баннер 970×250 — нажмите и забронируйте сегодня',
 ad3_t: ' Рекламное место — ваше', ad3_s: 'Формат 728×90 — прямо перед активными пользователями',
 ad4_t: ' Рекламное место — ваше', ad4_s: 'Футер — последнее, что видят, и первое, что запоминают',
 adf1: ' Точный охват активных пользователей', adf2: ' Адаптивный баннер или текст + иконка',
 adf3: ' Гибкие сроки: неделя / месяц', adf4: ' Отчёт по кликам (скоро)',
 badge_inf: '∞ безлимит', badge_prem: 'Премиум', badge_free: 'Бесплатно',
 quota_inf: 'Отправки <b>∞</b> · файлы до <b>{mb}МБ</b>',
 quota_line: 'Отправки <b>{used}/{limit}</b> за цикл · файлы до <b>{mb}МБ</b>',
 ph_subj: 'Привет…', ph_body: 'Напишите…', dice_title: 'Случайное имя',
},
};

/* ── language engine ── */
let LANG = 'en';
const t = (k, vars) => {
 let s = (I18N[LANG] && I18N[LANG][k]) ?? I18N.en[k] ?? k;
 if (vars) for (const [k2, v] of Object.entries(vars)) s = s.replaceAll('{' + k2 + '}', v);
 return s;
};

function applyI18n() {
 const dict = I18N[LANG];
 document.documentElement.lang = LANG;
 document.documentElement.dir = dict.dir;
 document.title = dict.title;
 const md = document.querySelector('meta[name="description"]');
 if (md) md.setAttribute('content', dict.desc);
 document.querySelectorAll('[data-i18n]').forEach(el => { el.innerHTML = dict[el.dataset.i18n] ?? el.innerHTML; });
 document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = dict[el.dataset.i18nPh] ?? el.placeholder; });
 document.querySelectorAll('[data-i18n-title]').forEach(el => { el.title = dict[el.dataset.i18nTitle] ?? el.title; });
 // re-render dynamic areas that hold translated strings
 if (typeof renderList === 'function' && typeof window.CACHE_OBJ !== 'undefined' && window.CACHE_OBJ && window.MAIL_TAB_NOW !== 'sched') renderList(window.CACHE_OBJ.list || []);
 if (typeof updateLangButtons === 'function') updateLangButtons();
}

function setLang(l, save) {
 if (!I18N[l]) l = 'en';
 LANG = l;
 try { localStorage.setItem('tm_lang', l); } catch(e) {}
 if (save !== false) {
 // persist on the server session (and account when logged in)
 fetch('/api/lang.php', {method:'POST', credentials:'same-origin',
 headers:{'Content-Type':'application/json'}, body: JSON.stringify({lang: l})}).catch(()=>{});
 }
 applyI18n();
 // re-apply live quota texts after the language swap (public landing)
 try { if (typeof applyPublicQuotas === 'function') applyPublicQuotas(); } catch(e) {}
}

function initLang() {
 let l = null;
 try { l = localStorage.getItem('tm_lang'); } catch(e) {}
 // QR login token in URL? handled in boot — language comes after login
 setLang(I18N[l] ? l : 'en', false);
}
