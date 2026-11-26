# PartsBazar BD: সম্পূর্ণ ওয়েবসাইট (লাইভ করার গাইড)

বাংলাদেশের জন্য মোবাইল পার্টস মার্কেটপ্লেস: নতুন, কপি ও ইউজড পার্টস, ৩২টি ব্র্যান্ড, ৮৩২টি মডেল, ১৮টি পার্টস ক্যাটাগরি।
যোগাযোগ: WhatsApp/কল **01974585757** · ইমেইল **jnilbd@gmail.com**

---

## ১. এই প্যাকেজে কী আছে

| ফোল্ডার / ফাইল | কাজ |
|---|---|
| `dist/` | পুরো ওয়েবসাইট: ১৫,৮৬৩টি SEO পেজ (প্রতিটি ব্র্যান্ড, মডেল, ক্যাটাগরি ও প্রতিটি মডেল×পার্টসের আলাদা প্রোডাক্ট পেজ), sitemap.xml, robots.txt, লোগো, favicon, প্রতিটি মডেলের শেয়ার ইমেজ |
| `functions/api/[[route]].js` | সার্ভার (API): লগইন/রেজিস্ট্রেশন, অর্ডার, অ্যাডমিন, SMS/ইমেইল, কুরিয়ার, পেমেন্ট, Facebook পোস্ট, ভিজিটর ট্র্যাকিং, এরর লগ |
| `schema.sql` | ডাটাবেসের টেবিল |
| `wrangler.toml` | Cloudflare কনফিগ |
| `cron/` | প্রতি ঘণ্টায় চলা ছোট Worker (Facebook অটো পোস্ট, কুরিয়ার স্ট্যাটাস আপডেট) |
| `source/` | মূল সোর্স (partsbazar.html, build.js, লোগো ফাইল): পরে পরিবর্তন করে আবার build করতে |

**ফিচার:** প্রোডাক্ট পেজ (সেলস ল্যান্ডিং স্টাইল) · A–Z মডেল তালিকা · সার্চ · কার্ট ও চেকআউট (COD/বিকাশ/নগদ/রকেট/অনলাইন) · WhatsApp অর্ডার · লগইন/রেজিস্ট্রেশন · অর্ডার ট্র্যাকিং · ইউজড পার্টস বিক্রির বিজ্ঞাপন · পার্টস রিকোয়েস্ট · মোবাইল বটম নেভিগেশন ও মেনু · SEO (প্রতি পেজে আলাদা টাইটেল, বিবরণ, schema.org Product/Breadcrumb, sitemap)

**অ্যাডমিন প্যানেল (`/admin/`):** ড্যাশবোর্ড · অর্ডার (স্ট্যাটাস, কুরিয়ার, কাস্টমারকে মেসেজ) · ভিজিটর অ্যানালিটিক্স (কোন দেশ/শহর, কোন সোর্স: Google/Facebook/Direct, কোন পেজ, কী সার্চ, মোবাইল/ডেস্কটপ, লাইভ ভিজিট) · দাম ও স্টক (একটা করে বা ব্র্যান্ড ধরে % বাড়ানো/কমানো) · নতুন মডেল যোগ · ইউজড বিজ্ঞাপন অনুমোদন · রিকোয়েস্ট · ইউজার (অ্যাডমিন বানানো/ব্লক) · SMS ও ইমেইল · Facebook অটো পোস্ট · লোগো ও ছবি আপলোড · এরর লগ · কুরিয়ার ও পেমেন্ট ইন্টিগ্রেশন · সাইট সেটিংস (ডেলিভারি চার্জ, নোটিশ)।
নতুন অর্ডার এলে অ্যাডমিন প্যানেলে সাউন্ড + পপআপ + ব্রাউজার নোটিফিকেশন, আর SMS ও ইমেইল অ্যালার্ট।

---

## ২. লাইভ করার ধাপ (Cloudflare: ফ্রি প্ল্যানেই চলবে)

কম্পিউটারে **Node.js** (nodejs.org থেকে LTS) ইনস্টল থাকতে হবে। তারপর এই ফোল্ডারে টার্মিনাল/কমান্ড প্রম্পট খুলুন:

```bash
npx wrangler login                                   # ব্রাউজারে Cloudflare অ্যাকাউন্টে লগইন
npx wrangler d1 create partsbazar-db                 # ডাটাবেস তৈরি → যে database_id দেখাবে সেটা কপি করুন
```
`wrangler.toml` ফাইল খুলে `REPLACE_WITH_YOUR_D1_DATABASE_ID` এর জায়গায় সেই id বসান। তারপর:
```bash
npx wrangler d1 execute partsbazar-db --remote --file=schema.sql    # টেবিল তৈরি
npx wrangler pages deploy                                           # সাইট + সার্ভার আপলোড
```
প্রথমবার প্রজেক্টের নাম চাইলে `partsbazar` দিন। শেষে একটা `https://partsbazar.pages.dev` লিংক পাবেন। সাইট লাইভ!

**নিজের ডোমেইন যুক্ত করা:** Cloudflare Dashboard → Workers & Pages → partsbazar → Custom domains → Set up a domain। (ডোমেইনের DNS Cloudflare এ থাকলে সবচেয়ে সহজ।)

> ⚠ **ডোমেইন আলাদা হলে:** SEO পেজগুলোতে এখন `https://www.partsbazar.com.bd` লেখা আছে। আপনার ডোমেইন অন্য হলে `source` ফোল্ডারে `node build.js https://আপনার-ডোমেইন` চালিয়ে আবার build করুন (Linux/Mac এ `rsvg-convert` ও ImageMagick লাগবে), অথবা আমাকে ডোমেইন বললে আমি build করে দেব।

### প্রথম অ্যাডমিন অ্যাকাউন্ট
সাইটে গিয়ে **রেজিস্ট্রেশন** করুন `jnilbd@gmail.com` ইমেইল দিয়ে। এই ইমেইলের অ্যাকাউন্ট অটো অ্যাডমিন হবে (`wrangler.toml` এর `ADMIN_EMAILS`)। এরপর `/admin/` এ সব কন্ট্রোল। অন্য কাউকে অ্যাডমিন বানাতে: অ্যাডমিন → ইউজার → “অ্যাডমিন করুন”।

---

## ৩. Cloudflare সিকিউরিটি (অবশ্যই করুন)

কোডে আগে থেকেই আছে: পাসওয়ার্ড হ্যাশ (PBKDF2), HttpOnly+Secure কুকি সেশন, লগইন/রেজিস্ট্রেশন/অর্ডারে রেট লিমিট, CSRF সুরক্ষা, ইনপুট ভ্যালিডেশন, সিকিউরিটি হেডার (CSP, HSTS, X-Frame-Options ইত্যাদি, `dist/_headers`), অ্যাডমিন/অ্যাকাউন্ট পেজ গুগলে noindex।

Cloudflare Dashboard এ এগুলো চালু করুন:
1. **SSL/TLS → Full (strict)**, **Always Use HTTPS: On**, **Automatic HTTPS Rewrites: On**, **Minimum TLS 1.2**
2. **Security → Bots → Bot Fight Mode: On**
3. **Security → WAF → Managed rules: On** (ফ্রি প্ল্যানে Cloudflare Free Managed Ruleset)
4. **Security → WAF → Rate limiting rule:** URI Path contains `/api/auth/` → ১ মিনিটে ২০ রিকোয়েস্টের বেশি হলে Block
5. **Turnstile (বট ঠেকানোর ক্যাপচা):** Dashboard → Turnstile → Add site → আপনার ডোমেইন। Site Key ও Secret Key পাবেন।
   Workers & Pages → partsbazar → Settings → Variables and Secrets → `TURNSTILE_SITE_KEY` (Text) ও `TURNSTILE_SECRET` (Secret) যোগ করুন → আবার `npx wrangler pages deploy`। লগইন ও রেজিস্ট্রেশনে অটো Turnstile চালু হবে।
6. **DNS → DNSSEC: Enable**, আর Cloudflare অ্যাকাউন্টে **2-Factor Authentication** চালু রাখুন।
7. আক্রমণ হলে: **Security → Settings → Under Attack Mode** সাময়িক চালু করুন।

---

## ৪. SMS, ইমেইল, কুরিয়ার, পেমেন্ট, Facebook (সব অ্যাডমিন → “🔌 কুরিয়ার ও পেমেন্ট” থেকে)

**SMS:** যেকোনো বাংলাদেশি SMS প্রোভাইডার (BulkSMSBD, SSL Wireless, Alpha SMS ইত্যাদি) থেকে API নিন। অ্যাডমিনে “SMS API URL” এ পুরো URL দিন, যেখানে নম্বরের জায়গায় `{number}` আর মেসেজের জায়গায় `{message}` লিখবেন। উদাহরণ (আপনার প্রোভাইডারের প্যানেলের ফরম্যাট মিলিয়ে নিন):
`https://bulksmsbd.net/api/smsapi?api_key=YOUR_KEY&type=text&number={number}&senderid=YOUR_SENDER_ID&message={message}`
→ “টেস্ট SMS পাঠান” চেপে যাচাই করুন। (বাংলা SMS এ বেশি ক্রেডিট লাগে, প্রোভাইডারের রেট দেখে নিন।)

**ইমেইল:** resend.com এ ফ্রি অ্যাকাউন্ট → Domains এ আপনার ডোমেইন ভেরিফাই → API Key তৈরি। অ্যাডমিনে Resend API Key আর From ঠিকানা (যেমন `PartsBazar BD <noreply@আপনার-ডোমেইন>`) দিন।

**অটো যে মেসেজ যায়:** রেজিস্ট্রেশন (স্বাগতম), নতুন অর্ডার (কাস্টমারকে কনফার্মেশন + আপনাকে অ্যালার্ট), অর্ডার স্ট্যাটাস বদল (ট্র্যাকিং নম্বরসহ), অনলাইন পেমেন্ট সফল, বিজ্ঞাপন অনুমোদন, রিকোয়েস্টের পার্টস পাওয়া গেছে। অ্যাডমিন থেকে যেকোনো কাস্টমার বা সবাইকে নিজের মেসেজও পাঠানো যায়।

**Steadfast Courier:** portal.packzy.com (Steadfast মার্চেন্ট প্যানেল) → API সেকশন থেকে API Key ও Secret Key নিন → অ্যাডমিনে দিন ও চালু করুন। এরপর অর্ডার পেজে “Steadfast এ পার্সেল বুক করুন” চাপলে বুকিং হবে, ট্র্যাকিং নম্বর কাস্টমার SMS এ পাবে, আর cron চালু থাকলে ডেলিভারি স্ট্যাটাস অটো আপডেট হবে। (প্রথমবার একটা টেস্ট অর্ডার দিয়ে যাচাই করুন। Steadfast API বদলালে আমাকে জানাবেন।) **Pathao/RedX/Sundarban:** অর্ডার পেজে কুরিয়ারের নাম ও ট্র্যাকিং নম্বর হাতে লিখুন।

**SSLCommerz (বিকাশ/নগদ/রকেট/কার্ড অনলাইন পেমেন্ট):** টেস্টের জন্য developer.sslcommerz.com এ sandbox store খুলুন, Store ID ও Password অ্যাডমিনে দিন, “টেস্ট মোড” টিক দিয়ে চালু করুন। ট্রেড লাইসেন্সসহ আবেদন করে লাইভ স্টোর পেলে লাইভ ID/Password বসিয়ে টেস্ট মোড বন্ধ করুন। পেমেন্ট সার্ভার থেকে যাচাই (validation) হয়, সফল হলে অর্ডার অটো “পরিশোধিত” ও কনফার্মড হয়।

**Facebook অটো পোস্ট:**
1. developers.facebook.com → My Apps → Create App (Business) → Graph API Explorer এ আপনার App বেছে নিন।
2. Permission: `pages_manage_posts`, `pages_read_engagement`, `pages_show_list` → Generate Access Token → আপনার Page বেছে নিন।
3. Explorer এ “User or Page” থেকে আপনার **Page** বেছে Page Access Token নিন, তারপর Access Token Debugger এ “Extend Access Token” করে long-lived token নিন।
4. Page ID: Facebook Page → About → Page transparency / Page ID।
5. অ্যাডমিন → ইন্টিগ্রেশনে Page ID, Token দিন, “প্রতিদিন অটো পোস্ট” টিক ও সময় বাছুন।
6. অ্যাডমিন → “📣 Facebook পোস্ট” → “৩০ দিনের পোস্ট” চাপুন। প্রতিদিন একটা করে সেলস পোস্ট (প্রোডাক্টের ছবি + দাম + অর্ডার লিংক) নিজে থেকে যাবে। চাইলে যেকোনো প্রোডাক্টের পোস্ট এডিট করে “এখনই পোস্ট” করুন।

**অটোমেশন (Cron), Facebook অটো পোস্ট আর কুরিয়ার আপডেটের জন্য দরকার:**
```bash
cd cron
npx wrangler deploy                    # wrangler.toml এ SITE_URL আপনার ডোমেইন দিন
npx wrangler secret put CRON_KEY       # অ্যাডমিন → ইন্টিগ্রেশনে যে Cron Secret Key দিয়েছেন সেটাই
```

---

## ৫. গুগলে প্রোডাক্ট খুঁজে পাওয়া (SEO)

1. **Google Search Console** (search.google.com/search-console) → Add property → আপনার ডোমেইন → DNS দিয়ে ভেরিফাই (Cloudflare এ TXT রেকর্ড)।
2. Sitemaps → `sitemap.xml` সাবমিট করুন। ১৫,৮৬৩টি পেজ ধীরে ধীরে (কয়েক সপ্তাহ) ইনডেক্স হবে।
3. **Google Business Profile** খুলুন (দোকানের ঠিকানা, 01974585757, ওয়েবসাইট লিংক)। লোকাল সার্চে খুব কাজে দেয়।
4. Facebook Page, YouTube ও অন্য সোশ্যালে সাইটের লিংক দিন। প্রতিদিনের Facebook পোস্টেও প্রোডাক্ট লিংক থাকে।
5. **Bing Webmaster Tools** এ Search Console থেকে ইমপোর্ট করুন।

প্রতিটি পেজে আছে: আলাদা বাংলা+ইংরেজি টাইটেল (যেমন “iPhone 13 Display Price in BD | ডিসপ্লে দাম …”), মেটা বিবরণ, কীওয়ার্ড, canonical, Open Graph শেয়ার ইমেজ, schema.org Product (দাম BDT সহ) ও Breadcrumb।

---

## ৬. ব্র্যান্ড লোগো ও মডেলের ছবি

ব্র্যান্ডের আসল লোগো তাদের ট্রেডমার্ক, তাই প্যাকেজে দেওয়া নেই। ব্র্যান্ডের অফিসিয়াল মিডিয়া/প্রেস কিট থেকে নিন। দুইভাবে বসানো যায়:
- **সহজ উপায়:** অ্যাডমিন → “🖼 লোগো ও ছবি” → ব্র্যান্ড বা মডেল বেছে ফাইল আপলোড। সাথে সাথে সাইটে দেখাবে।
- **ফাইল দিয়ে:** `dist/assets/brands/` ফোল্ডারে নিচের নামে PNG রাখুন, মডেলের ছবি `dist/assets/models/<model-slug>.webp` নামে, তারপর আবার deploy।

- Samsung → assets/brands/samsung.png
- Apple → assets/brands/apple.png
- Xiaomi → assets/brands/xiaomi.png
- Realme → assets/brands/realme.png
- Oppo → assets/brands/oppo.png
- Vivo → assets/brands/vivo.png
- Infinix → assets/brands/infinix.png
- Tecno → assets/brands/tecno.png
- Itel → assets/brands/itel.png
- Symphony → assets/brands/symphony.png
- Walton → assets/brands/walton.png
- OnePlus → assets/brands/oneplus.png
- Google → assets/brands/google.png
- Huawei → assets/brands/huawei.png
- Honor → assets/brands/honor.png
- Motorola → assets/brands/motorola.png
- Nokia → assets/brands/nokia.png
- Nothing → assets/brands/nothing.png
- Sony → assets/brands/sony.png
- Asus → assets/brands/asus.png
- LG → assets/brands/lg.png
- Lenovo → assets/brands/lenovo.png
- ZTE → assets/brands/zte.png
- Lava → assets/brands/lava.png
- HTC → assets/brands/htc.png
- TCL → assets/brands/tcl.png
- Alcatel → assets/brands/alcatel.png
- BlackBerry → assets/brands/blackberry.png
- Ulefone → assets/brands/ulefone.png
- Blackview → assets/brands/blackview.png
- Umidigi → assets/brands/umidigi.png
- Doogee → assets/brands/doogee.png

ছবি না দিলে প্রতিটি মডেলের জন্য অটো তৈরি ইলাস্ট্রেশন দেখায়।

---

## ৭. জরুরি তথ্য

- **দাম ও স্টক:** সাইটের দাম ও দোকানের নামগুলো এখন **নমুনা** (মডেলের স্তর অনুযায়ী অটো হিসাব)। লাইভের আগে অ্যাডমিন → “💰 দাম ও স্টক” থেকে আসল দাম বসান (ব্র্যান্ড ধরে % দিয়েও বদলানো যায়)।
- **অর্ডারের দাম:** কাস্টমার যে দাম দেখে সেটাই অর্ডারে যায়। ক্যাশ অন ডেলিভারিতে কল করে কনফার্ম করে নিন।
- **নতুন মডেল:** অ্যাডমিন → “📱 মডেল যোগ” থেকে যেকোনো সময় যোগ করুন। সাইটে সাথে সাথে আসবে। (গুগলের জন্য আলাদা SEO পেজ পেতে পরে আবার build করুন।)
- **প্রাইভেসি:** ভিজিটর ট্র্যাকিংয়ে IP সেভ হয় না, শুধু দেশ/শহর (Cloudflare থেকে), পেজ ও ডিভাইস। ১৮০ দিনের পুরনো ডেটা অটো মুছে যায়।
- **খরচ:** Cloudflare Pages + D1 ফ্রি প্ল্যানে শুরু করা যায় (দৈনিক বড় লিমিট)। SMS (প্রতি SMS টাকা লাগে), ডোমেইন ও SSLCommerz কমিশন আলাদা।

---

## ৮. সবাই যেন খুঁজে পায়: Google, Bing, Facebook ও AI (ChatGPT, Claude, Perplexity, Gemini, Copilot)

**সাইটে আগে থেকেই যা আছে:**
- প্রতিটি পেজে বাংলা+ইংরেজি টাইটেল ও বিবরণ, canonical, শেয়ার ইমেজ, `sitemap.xml`
- **schema.org:** প্রতিটি প্রোডাক্টে Product (নতুন/কপি/ইউজড আলাদা দাম, স্টক, ডেলিভারি, ৭ দিনের রিটার্ন), Breadcrumb ও **FAQ**। এতে গুগলে দাম ও প্রশ্ন-উত্তরসহ রেজাল্ট আসার সুযোগ বাড়ে।
- **`/llms.txt`:** AI অ্যাসিস্ট্যান্টদের জন্য সাইটের সারাংশ (কী বিক্রি হয়, ব্র্যান্ড, ক্যাটাগরি, যোগাযোগ)।
- **`robots.txt`:** Google, Bing, ChatGPT (GPTBot/OAI-SearchBot), Claude, Perplexity, Gemini, Apple, Meta সবার জন্য খোলা। শুধু অ্যাডমিন ও অ্যাকাউন্ট পেজ বন্ধ।
- **Google Shopping ফিড:** `https://আপনার-ডোমেইন/api/feed.xml`। অ্যাডমিনে যেসব পার্টসের **আসল দাম** বসাবেন শুধু সেগুলো ফিডে যায়।
- **IndexNow key ফাইল** (Bing, Yandex, Seznam দ্রুত নতুন পেজ জানতে পারে)।

**লাইভের পর আপনাকে যা করতে হবে (একবারই):**
1. **Google Search Console:** ডোমেইন ভেরিফাই → Sitemaps এ `sitemap.xml` সাবমিট।
2. **Bing Webmaster Tools** (bing.com/webmasters): “Import from Google Search Console”। ChatGPT সার্চ ও Microsoft Copilot অনেকটা Bing এর ইনডেক্স ব্যবহার করে, তাই এটা জরুরি।
3. **IndexNow দিয়ে Bing কে সাথে সাথে জানানো** (টার্মিনালে একবার চালান, ডোমেইন বসিয়ে):
   `curl "https://api.indexnow.org/indexnow?url=https://আপনার-ডোমেইন/sitemap.xml&key=41ddbbf2ef3b49c1"`
4. **Google Merchant Center** (merchants.google.com) → বাংলাদেশ, BDT → Products → Add feed → URL: `https://আপনার-ডোমেইন/api/feed.xml` (প্রতিদিন আপডেট)। এতে গুগলের **Shopping ট্যাবে ফ্রি লিস্টিং** আসে।
5. **Google Business Profile:** দোকানের নাম, ঠিকানা, 01974585757, ওয়েবসাইট। “laptop parts near me”/“মোবাইল পার্টস দোকান” ধরনের সার্চ ও গুগল ম্যাপে আসবে।
6. **Facebook Page ও YouTube:** সাইটের লিংক দিন। অ্যাডমিনের Facebook অটো পোস্ট প্রতিদিন প্রোডাক্ট লিংক শেয়ার করবে। ছোট “কীভাবে ব্যাটারি/ডিসপ্লে বদলাবেন” ভিডিও গুগল ও AI দুই জায়গাতেই কাজে দেয়।
7. **ব্যাকলিংক:** বাংলাদেশি বিজনেস ডিরেক্টরি, টেক ফোরাম/ফেসবুক গ্রুপে সাইটের লিংক। অন্য সাইটে যত বেশি আপনার লিংক থাকবে, তত দ্রুত র‍্যাঙ্ক বাড়বে।

> সততার সাথে বলি: কোনো সাইট রাতারাতি গুগলের প্রথম পেজে আসে না। নতুন ডোমেইনে সাধারণত কয়েক সপ্তাহ থেকে কয়েক মাস লাগে, আর বড় দোকানের সাথে প্রতিযোগিতা আছে। তবে প্রতিটি মডেল+পার্টসের আলাদা পেজ থাকায় “HP 15s battery price in BD” ধরনের নির্দিষ্ট সার্চে আগে আসার ভালো সুযোগ আছে। আসল দাম, স্টক আর নিয়মিত নতুন মডেল যোগ করলে ফল দ্রুত আসে।

---

## ৯. পরে যেকোনো AI দিয়ে সাইট এডিট করা

এই প্যাকেজ AI-রেডি: Claude Code, ChatGPT/Codex, Cursor, GitHub Copilot, Windsurf, Gemini CLI, সব টুলের জন্য নির্দেশনা ফাইল আছে (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.github/copilot-instructions.md`, `.cursor/rules`, `.windsurfrules`)। AI এগুলো পড়ে বুঝে নেবে কোন ফাইলে কী আছে, কী বদলানো যাবে না, আর কীভাবে build ও deploy করতে হয়।

**সবচেয়ে সহজ পদ্ধতি (GitHub + Cloudflare অটো-ডিপ্লয়):**
1. github.com এ একটা **private** রিপোজিটরি খুলে এই পুরো ফোল্ডার আপলোড করুন।
2. Cloudflare → Workers & Pages → Create → Pages → **Connect to Git** → রিপো বেছে নিন। Build command: `npm run build`, Build output: `dist`। Settings → Bindings এ D1 ডাটাবেস `DB` নামে যুক্ত করুন।
3. এখন থেকে যেকোনো AI দিয়ে কোড বদলে GitHub এ push করলেই ১–২ মিনিটে সাইট আপডেট হবে।

**কোন AI দিয়ে কীভাবে:**
- **Claude (এই চ্যাট বা Claude Code):** রিপোর নাম দিন, Claude সরাসরি এডিট করে push করতে পারবে।
- **ChatGPT / Codex, GitHub Copilot:** GitHub রিপো কানেক্ট করে বলুন কী বদলাতে চান।
- **Cursor / Windsurf:** কম্পিউটারে ফোল্ডার খুলে চ্যাটে বলুন, তারপর `npm run build` ও `npm run deploy`।
- **কোড ছাড়া বদল** (দাম, স্টক, নতুন মডেল, ছবি, নোটিশ, ডেলিভারি চার্জ, SMS/ইমেইল): অ্যাডমিন প্যানেল থেকেই হয়, AI লাগে না।

**AI কে বলার উদাহরণ:** “AGENTS.md পড়ো, তারপর হোমপেজের হিরো সেকশনে একটা ঈদ অফার ব্যানার যোগ করো, build করে দেখাও।”

সাহায্য লাগলে: WhatsApp 01974585757 · jnilbd@gmail.com
