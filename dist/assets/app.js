if(!document.getElementById('bnav'))document.body.insertAdjacentHTML('beforeend',"<nav class=\"bnav\" id=\"bnav\" aria-label=\"মোবাইল নেভিগেশন\">\n  <a href=\"#\" data-nav=\"home\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z\"/></svg>হোম</a>\n  <a href=\"#cats\" data-nav=\"cats\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"2\"/></svg>ক্যাটাগরি</a>\n  <button class=\"mid\" data-searchfocus aria-label=\"খুঁজুন\"><span><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.4\" stroke-linecap=\"round\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"M20 20l-3.5-3.5\"/></svg></span>খুঁজুন</button>\n\n  <button data-opencart data-nav=\"cart\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 4h2l2.4 11h11l2-8H6.2\"/><circle cx=\"9\" cy=\"20\" r=\"1.5\"/><circle cx=\"18\" cy=\"20\" r=\"1.5\"/></svg>কার্ট<b class=\"bn-badge\" id=\"cartN2\">০</b></button>\n  <a href=\"#login\" data-nav=\"account\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6\"/></svg>অ্যাকাউন্ট</a>\n</nav>\n<aside class=\"smenu\" id=\"smenu\" aria-label=\"মেনু\">\n  <div class=\"smh\"><a href=\"#\" class=\"logo\"><svg viewBox=\"0 0 64 64\" width=\"40\" height=\"40\" aria-hidden=\"true\">\n<defs><linearGradient id=\"pbgM\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#14a374\"/><stop offset=\"1\" stop-color=\"#06422f\"/></linearGradient></defs>\n<rect width=\"64\" height=\"64\" rx=\"16\" fill=\"url(#pbgM)\"/>\n<rect x=\"15\" y=\"9\" width=\"25\" height=\"44\" rx=\"6.5\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4.2\"/>\n<rect x=\"24\" y=\"14.5\" width=\"7\" height=\"2.6\" rx=\"1.3\" fill=\"#fff\"/>\n<path d=\"M54.58 42.94 L58.08 43.24 L58.08 46.76 L54.58 47.06 L53.23 50.32 L55.49 53.01 L53.01 55.49 L50.32 53.23 L47.06 54.58 L46.76 58.08 L43.24 58.08 L42.94 54.58 L39.68 53.23 L36.99 55.49 L34.51 53.01 L36.77 50.32 L35.42 47.06 L31.92 46.76 L31.92 43.24 L35.42 42.94 L36.77 39.68 L34.51 36.99 L36.99 34.51 L39.68 36.77 L42.94 35.42 L43.24 31.92 L46.76 31.92 L47.06 35.42 L50.32 36.77 L53.01 34.51 L55.49 36.99 L53.23 39.68 Z\" fill=\"#0a5a41\" stroke=\"#0a5a41\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M54.58 42.94 L58.08 43.24 L58.08 46.76 L54.58 47.06 L53.23 50.32 L55.49 53.01 L53.01 55.49 L50.32 53.23 L47.06 54.58 L46.76 58.08 L43.24 58.08 L42.94 54.58 L39.68 53.23 L36.99 55.49 L34.51 53.01 L36.77 50.32 L35.42 47.06 L31.92 46.76 L31.92 43.24 L35.42 42.94 L36.77 39.68 L34.51 36.99 L36.99 34.51 L39.68 36.77 L42.94 35.42 L43.24 31.92 L46.76 31.92 L47.06 35.42 L50.32 36.77 L53.01 34.51 L55.49 36.99 L53.23 39.68 Z\" fill=\"#e63946\" stroke=\"#e63946\" stroke-width=\"1\" stroke-linejoin=\"round\"/>\n<circle cx=\"45\" cy=\"45\" r=\"3.6\" fill=\"#fff\"/>\n</svg><span>Parts<i>Bazar</i><em>BD</em></span></a><button class=\"x\" data-close>×</button></div>\n  <form class=\"sbox\" data-search style=\"margin:0 16px 10px;display:flex\"><input name=\"q\" placeholder=\"মডেল / পার্টস খুঁজুন…\" autocomplete=\"off\"><button>খুঁজুন</button></form>\n  <nav class=\"sml\">\n    <a href=\"#\">🏠 হোম</a>\n    <a href=\"#brands\">📱 সব ব্র্যান্ড</a>\n    <a href=\"#az\">🔤 সব মডেল A–Z</a>\n    <details><summary>🧩 পার্টস ক্যাটাগরি</summary><div id=\"smcats\"></div></details>\n    <details><summary>🏷 জনপ্রিয় ব্র্যান্ড</summary><div id=\"smbrands\"></div></details>\n    <a href=\"#sell\">➕ ইউজড পার্টস বিক্রি করুন</a>\n    <a href=\"#account\">👤 আমার অ্যাকাউন্ট / লগইন</a>\n    <a href=\"#admin\">⚙ অ্যাডমিন প্যানেল</a>\n    <button data-opencart>🛒 আমার কার্ট</button>\n    <a href=\"#help\">❓ ওয়ারেন্টি ও ডেলিভারি</a>\n  </nav>\n  <div class=\"smc\"><b>যোগাযোগ</b>\n    <a class=\"btn wa\" style=\"width:100%\" href=\"https://wa.me/8801974585757\" target=\"_blank\" rel=\"noopener\">💬 WhatsApp: 01974585757</a>\n    <a class=\"btn\" style=\"width:100%\" href=\"tel:+8801974585757\">☎ কল করুন: 01974585757</a>\n    <a class=\"btn ghost\" style=\"width:100%\" href=\"mailto:info@partsbazar.store\">✉ info@partsbazar.store</a>\n    <small>সকাল ১০টা – রাত ১০টা, প্রতিদিন</small></div>\n</aside>\n<div class=\"ov\" id=\"ov\"></div>\n<aside class=\"drawer\" id=\"drawer\"></aside>\n<div class=\"modal\" id=\"modal\"></div>\n<div class=\"toast\" id=\"toast\"></div>\n<div class=\"fab\">\n  <a href=\"https://wa.me/8801974585757?text=%E0%A6%86%E0%A6%B8%E0%A6%B8%E0%A6%BE%E0%A6%B2%E0%A6%BE%E0%A6%AE%E0%A7%81%20%E0%A6%86%E0%A6%B2%E0%A6%BE%E0%A6%87%E0%A6%95%E0%A7%81%E0%A6%AE%2C%20%E0%A6%AE%E0%A7%8B%E0%A6%AC%E0%A6%BE%E0%A6%87%E0%A6%B2%20%E0%A6%AA%E0%A6%BE%E0%A6%B0%E0%A7%8D%E0%A6%9F%E0%A6%B8%20%E0%A6%B8%E0%A6%AE%E0%A7%8D%E0%A6%AA%E0%A6%B0%E0%A7%8D%E0%A6%95%E0%A7%87%20%E0%A6%9C%E0%A6%BE%E0%A6%A8%E0%A6%A4%E0%A7%87%20%E0%A6%9A%E0%A6%BE%E0%A6%87\" target=\"_blank\" rel=\"noopener\" class=\"wa\" title=\"WhatsApp: 01974585757\"><svg viewBox=\"0 0 24 24\" width=\"26\" height=\"26\" fill=\"#fff\"><path d=\"M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.7-.3-1.4-.7-2-1.3-.5-.5-1-1.1-1.3-1.7-.1-.2 0-.4.1-.5l.4-.5.3-.5v-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.6.6-.9 1.4-.9 2.2.1 1 .5 2 1.1 2.8 1.2 1.7 2.7 3 4.6 3.8.5.2 1 .4 1.5.5.6.2 1.2.1 1.7-.1.5-.3 1-.7 1.2-1.3.1-.3.1-.6 0-.9l-.5-.2z\"/></svg><span>WhatsApp</span></a>\n  <a href=\"tel:+8801974585757\" class=\"call\" title=\"কল: 01974585757\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z\"/></svg><span>01974585757</span></a>\n</div>");
/* ===================== DATA ===================== */
const RAW={
"Samsung":{c:"#1428a0",m:"Galaxy S25 Ultra:5,Galaxy S25+:5,Galaxy S25:4,Galaxy S24 Ultra:5,Galaxy S24+:4,Galaxy S24:4,Galaxy S24 FE:4,Galaxy S23 Ultra:5,Galaxy S23:4,Galaxy S23 FE:4,Galaxy S22 Ultra:5,Galaxy S22:4,Galaxy S21 Ultra:5,Galaxy S21 FE:4,Galaxy S20 FE:4,Galaxy Note 20 Ultra:5,Galaxy Note 20:4,Galaxy Note 10+:4,Galaxy Z Fold 6:5,Galaxy Z Flip 6:5,Galaxy Z Fold 5:5,Galaxy Z Flip 5:5,Galaxy A56:3,Galaxy A55:3,Galaxy A54:3,Galaxy A53:3,Galaxy A52:3,Galaxy A73:3,Galaxy A72:3,Galaxy A36:3,Galaxy A35:3,Galaxy A34:3,Galaxy A33:3,Galaxy A32:2,Galaxy A26:2,Galaxy A25:2,Galaxy A24:2,Galaxy A23:2,Galaxy A22:2,Galaxy A16:2,Galaxy A15:2,Galaxy A14:2,Galaxy A13:2,Galaxy A12:2,Galaxy A06:1,Galaxy A05s:1,Galaxy A05:1,Galaxy A03:1,Galaxy M55:3,Galaxy M35:2,Galaxy M15:2,Galaxy M14:2,Galaxy F15:2"},
"Apple":{c:"#1d1d1f",m:"iPhone 17 Pro Max:5,iPhone 17 Pro:5,iPhone Air:5,iPhone 17:5,iPhone 16 Pro Max:5,iPhone 16 Pro:5,iPhone 16 Plus:5,iPhone 16:5,iPhone 16e:4,iPhone 15 Pro Max:5,iPhone 15 Pro:5,iPhone 15 Plus:4,iPhone 15:4,iPhone 14 Pro Max:5,iPhone 14 Pro:5,iPhone 14 Plus:4,iPhone 14:4,iPhone 13 Pro Max:5,iPhone 13 Pro:4,iPhone 13:4,iPhone 13 mini:4,iPhone 12 Pro Max:4,iPhone 12 Pro:4,iPhone 12:4,iPhone 12 mini:3,iPhone 11 Pro Max:4,iPhone 11 Pro:3,iPhone 11:3,iPhone XS Max:3,iPhone XS:3,iPhone XR:3,iPhone X:3,iPhone SE 2022:3,iPhone SE 2020:2,iPhone 8 Plus:2,iPhone 8:2,iPhone 7 Plus:2,iPhone 7:2,iPhone 6s Plus:1,iPhone 6s:1"},
"Xiaomi":{c:"#ff6900",m:"Xiaomi 15 Ultra:5,Xiaomi 15:5,Xiaomi 14 Ultra:5,Xiaomi 14:4,Xiaomi 14T Pro:4,Xiaomi 13T:4,Redmi Note 14 Pro+:3,Redmi Note 14 Pro:3,Redmi Note 14:2,Redmi Note 13 Pro+:3,Redmi Note 13 Pro:3,Redmi Note 13:2,Redmi Note 12 Pro:3,Redmi Note 12:2,Redmi Note 11:2,Redmi Note 10 Pro:3,Redmi Note 10:2,Redmi Note 9:2,Redmi 14C:1,Redmi 13C:1,Redmi 13:2,Redmi 12:2,Redmi 12C:1,Redmi 10C:1,Redmi 10:1,Redmi 9C:1,Redmi 9A:1,Redmi A3:1,Redmi A2:1,Poco X7 Pro:3,Poco X6 Pro:3,Poco F6:4,Poco F5:3,Poco M6 Pro:2,Poco C65:1,Poco X3 Pro:3"},
"Realme":{c:"#f5c400",m:"GT 7 Pro:4,GT 6:4,14 Pro+:3,13 Pro+:3,12 Pro+:3,12 Pro:3,11 Pro:3,11:2,10:2,9i:2,8:2,C75:2,C67:2,C65:1,C63:1,C61:1,C55:2,C53:1,C51:1,C35:1,C33:1,C30:1,C25:1,Narzo 70:2,Note 60:1,Note 50:1"},
"Oppo":{c:"#1b8a5a",m:"Find X8 Pro:5,Find N3:5,Reno 13 Pro:4,Reno 13:3,Reno 12:3,Reno 11:3,Reno 10:3,Reno 8:3,F27:3,F25:3,A96:2,A95:2,A78:2,A77:2,A60:2,A58:2,A57:2,A54:2,A38:1,A3x:1,A3:2,A18:1,A17:1,A16:1"},
"Vivo":{c:"#415fff",m:"X200 Pro:5,X100 Pro:5,V50:3,V40:3,V30:3,V29:3,V27:3,V25:3,Y400:2,Y300:2,Y200:2,Y100:2,Y39:2,Y36:2,Y29:1,Y28:1,Y27:1,Y22:1,Y21:1,Y20:1,Y19s:1,Y18:1,Y17s:1,T3:2,iQOO 13:4,iQOO Z9:2"},
"Infinix":{c:"#00a650",m:"Zero 40:3,Zero 30:3,GT 20 Pro:3,Note 50 Pro:2,Note 40 Pro:2,Note 40:2,Note 30:2,Note 12:2,Hot 50 Pro:2,Hot 50:1,Hot 40 Pro:1,Hot 40i:1,Hot 30:1,Hot 20:1,Hot 12:1,Smart 9:1,Smart 8:1,Smart 7:1,Smart 6:1"},
"Tecno":{c:"#0057b8",m:"Phantom V Fold 2:5,Camon 40 Pro:3,Camon 30:2,Camon 20 Pro:2,Pova 6 Pro:2,Pova 6:2,Pova 5:2,Spark 30 Pro:2,Spark 30:1,Spark 20 Pro:1,Spark 20:1,Spark 10 Pro:1,Spark 10:1,Spark Go 2024:1,Pop 9:1,Pop 8:1,Pop 7:1"},
"Itel":{c:"#e4002b",m:"S25 Ultra:2,S24:1,P55:1,P40:1,A70:1,A60:1,A50:1,A05s:1,Vision 3:1,Vision 1 Pro:1,Power 70:1"},
"Symphony":{c:"#e30613",m:"Z70:1,Z60:1,Z50:1,Z35:1,Innova 30:1,Innova 20:1,Atom 5:1,Atom 4:1,Helio 80:1,Helio 70:1,i97:1,D54:1"},
"Walton":{c:"#004b9b",m:"Primo S8:2,Primo S7:1,Primo RX8:1,Primo N4:1,Primo H10:1,Primo GF8:1,NEXG N9:1,NEXG N8:1,NEXG N6:1,Orbit Y21:1"},
"OnePlus":{c:"#eb0029",m:"13:5,12:4,12R:4,11:4,10 Pro:4,9 Pro:4,9:3,8T:3,Nord 4:3,Nord CE4:3,Nord CE3 Lite:2,Nord N30:2"},
"Google":{c:"#4285f4",m:"Pixel 10 Pro XL:5,Pixel 10 Pro:5,Pixel 10:4,Pixel 9 Pro XL:5,Pixel 9 Pro:5,Pixel 9:4,Pixel 9a:3,Pixel 8 Pro:4,Pixel 8:4,Pixel 8a:3,Pixel 7 Pro:4,Pixel 7:3,Pixel 7a:3,Pixel 6 Pro:3,Pixel 6a:3"},
"Huawei":{c:"#c7000b",m:"Mate 60 Pro:5,P60 Pro:5,Nova 13:3,Nova 12:3,Nova 11:3,Nova 9:3,Nova Y91:2,Nova Y72:2,P30 Pro:3,Y9 Prime:2"},
"Honor":{c:"#0f62fe",m:"Magic 7 Pro:5,Magic 6 Pro:5,400:3,200 Pro:4,200:3,X9c:3,X9b:3,X8c:2,X8b:2,X7c:2,X6b:1,X5 Plus:1"},
"Motorola":{c:"#5c2d91",m:"Edge 50 Pro:3,Edge 50 Fusion:3,Edge 40:3,G85:2,G84:2,G64:2,G54:2,G34:1,G24:1,E14:1"},
"Nokia":{c:"#124191",m:"G42:2,G22:1,G21:1,C32:1,C22:1,C21 Plus:1,105:1,106:1,110:1,150:1,2660 Flip:1"},
"Nothing":{c:"#111111",m:"Phone (3):4,Phone (2a):3,Phone (2):4,Phone (1):3,CMF Phone 1:2"},
"Sony":{c:"#000000",m:"Xperia 1 VI:5,Xperia 5 V:4,Xperia 10 VI:3"},
"Asus":{c:"#00539b",m:"ROG Phone 9:5,ROG Phone 8:5,Zenfone 11 Ultra:4"}
};
const ADD={
"Samsung":"Galaxy S25 Edge:5,Galaxy S23+:4,Galaxy S22+:4,Galaxy S21+:4,Galaxy S21:4,Galaxy S20 Ultra:5,Galaxy S20+:4,Galaxy S20:4,Galaxy S10+:4,Galaxy S10:4,Galaxy S10e:3,Galaxy S9+:3,Galaxy S9:3,Galaxy S8+:3,Galaxy S8:3,Galaxy Note 10:4,Galaxy Note 9:3,Galaxy Note 8:3,Galaxy Z Fold 4:5,Galaxy Z Flip 4:5,Galaxy Z Fold 3:5,Galaxy Z Flip 3:4,Galaxy A71:3,Galaxy A70:3,Galaxy A51:3,Galaxy A50s:2,Galaxy A50:2,Galaxy A31:2,Galaxy A30s:2,Galaxy A30:2,Galaxy A21s:2,Galaxy A20s:2,Galaxy A20:2,Galaxy A11:1,Galaxy A10s:1,Galaxy A10:1,Galaxy A04s:1,Galaxy A04e:1,Galaxy A04:1,Galaxy A03s:1,Galaxy A02s:1,Galaxy M62:3,Galaxy M52:3,Galaxy M51:3,Galaxy M33:2,Galaxy M32:2,Galaxy M31:2,Galaxy M30s:2,Galaxy M21:2,Galaxy M20:1,Galaxy M12:1,Galaxy M10:1,Galaxy J7 Pro:1,Galaxy J7 Prime:1,Galaxy J5 Prime:1,Galaxy J2 Prime:1",
"Apple":"iPhone 6 Plus:1,iPhone 6:1,iPhone SE 2016:1,iPhone 5s:1",
"Xiaomi":"Xiaomi 13:4,Xiaomi 12T:4,Xiaomi 11T:3,Mi 11 Lite:3,Mi 10T:3,Mi 9T:3,Mi A3:2,Mi A2:2,Mi A1:2,Redmi Note 12 Pro+:3,Redmi Note 12S:2,Redmi Note 11 Pro:3,Redmi Note 11S:2,Redmi Note 10S:2,Redmi Note 9 Pro:2,Redmi Note 9S:2,Redmi Note 8 Pro:2,Redmi Note 8:2,Redmi Note 7:2,Redmi Note 6 Pro:1,Redmi Note 5:1,Redmi 15C:1,Redmi 12 5G:2,Redmi 10A:1,Redmi 9T:1,Redmi 9 Power:1,Redmi 9:1,Redmi 8A:1,Redmi 8:1,Redmi 7A:1,Redmi 6A:1,Redmi 5A:1,Redmi A1+:1,Redmi A1:1,Poco X5 Pro:3,Poco X4 Pro:2,Poco X3 NFC:2,Poco F4:3,Poco F3:3,Poco M5:2,Poco M4 Pro:2,Poco M3:1,Poco C61:1,Poco C51:1,Poco C40:1",
"Realme":"14x:2,13+:3,13:2,12+:3,12:2,11x:2,10 Pro+:3,10 Pro:3,9 Pro+:3,9 Pro:3,9:2,8 Pro:3,8i:2,7 Pro:3,7:2,7i:2,6:2,6i:2,5 Pro:2,5:1,5i:1,3 Pro:2,3:1,GT Master:3,GT Neo 3:3,C31:1,C21Y:1,C21:1,C20:1,C17:1,C15:1,C12:1,C11 2021:1,C11:1,C3:1,C2:1,Narzo 50:2,Narzo 50A:1,Note 60x:1",
"Oppo":"Find X5 Pro:5,Reno 7:3,Reno 6:3,Reno 5:3,Reno 4:3,Reno 2F:2,F21 Pro:3,F19 Pro:3,F19:2,F17:2,F11 Pro:2,F11:2,A98:2,A79:2,A76:2,A74:2,A55:2,A53:1,A33:1,A31:1,A15s:1,A15:1,A12:1,A9 2020:1,A5 2020:1,A5s:1,A3s:1,A1k:1",
"Vivo":"V23:3,V21:3,V20:3,V19:3,V17:2,V15:2,V11:2,V9:2,S1 Pro:2,S1:2,Y03:1,Y35:2,Y33s:2,Y30:1,Y21s:1,Y20s:1,Y19:1,Y17:1,Y16:1,Y15s:1,Y15:1,Y12:1,Y11:1,Y1s:1,Y51:2,Y53s:2,Y91C:1,Y91:1,Y93:1,Y95:1",
"Infinix":"Zero 20:3,Zero X Pro:3,Zero 8:2,GT 10 Pro:3,Note 30 Pro:2,Note 11 Pro:2,Note 11:2,Note 10 Pro:2,Note 10:2,Note 8:2,Note 7:1,Hot 40:1,Hot 30i:1,Hot 20i:1,Hot 12 Play:1,Hot 11s:1,Hot 11:1,Hot 10s:1,Hot 10 Play:1,Hot 10:1,Hot 9 Play:1,Hot 9:1,Hot 8:1,Smart 5:1,Smart HD:1",
"Tecno":"Camon 20:2,Camon 19:2,Camon 18:2,Camon 17:2,Camon 16:1,Camon 15:1,Pova 4:2,Pova 3:2,Pova 2:1,Pova:1,Spark 20C:1,Spark 10C:1,Spark 9 Pro:1,Spark 9:1,Spark 8C:1,Spark 8:1,Spark 7 Pro:1,Spark 7:1,Spark 6 Go:1,Spark 6:1,Spark 5:1,Spark 4:1,Spark Go 2023:1,Spark Go 2022:1,Pop 5:1",
"Itel":"S23+:1,S23:1,P65:1,P38:1,P37:1,P17:1,A90:1,A80:1,A49:1,A48:1,A26:1,A25:1,A23 Pro:1,Vision 2:1",
"Symphony":"Z60 Plus:1,Z47:1,Z45:1,Z42:1,Z40:1,Z33:1,Z32:1,Z30:1,Innova 10:1,Atom 3:1,Atom 2:1,i99:1,i95:1,i70:1,i60:1,i50:1,i18:1,i10:1",
"Walton":"Primo S6:1,Primo R6:1,Primo RM4:1,Primo N5:1,Primo NH4:1,Primo HM6:1,Primo H9:1,Primo F10:1,Primo GH9:1,NEXG N74:1,NEXG N72:1,NEXG N71:1,NEXG N25:1,Orbit Y12:1",
"OnePlus":"Open:5,13R:4,11R:4,10T:4,10R:3,9RT:3,9R:3,8 Pro:4,8:3,7T:3,7 Pro:3,7:3,6T:3,6:3,Nord 3:3,Nord 2T:3,Nord 2:3,Nord:3,Nord CE2:2,Nord CE 2 Lite:2,Nord CE:2,Nord N20:2,Nord N10:2,Nord N100:1",
"Google":"Pixel 9 Pro Fold:5,Pixel 6:3,Pixel 5a:3,Pixel 5:3,Pixel 4a:2,Pixel 4 XL:3,Pixel 4:3,Pixel 3a:2,Pixel 3 XL:2,Pixel 3:2",
"Huawei":"Nova 10:3,Nova Y70:2,Nova Y61:1,Nova 7i:2,Nova 5T:2,Nova 3i:2,P40:4,P30:3,P30 Lite:2,P20 Pro:3,P20:3,Mate 30 Pro:4,Mate 20 Pro:3,Y9s:2,Y9 2019:2,Y7 Pro:1,Y6 2019:1,Y5 2019:1",
"Honor":"Magic 5 Pro:5,Magic 5 Lite:3,90:3,90 Lite:2,X9a:3,X8a:2,X8:2,X7b:2,X7a:1,X7:1,X5:1,10 Lite:2,9X:2,9S:1,9A:1,8X:2",
"Motorola":"Razr 50:4,Razr 40 Ultra:5,Edge 50 Ultra:4,Edge 40 Neo:3,Edge 30 Pro:3,Edge 30:3,G73:2,G62:2,G60:2,G52:2,G45:2,G42:1,G35:1,G32:1,G22:1,G15:1,G13:1,G9 Play:1,G05:1,E40:1,E32:1,E22:1,E13:1",
"Nokia":"X20:2,X10:2,G20:1,G11:1,G10:1,C30:1,C12:1,C10:1,C3:1,C2:1,C1:1,8.3:2,7.2:2,6.1:1,5.4:1,3.4:1,2.3:1,8210 4G:1,6310:1,5310:1,3310:1,225:1,215:1",
"Nothing":"Phone (3a) Pro:3,Phone (3a):3,CMF Phone 2 Pro:2",
"Sony":"Xperia 1 V:5,Xperia 1 IV:4,Xperia 5 IV:4,Xperia 10 V:3,Xperia 10 IV:3,Xperia XZ3:2,Xperia XZ2:2,Xperia XZ Premium:2",
"Asus":"ROG Phone 7:5,ROG Phone 6:4,ROG Phone 5:4,Zenfone 10:4,Zenfone 9:4,Zenfone Max Pro M2:1,Zenfone Max Pro M1:1",
"LG":"Velvet:3,V60 ThinQ:3,V50 ThinQ:3,G8 ThinQ:3,G7 ThinQ:2,K52:1,K42:1",
"Lenovo":"Legion Y90:4,K8 Note:1,K6 Power:1,A7000:1",
"ZTE":"Nubia Red Magic 9 Pro:4,Nubia Red Magic 8 Pro:4,Nubia Neo 2:2,Blade V40:2,Blade A73:1,Blade A53:1",
"Lava":"Agni 3:2,Blaze 2:1,Yuva 3:1,Z3:1",
"HTC":"U12+:2,U11:2,Desire 20 Pro:1,Desire 12:1",
"TCL":"50 SE:1,40 SE:1,30 SE:1,405:1,20 SE:1",
"Alcatel":"3X:1,1S:1,1V:1",
"BlackBerry":"Key2:2,KEYone:2",
"Ulefone":"Armor 21:2,Armor 24:2,Note 16 Pro:1",
"Blackview":"BV9300:2,BV8800:2,A85:1",
"Umidigi":"G5:1,A15:1,Bison 2:2",
"Doogee":"S100:2,V30:2,N50:1"};
const BCOL={"LG":"#a50034","Lenovo":"#e2231a","ZTE":"#008ed3","Lava":"#ed1c24","HTC":"#69b42e","TCL":"#e2001a","Alcatel":"#0067b9","BlackBerry":"#222","Ulefone":"#f39800","Blackview":"#333","Umidigi":"#1565c0","Doogee":"#f05a28"};
for(const [b,m] of Object.entries(ADD)){if(RAW[b])RAW[b].m+=','+m;else RAW[b]={c:BCOL[b]||'#555',m}}
const REGION={"Samsung":"kr","LG":"kr","Apple":"us","Google":"us","Motorola":"us","BlackBerry":"us","Symphony":"bd","Walton":"bd","Sony":"jp","Asus":"tw","HTC":"tw","Nokia":"eu","Nothing":"eu","Alcatel":"eu","Lava":"in"};
const REG={bd:'🇧🇩 বাংলাদেশি',cn:'চাইনিজ',kr:'কোরিয়ান',us:'আমেরিকান',jp:'জাপানি',tw:'তাইওয়ানিজ',eu:'ইউরোপিয়ান',in:'ভারতীয়'};
const regionOf=b=>REGION[b]||'cn';
const PARTS=[
{k:'display',bn:'ডিসপ্লে / LCD',en:'Display / LCD / OLED',b:3200,s:1,i:'screen',kw:['display','lcd','screen','oled','amoled','ডিসপ্লে','স্ক্রিন','এলসিডি','ডিসপ্লে']},
{k:'battery',bn:'ব্যাটারি',en:'Battery',b:1100,s:0,i:'battery',kw:['battery','batt','ব্যাটারি']},
{k:'backcover',bn:'ব্যাক কভার / গ্লাস',en:'Back Cover / Glass',b:700,s:1,i:'frame',kw:['back','cover','backglass','ব্যাক','কভার']},
{k:'chargingport',bn:'চার্জিং পোর্ট / বোর্ড',en:'Charging Port Board',b:450,s:0,i:'port',kw:['charging','port','usb','চার্জিং','পোর্ট']},
{k:'rearcam',bn:'ব্যাক ক্যামেরা',en:'Rear Camera',b:1800,s:1,i:'cam',kw:['camera','cam','ক্যামেরা']},
{k:'frontcam',bn:'ফ্রন্ট ক্যামেরা',en:'Front / Selfie Camera',b:700,s:1,i:'cam',kw:['front','selfie','সেলফি']},
{k:'motherboard',bn:'মাদারবোর্ড',en:'Motherboard / Logic Board',b:9000,s:1,i:'chip',nc:1,kw:['motherboard','board','logic','মাদারবোর্ড','বোর্ড']},
{k:'glass',bn:'টাচ গ্লাস (OCA)',en:'Touch Glass / OCA',b:600,s:1,i:'screen',kw:['glass','touch','oca','গ্লাস','টাচ']},
{k:'speaker',bn:'লাউড স্পিকার',en:'Loud Speaker / Ringer',b:350,s:0,i:'spk',kw:['speaker','ringer','buzzer','স্পিকার']},
{k:'earpiece',bn:'ইয়ারপিস',en:'Earpiece',b:250,s:0,i:'spk',kw:['earpiece','ear','ইয়ারপিস']},
{k:'mic',bn:'মাইক্রোফোন',en:'Microphone',b:180,s:0,i:'mic',kw:['mic','microphone','মাইক']},
{k:'flex',bn:'মেইন ফ্লেক্স কেবল',en:'Main Flex Cable',b:400,s:0,i:'flex',kw:['flex','cable','ফ্লেক্স']},
{k:'frame',bn:'মিডল ফ্রেম / হাউজিং',en:'Middle Frame / Housing',b:900,s:1,i:'frame',kw:['frame','housing','body','ফ্রেম','হাউজিং','বডি']},
{k:'buttons',bn:'পাওয়ার / ভলিউম ফ্লেক্স',en:'Power & Volume Flex',b:250,s:0,i:'flex',kw:['power','volume','button','বাটন','পাওয়ার','ভলিউম']},
{k:'fingerprint',bn:'ফিঙ্গারপ্রিন্ট সেন্সর',en:'Fingerprint Sensor',b:600,s:0,i:'fp',kw:['fingerprint','finger','ফিঙ্গার']},
{k:'simtray',bn:'সিম ট্রে',en:'SIM Tray',b:150,s:0,i:'tray',kw:['sim','tray','সিম']},
{k:'vibrator',bn:'ভাইব্রেটর মোটর',en:'Vibration Motor',b:200,s:0,i:'vib',kw:['vibrator','vibration','motor','ভাইব্রেটর']},
{k:'charger',bn:'চার্জার ও কেবল',en:'Charger & Cable',b:900,s:0,i:'plug',kw:['charger','adapter','চার্জার']}
];
const COND=[
{k:'no',bn:'নতুন · অরিজিনাল',m:1,w:'৬ মাস ওয়ারেন্টি',cls:'new'},
{k:'nc',bn:'নতুন · কম্প্যাটিবল (OEM)',m:.5,w:'৭ দিন রিপ্লেসমেন্ট',cls:'copy'},
{k:'us',bn:'ইউজড · অরিজিনাল',m:.55,w:'৩ দিন চেকিং ওয়ারেন্টি',cls:'used'}
];
const SELLERS=[
{n:'মোবাইল কেয়ার পয়েন্ট',a:'মোতালেব প্লাজা, ঢাকা'},{n:'স্মার্ট পার্টস হাউস',a:'বসুন্ধরা সিটি, ঢাকা'},
{n:'ফোন ফিক্স বিডি',a:'রিয়াজউদ্দিন বাজার, চট্টগ্রাম'},{n:'গ্যাজেট স্পেয়ারস',a:'ইস্টার্ন প্লাস, ঢাকা'},
{n:'রাজশাহী মোবাইল জোন',a:'সাহেব বাজার, রাজশাহী'},{n:'সিলেট ফোন পার্টস',a:'জিন্দাবাজার, সিলেট'},
{n:'খুলনা গ্যাজেট হাব',a:'নিউমার্কেট, খুলনা'},{n:'গাজীপুর সেল ফোন',a:'চৌরাস্তা, গাজীপুর'},
{n:'টেকনিক্যাল মোবাইল ঘর',a:'যমুনা ফিউচার পার্ক, ঢাকা'},{n:'বগুড়া স্পেয়ার পার্টস',a:'সাতমাথা, বগুড়া'}
];
const TIER=['','বেসিক','বাজেট','মিডরেঞ্জ','আপার-মিড','ফ্ল্যাগশিপ'];
const POPULAR=['apple-iphone-13','samsung-galaxy-a52','xiaomi-redmi-note-12','apple-iphone-11','samsung-galaxy-s23-ultra','realme-c55','apple-iphone-14-pro-max','oppo-a57','vivo-y21','infinix-hot-40i','tecno-spark-20','samsung-galaxy-a14'];

/* ===================== HELPERS ===================== */
const $=s=>document.querySelector(s);
const bnD='০১২৩৪৫৬৭৮৯';
const bn=x=>String(x).replace(/\d/g,d=>bnD[d]);
const en=x=>String(x).replace(/[০-৯]/g,d=>bnD.indexOf(d));
const tk=n=>'৳'+bn(Math.round(n).toLocaleString('en-IN'));
const slug=s=>s.toLowerCase().replace(/\+/g,'-plus').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function h(s){let x=2166136261;for(let i=0;i<s.length;i++){x^=s.charCodeAt(i);x=Math.imul(x,16777619)}return x>>>0}
const store={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const IC={
screen:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M10 19h4"/>',
battery:'<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M10 2h4M12 9l-2 4h4l-2 4"/>',
cam:'<circle cx="12" cy="13" r="4"/><path d="M4 8h3l2-3h6l2 3h3v12H4z"/>',
port:'<rect x="5" y="9" width="14" height="6" rx="3"/><path d="M12 15v6M12 3v6"/>',
chip:'<rect x="7" y="7" width="10" height="10" rx="1"/><path d="M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4"/>',
spk:'<path d="M5 9h3l5-4v14l-5-4H5z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4"/>',
frame:'<rect x="6" y="2" width="12" height="20" rx="3"/><rect x="9" y="5" width="6" height="14" rx="1"/>',
flex:'<path d="M4 6h6v4h4v4h6M4 18h6"/><circle cx="4" cy="6" r="1.5"/><circle cx="20" cy="14" r="1.5"/>',
fp:'<path d="M12 4a7 7 0 0 0-7 7v3M19 14v-3a7 7 0 0 0-3-5.7M9 21v-6a3 3 0 0 1 6 0v3M12 15v6"/>',
plug:'<path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0zM12 17v5"/>',
tray:'<rect x="3" y="9" width="18" height="6" rx="2"/><circle cx="7" cy="12" r="1"/><path d="M11 11h7v2h-7z"/>',
vib:'<rect x="8" y="6" width="8" height="12" rx="2"/><path d="M4 9v6M20 9v6M2 11v2M22 11v2"/>'
};
const WA='8801974585757', MAIL='info@partsbazar.store';
const waLink=t=>'https://wa.me/'+WA+'?text='+encodeURIComponent(t);
const mailLink=(s,t)=>'mailto:'+MAIL+'?subject='+encodeURIComponent(s)+'&body='+encodeURIComponent(t);
let fitPref=false;
const ST=!!window.PB_STATIC;
function pathFor(hs){
  if(hs===''||hs==='home')return '/';if(hs==='brands')return '/brands/';if(hs==='cats')return '/parts/';if(hs==='sell')return '/sell/';if(hs==='az')return '/models/';if(['login','register','account','admin'].includes(hs))return '/'+hs+'/';if(hs==='help')return '/#help';if(hs==='search')return '#search';
  if(hs.startsWith('brand-'))return '/brand/'+hs.slice(6)+'/';if(hs.startsWith('model-'))return '/'+hs.slice(6)+'/';if(hs.startsWith('cat-'))return '/parts/'+hs.slice(4)+'/';
  if(hs.startsWith('info-'))return '/'+hs.slice(5)+'/';if(hs.startsWith('item-')){const [a,b]=hs.slice(5).split('--');return '/'+a+'/'+b+'/'}return null}
function routeFromPath(){const p=location.pathname.replace(/^\/+|\/+$/g,'').replace(/index\.html$/,'');if(!p)return '';const g=p.split('/');
  if(g[0]==='brand'&&g[1])return 'brand-'+g[1];if(g[0]==='parts')return g[1]?'cat-'+g[1]:'cats';if(g[0]==='brands')return 'brands';if(g[0]==='models')return 'az';
  if(['sell','login','register','account','admin'].includes(g[0]))return g[0];if(['about','contact','privacy-policy','terms','return-policy','delivery-payment','guides'].includes(g[0]))return 'info-'+g.join('/');if(g[1])return 'item-'+g[0]+'--'+g[1];return 'model-'+g[0]}
function go(hs){if(ST&&hs!=='search')location.href=pathFor(hs);else if(location.hash==='#'+hs)route();else location.hash=hs}
function fixLinks(root){if(!ST)return;(root||document).querySelectorAll('a[href^="#"]').forEach(a=>{const hs=a.getAttribute('href').slice(1);if(hs==='buy')return;const u=pathFor(hs);if(u)a.setAttribute('href',u)})}
const MCOL=[['#1f2937','#4b5563'],['#0b6e4f','#22a67a'],['#1e3a8a','#4f74e3'],['#7c2d12','#d9622b'],['#d1d5db','#f8fafc'],['#5b21b6','#a78bfa'],['#9d174d','#f472b6'],['#115e59','#5eead4'],['#854d0e','#facc15'],['#334155','#a5b4c8']];
function modelArt(m){
  const s=h(m.slug),ci=s%MCOL.length,[c1,c2]=MCOL[ci],lay=m.tier>=4?2+((s>>>4)%3):((s>>>4)%3),gid='mg'+ci;
  const L=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#0b1220" stroke="#7b8aa3" stroke-width="1.1"/><circle cx="${x-r*.3}" cy="${y-r*.3}" r="${r*.28}" fill="#fff" opacity=".35"/>`;
  const mod='rgba(0,0,0,.28)';let cam;
  if(lay===0)cam=`<rect x="9" y="9" width="15" height="15" rx="5" fill="${mod}"/>${L(16.5,16.5,4.2)}`;
  else if(lay===1)cam=`<rect x="9" y="8" width="14" height="27" rx="7" fill="${mod}"/>${L(16,15,4.3)}${L(16,28,4.3)}`;
  else if(lay===2)cam=`<rect x="8" y="8" width="25" height="25" rx="7" fill="${mod}"/>${L(15,15,4.3)}${L(26,15,4.3)}${L(15,26,4.3)}<circle cx="26" cy="26" r="1.8" fill="#fde68a"/>`;
  else if(lay===3)cam=`<circle cx="30" cy="22" r="14.5" fill="${mod}"/>${L(24,16.5,3.9)}${L(36,16.5,3.9)}${L(24,27.5,3.9)}${L(36,27.5,3.9)}`;
  else cam=`<rect x="8" y="8" width="15" height="41" rx="7.5" fill="${mod}"/>${L(15.5,15.5,4.3)}${L(15.5,28,4.3)}${L(15.5,40.5,4.3)}`;
  return `<svg viewBox="0 0 60 100" role="img" aria-label="${esc(m.full)}"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c2}"/><stop offset="1" stop-color="${c1}"/></linearGradient></defs><rect x="3" y="1.5" width="54" height="97" rx="10" fill="url(#${gid})" stroke="rgba(0,0,0,.25)" stroke-width="1"/><path d="M3 30 L57 8 L57 30 L3 52Z" fill="#fff" opacity=".08"/>${cam}<text x="30" y="88" text-anchor="middle" font-family="Inter,Arial" font-weight="700" font-size="6.5" fill="${ci===4?'#475569':'#fff'}" opacity=".85">${esc(m.brand.toUpperCase())}</text></svg>`;
}
const mimg=m=>{const u=imgSrc('model-'+m.slug);return `<span class="mimg">${modelArt(m)}${u?`<img src="${u}" alt="${esc(m.full)}" loading="lazy" onerror="this.remove()">`:ST?`<img src="/assets/models/${m.slug}.webp" alt="${esc(m.full)}" loading="lazy" onerror="this.remove()">`:''}</span>`};
const brandMark=(b,st='')=>{const u=imgSrc('brand-'+b.slug);return `<span class="bav" style="background:${b.c};${st}">${esc(b.name.slice(0,2).toUpperCase())}${u?`<img src="${u}" alt="${esc(b.name)} logo" loading="lazy" onerror="this.remove()">`:ST?`<img src="/assets/brands/${b.slug}.png" alt="${esc(b.name)} logo" loading="lazy" onerror="this.remove()">`:''}</span>`};
function setMeta(title,desc,ld){
  document.title=title;
  let md=document.querySelector('meta[name=description]');if(md)md.setAttribute('content',desc);
  document.querySelectorAll('meta[property="og:title"]').forEach(x=>x.setAttribute('content',title));
  document.querySelectorAll('meta[property="og:description"]').forEach(x=>x.setAttribute('content',desc));
  const l=document.getElementById('ld-page');if(l)l.textContent=ld?JSON.stringify(ld):'';
}
function productLD(m,p){const os=offers(m,p);return {"@context":"https://schema.org","@type":"Product","name":m.full+' '+p.en,"alternateName":m.full+' '+p.bn,"category":'Mobile Phone Parts > '+p.en,"brand":{"@type":"Brand","name":m.brand},"sku":'PB-'+(h(m.slug+p.k)%90000+10000),"description":`${m.full} ${p.en} (${p.bn}) - original, copy and used options with warranty. Cash on delivery all over Bangladesh.`,"offers":{"@type":"AggregateOffer","priceCurrency":"BDT","lowPrice":Math.min(...os.map(o=>o.price)),"highPrice":Math.max(...os.map(o=>o.price)),"offerCount":os.length,"availability":os.some(o=>o.stock)?"https://schema.org/InStock":"https://schema.org/OutOfStock","seller":{"@type":"Organization","name":"PartsBazar BD"}}}}
const itemHref=(m,p)=>'#item-'+m.slug+'--'+p.k;
const SYM={
display:['গ্লাস ভেঙে গেছে বা ফেটে গেছে','টাচ কাজ করে না, অথবা নিজে নিজে চাপ পড়ে','স্ক্রিনে কালো দাগ বা সবুজ/সাদা লাইন','ফোন বাজে কিন্তু ডিসপ্লে জ্বলে না'],
battery:['চার্জ খুব দ্রুত শেষ হয়ে যায়','ব্যাটারি ফুলে ব্যাক কভার উঁচু হয়ে গেছে','৩০–৪০% চার্জ থাকতেই হঠাৎ বন্ধ হয়ে যায়','চার্জ হতে অনেক বেশি সময় লাগে'],
backcover:['ব্যাক গ্লাস ফেটে বা ভেঙে গেছে','কভারে দাগ পড়েছে বা রং উঠে গেছে','ফোনকে আবার নতুনের মতো দেখাতে চান'],
chargingport:['চার্জার লাগালে চার্জ হয় না','কেবল নাড়ালে চার্জ আসে আর যায়','কম্পিউটার বা ডেটা কেবলে কানেক্ট হয় না','কলে অপর পাশে আপনার কথা যায় না'],
rearcam:['ছবি ঝাপসা আসে, ফোকাস হয় না','ক্যামেরা অ্যাপ কালো স্ক্রিন দেখায়','ক্যামেরা কাঁপে বা শব্দ করে','ক্যামেরার গ্লাস ভেঙে গেছে'],
frontcam:['সেলফি ঝাপসা বা কালো আসে','ভিডিও কলে ক্যামেরা চালু হয় না','ফেস আনলক কাজ করে না'],
motherboard:['ফোন একদম চালু হয় না (ডেড)','বারবার রিস্টার্ট বা লোগোতে আটকে থাকে','পানিতে পড়ে নষ্ট হয়ে গেছে','নেটওয়ার্ক বা ওয়াইফাই কাজ করে না'],
glass:['উপরের গ্লাস ফেটেছে কিন্তু ডিসপ্লে ঠিক আছে','গ্লাসে দাগ, ছবি পরিষ্কার দেখা যায় না','টাচ মাঝে মাঝে কাজ করে না'],
speaker:['রিং বা গানের শব্দ কম বা ফাটা ফাটা আসে','লাউডস্পিকারে কোনো শব্দই নেই','ভিডিওতে শব্দ ভাঙা ভাঙা'],
earpiece:['কলে অপর পাশের কথা শোনা যায় না','কানে কম শব্দ বা খড়খড় আওয়াজ'],
mic:['কলে অপর পাশে আপনার কথা যায় না','ভয়েস রেকর্ডে শব্দ আসে না','হোয়াটসঅ্যাপ ভয়েসে শুধু শোঁ শোঁ শব্দ'],
flex:['ডিসপ্লে আসে-যায়, ঝিলমিল করে','চার্জ, টাচ বা বাটনের সমস্যা একসাথে'],
frame:['বডি বাঁকা হয়ে গেছে বা ভেঙে গেছে','ফ্রেমে গভীর দাগ, দেখতে পুরনো লাগে','বাটন ঢিলা, ডিসপ্লে ঠিকমতো বসে না'],
buttons:['পাওয়ার বাটন কাজ করে না','ভলিউম বাটন চাপলে কিছু হয় না','বাটন আটকে থাকে, ফোন রিস্টার্ট হয়'],
fingerprint:['ফিঙ্গারপ্রিন্ট আর চেনে না','সেটিংসে ফিঙ্গারপ্রিন্ট অপশন আসে না','সেন্সর ভেঙে গেছে বা দেবে গেছে'],
simtray:['সিম ট্রে হারিয়ে গেছে','সিম ঢিলা থাকে, নেটওয়ার্ক যায়-আসে','ট্রে ভেঙে গেছে'],
vibrator:['ফোন ভাইব্রেট করে না','ভাইব্রেশনে কড়কড় শব্দ হয়'],
charger:['চার্জার গরম হয়, আস্তে চার্জ হয়','কেবল কেটে গেছে বা ঢিলা','ফাস্ট চার্জিং কাজ করে না']
};
const symFor=p=>SYM[p.k]||[p.bn+' ঠিকমতো কাজ করছে না','ভেঙে গেছে বা ক্ষতিগ্রস্ত'];
const HL={screen:[150,190],battery:[150,195],cam:[112,82],port:[150,356],chip:[150,185],spk:[188,356],mic:[112,356],frame:[232,200],flex:[150,140],fp:[150,130],tray:[232,120],vib:[150,300],plug:[150,190]};
function phoneSVG(p){
  const t=p.i,[x,y]=HL[t]||[150,190],R='#e63946';
  const xray=['battery','chip','flex','vib','spk','mic','port'].includes(t);
  let inner='';
  if(t==='screen')inner=`<rect x="80" y="34" width="140" height="312" rx="22" fill="url(#gs)"/><rect x="80" y="34" width="140" height="312" rx="22" fill="none" stroke="${R}" stroke-width="3.5" stroke-dasharray="9 7"/>`;
  if(t==='battery')inner=`<rect x="102" y="110" width="96" height="170" rx="12" fill="#0b6e4f" stroke="${R}" stroke-width="3.5"/><path d="M156 160l-18 36h22l-14 34" stroke="#fff" stroke-width="7" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
  if(t==='chip'||t==='flex')inner=`<rect x="92" y="70" width="116" height="230" rx="12" fill="#2e7d5b"/><rect x="122" y="150" width="56" height="56" rx="6" fill="#14213d" stroke="${R}" stroke-width="3"/><path d="M100 100h40M160 100h40M100 250h100M110 120v20M190 230v20" stroke="#ffd166" stroke-width="3"/>`;
  if(t==='cam')inner=`<rect x="88" y="52" width="58" height="62" rx="16" fill="#1d2b44"/><circle cx="112" cy="72" r="11" fill="#0a1222" stroke="#5f7aa0" stroke-width="3"/><circle cx="126" cy="96" r="11" fill="#0a1222" stroke="#5f7aa0" stroke-width="3"/>`;
  if(t==='fp')inner=`<circle cx="150" cy="130" r="20" fill="#1d2b44" stroke="#5f7aa0" stroke-width="3"/>`;
  if(t==='frame')inner=`<rect x="62" y="14" width="176" height="352" rx="38" fill="none" stroke="${R}" stroke-width="3.5" stroke-dasharray="10 7"/>`;
  if(t==='tray')inner=`<rect x="228" y="100" width="22" height="42" rx="4" fill="#c0c7d1" stroke="${R}" stroke-width="3"/>`;
  if(t==='spk'||t==='mic'||t==='port')inner+=`<g fill="#0a1222"><rect x="134" y="352" width="32" height="8" rx="4"/><circle cx="104" cy="356" r="2.5"/><circle cx="112" cy="356" r="2.5"/><circle cx="188" cy="356" r="2.5"/><circle cx="196" cy="356" r="2.5"/></g>`;
  if(t==='vib')inner=`<rect x="128" y="282" width="44" height="36" rx="8" fill="#5f7aa0" stroke="${R}" stroke-width="3"/>`;
  if(t==='plug')inner=`<rect x="80" y="34" width="140" height="312" rx="22" fill="url(#gs)"/><path d="M150 380v40" stroke="#14213d" stroke-width="6"/>`;
  const back=['cam','fp','battery','chip','flex','vib'].includes(t);
  return `<svg class="ph" viewBox="0 0 300 430" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="gs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1fb37f"/><stop offset=".55" stop-color="#0b6e4f"/><stop offset="1" stop-color="#14213d"/></linearGradient></defs>
  <ellipse cx="150" cy="405" rx="95" ry="12" fill="#000" opacity=".12"/>
  <rect x="68" y="20" width="164" height="340" rx="34" fill="#14213d"/>
  <rect x="74" y="26" width="152" height="328" rx="28" fill="${back?'#26354f':xray?'#dfe9e4':'#e9f3ee'}"/>
  ${!back&&t!=='screen'&&t!=='plug'?`<rect x="80" y="34" width="140" height="312" rx="22" fill="${xray?'#cfded7':'#d8ebe2'}"/>`:''}
  ${!back?'<rect x="132" y="40" width="36" height="9" rx="5" fill="#14213d"/>':''}
  ${inner}
  <circle class="pl" cx="${x}" cy="${y}" r="14" fill="none" stroke="${R}" stroke-width="3"/>
  <circle cx="${x}" cy="${y}" r="6" fill="${R}"/>
  </svg>`;
}
const FE=(f,n)=>f.querySelector('[name="'+n+'"]');
const FV=(f,n)=>(f.querySelector('[name="'+n+'"]:checked')||{}).value;
const icon=k=>`<svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${IC[k]||IC.chip}</svg>`;

/* build model index */
const BRANDS=[],MODELS=[],BY={};
for(const [b,o] of Object.entries(RAW)){
  const ms=o.m.split(',').map(s=>{const [n,t]=s.split(':');const name=n.trim();
    const m={brand:b,bs:slug(b),name,full:b==='Apple'?name:b+' '+name,tier:+t||3,slug:slug(b+' '+name)};
    m.key=(b+' '+name).toLowerCase().replace(/[^a-z0-9+ ]/g,' ');MODELS.push(m);BY[m.slug]=m;return m});
  BRANDS.push({name:b,slug:slug(b),c:o.c,models:ms});
}
const PBY=Object.fromEntries(PARTS.map(p=>[p.k,p]));
const F1=[.4,.6,1,1.7,3],F0=[.6,.8,1,1.3,1.8];
function offersRaw(m,p){
  return COND.filter(c=>!(p.nc&&c.k==='nc')).map(c=>{
    const seed=h(m.slug+p.k+c.k);
    let pr=p.b*(p.s?F1:F0)[m.tier-1]*c.m*(m.brand==='Apple'?1.25:1)*(.92+(seed%17)/100);
    const grade=c.k==='us'?(seed%3?'A':'B'):'';
    if(grade==='B')pr*=.85;
    pr=Math.max(80,Math.round(pr/10)*10);
    const mrp=Math.round(pr*1.18/10)*10;
    return {id:m.slug+'|'+p.k+'|'+c.k,c,price:pr,mrp,stock:seed%11,seller:SELLERS[(seed>>>3)%SELLERS.length],grade};
  });
}
function offers(m,p){return offersRaw(m,p).map(applyOV)}
function findOffer(id){const [ms,pk,ck]=id.split('|');const m=BY[ms],p=PBY[pk];if(!m||!p)return null;const o=offers(m,p).find(x=>x.c.k===ck);return o&&{o,m,p}}

let cart=store.get('pb_cart',[]);
let listings=store.get('pb_list',[]);
let partFocus=null, lastQ='';
const saveCart=()=>{store.set('pb_cart',cart);const n=bn(cart.reduce((a,c)=>a+c.q,0));$('#cartN').textContent=n;const n2=document.getElementById('cartN2');if(n2)n2.textContent=n};

/* ===================== API, ACCOUNTS, SETTINGS ===================== */
let SET={din:70,dout:130,free:5000,fit:300,notice:''};
let ME=null, OV={};
const STATUS={pending:'নতুন',confirmed:'কনফার্মড',shipped:'পাঠানো হয়েছে',delivered:'ডেলিভারড',cancelled:'বাতিল'};
const STCLS={pending:'used',confirmed:'copy',shipped:'copy',delivered:'new',cancelled:'user'};
function applyOV(o){const v=OV[o.id];if(!v)return o;const r={...o};if(v.price>0){r.price=+v.price;r.mrp=Math.round(r.price*1.18/10)*10}if(v.stock!=null&&v.stock!=='')r.stock=+v.stock;return r}
function addCustomModel(cm){
  if(BY[slug(cm.brand+' '+cm.name)])return;
  let b=BRANDS.find(x=>x.name.toLowerCase()===cm.brand.toLowerCase());
  if(!b){b={name:cm.brand,slug:slug(cm.brand),c:'#475569',models:[]};BRANDS.push(b)}
  const name=cm.name.trim(),m={brand:b.name,bs:b.slug,name,full:b.name==='Apple'?name:b.name+' '+name,tier:+cm.tier||2,slug:slug(b.name+' '+name),custom:cm.id};
  m.key=(b.name+' '+name).toLowerCase().replace(/[^a-z0-9+ ]/g,' ');b.models.unshift(m);MODELS.push(m);BY[m.slug]=m;
}
/* --- browser demo backend (used only when the site runs without the Cloudflare API, e.g. this preview) --- */
const MOCK={
  db(){const d=store.get('pb_db',null)||{};for(const k of ['users','orders','listings','requests','models','visits','errors','notifs'])d[k]=d[k]||[];d.overrides=d.overrides||{};d.images=d.images||{};d.config=d.config||{fb_hour:10,graph_version:'v23.0',alert_sms:true,alert_email:true,admin_phone:'01974585757',admin_email:'info@partsbazar.store'};d.fb=d.fb||[];d.settings=d.settings||{};d.sessions=d.sessions||{};d.seq=d.seq||1;return d},
  save(d){if(d.visits.length>3000)d.visits=d.visits.slice(-3000);if(d.errors.length>500)d.errors=d.errors.slice(-500);if(d.notifs.length>500)d.notifs=d.notifs.slice(-500);store.set('pb_db',d)},
  hash(s){let x=0;for(let i=0;i<s.length;i++)x=(x*31+s.charCodeAt(i))|0;return 'm'+(x>>>0).toString(36)}
};
function mockNotify(d,kind,o){const t=NOTE[kind]&&NOTE[kind](o);if(!t)return;const now=new Date().toISOString();
  if(o.phone)d.notifs.push({channel:'sms',to:o.phone,kind,body:t.sms,status:'ডেমো: পাঠানো হয়নি',created:now});
  if(o.email)d.notifs.push({channel:'email',to:o.email,kind,body:t.subject,status:'ডেমো: পাঠানো হয়নি',created:now});
  if(t.admin){d.notifs.push({channel:'sms',to:'01974585757 (অ্যাডমিন)',kind:kind+'-admin',body:t.admin,status:'ডেমো: পাঠানো হয়নি',created:now})}}
function mockApi(method,url,body){
  const d=MOCK.db(),[pth,qs]=url.split('?'),q=new URLSearchParams(qs||''),seg=pth.replace(/^\/api\//,'').split('/');
  const tok=store.get('pb_tok',''),me=d.sessions[tok]?d.users.find(u=>u.id===d.sessions[tok]):null;
  const now=new Date().toISOString(),id=()=>d.seq++;
  const fail=(m,c=400)=>{const e=new Error(m);e.code=c;throw e};
  const pub=u=>u&&{id:u.id,name:u.name,phone:u.phone,email:u.email,role:u.role};
  const admin=()=>{if(!me||me.role!=='admin')fail('অ্যাডমিন অনুমতি নেই',403)};
  const done=r=>{MOCK.save(d);return Promise.resolve(JSON.parse(JSON.stringify(r)))};
  try{
  const r=seg.join('/');
  if(r==='catalog')return done({overrides:d.overrides,models:d.models,settings:d.settings,listings:d.listings.filter(l=>l.status==='approved'),images:d.images,online:!!d.config.ssl_enabled});
  if(r==='me')return done({user:pub(me)});
  if(r==='auth/register'){const b=body;if(!b.name||!b.password||b.password.length<6)fail('নাম ও কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড দিন');
    if(d.users.some(u=>u.phone===b.phone||(b.email&&u.email===b.email.toLowerCase())))fail('এই মোবাইল/ইমেইল দিয়ে আগেই অ্যাকাউন্ট আছে');
    const u={id:id(),name:b.name,phone:b.phone,email:(b.email||'').toLowerCase(),pw:MOCK.hash(b.password),role:(b.email||'').toLowerCase()==='info@partsbazar.store'?'admin':'customer',blocked:0,created:now};
    d.users.push(u);mockNotify(d,'welcome',u);const t='t'+Math.random().toString(36).slice(2);d.sessions[t]=u.id;store.set('pb_tok',t);return done({user:pub(u)})}
  if(r==='auth/login'){const k=(body.id||'').toLowerCase();const u=d.users.find(x=>x.phone===k||x.email===k);if(!u||u.pw!==MOCK.hash(body.password||''))fail('মোবাইল/ইমেইল বা পাসওয়ার্ড ভুল',401);if(u.blocked)fail('অ্যাকাউন্টটি ব্লক করা আছে',403);
    const t='t'+Math.random().toString(36).slice(2);d.sessions[t]=u.id;store.set('pb_tok',t);return done({user:pub(u)})}
  if(r==='auth/logout'){delete d.sessions[tok];store.set('pb_tok','');return done({ok:1})}
  if(r==='orders'&&method==='POST'){const o={...body,id:id(),code:'PB'+String(Date.now()).slice(-7),user_id:me?me.id:null,status:'pending',note:'',created:now};d.orders.push(o);mockNotify(d,'order',o);return done({order:{id:o.id,code:o.code}})}
  if(r==='orders/mine'){if(!me)fail('লগইন করুন',401);return done({orders:d.orders.filter(o=>o.user_id===me.id).reverse()})}
  if(r==='listings'&&method==='POST'){const l={...body,id:id(),user_id:me?me.id:null,status:'pending',created:now};d.listings.push(l);return done({listing:l})}
  if(r==='listings/mine'){if(!me)fail('লগইন করুন',401);return done({listings:d.listings.filter(l=>l.user_id===me.id).reverse()})}
  if(r==='pay/init'){const o=d.orders.find(x=>x.code===body.code);if(o){o.paid=1;o.pay_ref='DEMO';}return done({demo:true})}
  if(r==='requests'){d.requests.push({...body,id:id(),status:'open',created:now});return done({ok:1})}
  if(r==='track'){d.visits.push({...body,id:id(),country:'BD',city:'Dhaka (ডেমো)',device:/Mobi/.test(navigator.userAgent)?'mobile':'desktop',created:now});return done({ok:1})}
  if(r==='errors'&&method==='POST'){d.errors.push({...body,id:id(),created:now});return done({ok:1})}
  if(seg[0]==='admin'){admin();const t=seg[1],rid=+seg[2];
    if(t==='stats')return done(adminStats(d));
    if(t==='orders'&&method==='GET')return done({items:d.orders.filter(o=>!q.get('status')||o.status===q.get('status')).slice().reverse()});
    if(t==='orders'&&method==='PATCH'){const o=d.orders.find(x=>x.id===rid);const ch=body.status&&body.status!==o.status;Object.assign(o,body);if(ch)mockNotify(d,'status',o);return done({ok:1})}
    if(t==='overrides'&&method==='POST'){for(const it of body.items){if(it.reset)delete d.overrides[it.id];else d.overrides[it.id]={price:it.price,stock:it.stock}}return done({ok:1})}
    if(t==='models'&&method==='POST'){const m={...body,id:id(),created:now};d.models.push(m);return done({model:m})}
    if(t==='models'&&method==='DELETE'){d.models=d.models.filter(m=>m.id!==rid);return done({ok:1})}
    if(t==='listings'&&method==='GET')return done({items:d.listings.slice().reverse()});
    if(t==='listings'&&method==='PATCH'){const l=d.listings.find(x=>x.id===rid);Object.assign(l,body);if(body.status==='approved')mockNotify(d,'listing',l);return done({ok:1})}
    if(t==='listings'&&method==='DELETE'){d.listings=d.listings.filter(x=>x.id!==rid);return done({ok:1})}
    if(t==='requests'&&method==='GET')return done({items:d.requests.slice().reverse()});
    if(t==='requests'&&method==='PATCH'){const rq=d.requests.find(x=>x.id===rid);Object.assign(rq,body);if(body.status==='done')mockNotify(d,'request',rq);return done({ok:1})}
    if(t==='notify-status')return done({sms:false,email:false,demo:true});
    if(t==='notify'&&method==='GET')return done({items:d.notifs.slice().reverse()});
    if(t==='notify'&&method==='POST'){const targets=body.all?d.users.map(u=>({phone:u.phone,email:u.email})):[{phone:body.phone,email:body.email}];targets.forEach(x=>mockNotify(d,'custom',{...x,subject:body.subject,message:body.message}));return done({sent:targets.length})}
    if(t==='images'&&method==='POST'){d.images[body.key]=body.data;return done({ok:1})}
    if(t==='images'&&method==='DELETE'){delete d.images[seg[2]];return done({ok:1})}
    if(t==='users'&&method==='GET')return done({items:d.users.map(u=>({...pub(u),blocked:u.blocked,created:u.created})).reverse()});
    if(t==='users'&&method==='PATCH'){Object.assign(d.users.find(x=>x.id===rid),body);return done({ok:1})}
    if(t==='integrations'&&method==='GET'){const c={...d.config};return done(c)}
    if(t==='integrations'&&method==='PUT'){Object.assign(d.config,body);return done({ok:1})}
    if(t==='fb'&&method==='GET')return done({items:d.fb.slice().reverse(),connected:!!(d.config.fb_page_id&&d.config.fb_token),auto:!!d.config.fb_auto,hour:+d.config.fb_hour||10});
    if(t==='fb'&&seg[2]==='queue'){body.items.forEach(x=>d.fb.push({...x,id:id(),status:'queued',created:now}));return done({ok:1})}
    if(t==='fb'&&seg[2]==='post'){d.fb.push({...body,id:id(),status:'posted',posted:now,created:now});return done({ok:1,demo:true})}
    if(t==='fb'&&method==='DELETE'){d.fb=seg[2]==='queued'?d.fb.filter(x=>x.status!=='queued'):d.fb.filter(x=>x.id!==+seg[2]);return done({ok:1})}
    if(t==='courier'&&method==='POST'){const o=d.orders.find(x=>x.id===rid);o.courier='Steadfast (ডেমো)';o.tracking='DEMO'+String(Date.now()).slice(-6);o.courier_status='in_review';if(o.status==='pending'||o.status==='confirmed'){o.status='shipped';mockNotify(d,'status',o)}return done({ok:1,tracking:o.tracking})}
    if(t==='courier'&&method==='GET'){const o=d.orders.find(x=>x.id===rid);return done({status:o.courier_status||'unknown'})}
    if(t==='settings'&&method==='PUT'){d.settings=body;return done({ok:1})}
    if(t==='visits')return done(visitStats(d.visits,+(q.get('days')||7)));
    if(t==='errors'&&method==='GET')return done({items:d.errors.slice().reverse()});
    if(t==='errors'&&method==='DELETE'){d.errors=[];return done({ok:1})}
  }
  fail('পাওয়া যায়নি',404);
  }catch(e){return Promise.reject(e)}
}
function adminStats(d){const today=new Date().toISOString().slice(0,10),live=d.orders.filter(o=>o.status!=='cancelled');
  return {orders:d.orders.length,pending:d.orders.filter(o=>o.status==='pending').length,today:d.orders.filter(o=>(o.created||'').startsWith(today)).length,revenue:live.filter(o=>o.status==='delivered').reduce((a,o)=>a+(+o.total||0),0),pipeline:live.filter(o=>o.status!=='delivered').reduce((a,o)=>a+(+o.total||0),0),listingsPending:d.listings.filter(l=>l.status==='pending').length,requestsOpen:d.requests.filter(r=>r.status==='open').length,users:d.users.length,visitsToday:d.visits.filter(v=>(v.created||'').startsWith(today)).length,errors:d.errors.length}}
function visitStats(vs,days){const since=new Date(Date.now()-days*864e5).toISOString();const v=vs.filter(x=>x.created>=since);
  const top=(f,n=10)=>{const c={};v.forEach(x=>{const k=f(x);if(k)c[k]=(c[k]||0)+1});return Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,n)};
  const byDay={};v.forEach(x=>{const k=x.created.slice(0,10);byDay[k]=byDay[k]||{pv:0,s:new Set()};byDay[k].pv++;byDay[k].s.add(x.sid)});
  return {pageviews:v.filter(x=>x.type!=='search').length,visitors:new Set(v.map(x=>x.sid)).size,
    days:Object.keys(byDay).sort().map(k=>[k,byDay[k].pv,byDay[k].s.size]),
    pages:top(x=>x.type==='search'?null:x.path),sources:top(x=>x.type==='search'?null:x.source),countries:top(x=>x.country),cities:top(x=>x.city),devices:top(x=>x.device),
    searches:top(x=>x.type==='search'?x.q:null,15),recent:v.slice(-40).reverse()}}

const NOTE={
  welcome:u=>({sms:`PartsBazar BD তে স্বাগতম ${u.name}! আপনার অ্যাকাউন্ট তৈরি হয়েছে। সাহায্যে WhatsApp: 01974585757`,subject:'PartsBazar BD তে স্বাগতম'}),
  order:o=>({sms:`ধন্যবাদ ${o.name}! অর্ডার ${o.code} পেয়েছি, মোট ${o.total} টাকা। শিগগিরই কল করে কনফার্ম করব। 01974585757`,subject:'অর্ডার পেয়েছি: '+o.code,admin:`নতুন অর্ডার ${o.code}: ${o.name} ${o.phone}, ${o.total} টাকা`}),
  status:o=>({sms:`অর্ডার ${o.code}: ${STATUS[o.status]||o.status}। প্রশ্ন থাকলে কল/WhatsApp: 01974585757 - PartsBazar BD`,subject:'অর্ডার আপডেট: '+o.code+' ('+(STATUS[o.status]||o.status)+')'}),
  listing:l=>({sms:`আপনার বিজ্ঞাপন অনুমোদিত হয়েছে এবং PartsBazar BD তে প্রকাশিত। ক্রেতা সরাসরি আপনাকে কল করবে।`,subject:'বিজ্ঞাপন প্রকাশিত হয়েছে'}),
  request:r=>({sms:`আপনার খোঁজা পার্টস পাওয়া গেছে! অর্ডার করতে কল/WhatsApp করুন: 01974585757 - PartsBazar BD`,subject:'আপনার পার্টস পাওয়া গেছে'}),
  custom:o=>({sms:o.message,subject:o.subject||'PartsBazar BD'})
};
let IMGS={};
const imgSrc=k=>IMGS[k]?(ST?'/api/img/'+k+'?v='+IMGS[k]:IMGS[k]):null;
async function api(method,url,body){
  if(ST){
    const r=await fetch(url,{method,headers:body?{'Content-Type':'application/json'}:{},body:body?JSON.stringify(body):undefined,credentials:'same-origin'});
    let j={};try{j=await r.json()}catch(e){}
    if(!r.ok){const e=new Error(j.error||('সার্ভার সমস্যা ('+r.status+')'));e.code=r.status;throw e}
    return j;
  }
  return mockApi(method,url,body);
}
/* --- visitor tracking & error reporting --- */
const SID=(()=>{let s='';try{s=sessionStorage.getItem('pb_sid')||''}catch(e){}if(!s){s=Math.random().toString(36).slice(2,10);try{sessionStorage.setItem('pb_sid',s)}catch(e){}}return s})();
function sourceOf(){const p=new URLSearchParams(location.search);if(p.get('utm_source'))return p.get('utm_source');const r=document.referrer;if(!r)return 'সরাসরি (Direct)';try{const hst=new URL(r).hostname.replace(/^www\./,'');if(hst===location.hostname.replace(/^www\./,''))return null;if(/google\./.test(hst))return 'Google';if(/facebook|fb\.|messenger/.test(hst))return 'Facebook';if(/bing\./.test(hst))return 'Bing';if(/youtube/.test(hst))return 'YouTube';if(/whatsapp|wa\.me/.test(hst))return 'WhatsApp';return hst}catch(e){return null}}
const FIRST_SOURCE=(()=>{let s=null;try{s=sessionStorage.getItem('pb_src')}catch(e){}if(!s){s=sourceOf()||'সরাসরি (Direct)';try{sessionStorage.setItem('pb_src',s)}catch(e){}}return s})();
function track(type,extra){api('POST','/api/track',{type,sid:SID,path:(ST?location.pathname:'/')+(location.hash||''),title:document.title.slice(0,120),source:FIRST_SOURCE,...extra}).catch(()=>{})}
let errCount=0;
function reportError(msg,src,line){if(errCount++>20)return;api('POST','/api/errors',{msg:String(msg).slice(0,500),src:String(src||'').slice(0,200),line:line||0,path:location.pathname+location.hash,ua:navigator.userAgent.slice(0,160)}).catch(()=>{})}
window.addEventListener('error',e=>reportError(e.message,e.filename,e.lineno));
window.addEventListener('unhandledrejection',e=>{const m=e.reason&&e.reason.message||String(e.reason);if(!/লগইন|অনুমতি|ভুল|আছে|দিন/.test(m))reportError('Promise: '+m,'',0)});
/* --- Cloudflare Turnstile (enabled when window.PB_TS_KEY is set on the live site) --- */
function tsSlot(){return window.PB_TS_KEY?'<div class="full ts-slot"></div>':''}
function tsRender(root){if(!window.PB_TS_KEY)return;const go2=()=>root.querySelectorAll('.ts-slot').forEach(el=>{if(!el.dataset.r){el.dataset.r=1;turnstile.render(el,{sitekey:window.PB_TS_KEY})}});
  if(window.turnstile)go2();else if(!document.getElementById('ts-js')){const s=document.createElement('script');s.id='ts-js';s.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';s.onload=go2;document.head.appendChild(s)}else setTimeout(()=>tsRender(root),400)}
const tsToken=f=>{const i=f.querySelector('[name="cf-turnstile-response"]');return i?i.value:''};

/* ===================== CONTENT (AdSense/SEO: প্রতিটি পার্টস ও মডেলের নিজস্ব তথ্য) ===================== */
const PGUIDE={
display:{a:'ডিসপ্লে হলো ফোনের সবচেয়ে দামি ও গুরুত্বপূর্ণ পার্টসগুলোর একটি। বেশিরভাগ আধুনিক ফোনে ডিসপ্লে, টাচ আর সামনের গ্লাস একসাথে জোড়া লাগানো একটি ইউনিট হিসেবে আসে, তাই শুধু গ্লাস ভাঙলেও অনেক সময় পুরো ইউনিট বদলাতে হয়।',c:'অর্ডারের আগে নিশ্চিত হোন আপনার ফোনের প্যানেল AMOLED/OLED নাকি LCD, আর ফ্রেমসহ চান নাকি ফ্রেম ছাড়া। একই নামের মডেলের 4G ও 5G সংস্করণে ডিসপ্লের মাপ বা কানেক্টর আলাদা হতে পারে, তাই About phone থেকে মডেল কোড মিলিয়ে নিন।',f:'ডিসপ্লে লাগানোর আগে ব্যাটারির কানেক্টর খুলে নিন। নতুন প্যানেল পুরোপুরি আটকানোর আগে টাচ, উজ্জ্বলতা ও ক্যামেরা কাটআউট ঠিক আছে কিনা চালু করে দেখে নিন, কারণ আঠা লাগানোর পর রিটার্ন করা কঠিন।'},
battery:{a:'ব্যাটারি একটি ক্ষয়শীল পার্টস। সাধারণত ৫০০ থেকে ৮০০ বার পুরো চার্জ হওয়ার পর এর ধারণক্ষমতা স্পষ্টভাবে কমতে থাকে, তখন ফোন দ্রুত চার্জ শেষ হয় বা হঠাৎ বন্ধ হয়ে যায়।',c:'ব্যাটারির গায়ে লেখা মডেল কোড (যেমন BN, BLP, HB বা EB দিয়ে শুরু) আর ক্ষমতা (mAh) আপনার পুরনো ব্যাটারির সাথে মিলিয়ে নিন। একই সিরিজের আলাদা মডেলে কানেক্টর এক রকম দেখালেও ভোল্টেজ বা মাপ আলাদা হতে পারে।',f:'ফুলে যাওয়া ব্যাটারি কখনো চাপ দিয়ে বা ধারালো কিছু দিয়ে তুলবেন না, এতে আগুন ধরতে পারে। নতুন ব্যাটারি লাগানোর পর প্রথম কয়েকবার পুরো চার্জ দিন, যাতে ফোন সঠিক চার্জ লেভেল দেখাতে শেখে।'},
backcover:{a:'ব্যাক কভার বা পেছনের গ্লাস ফোনকে ধুলা ও পানি থেকে রক্ষা করে। অনেক ফোনে এর সাথে ক্যামেরা লেন্সের কাচও যুক্ত থাকে, আর ওয়্যারলেস চার্জিং ফোনে এটা গ্লাসের তৈরি।',c:'রং ও ক্যামেরা কাটআউটের আকার মিলিয়ে নিন। কিছু মডেলে ব্যাক কভারের সাথে ক্যামেরা লেন্স ও সাইড বাটন আসে, কিছুতে আসে না, অর্ডারের সময় জেনে নিন।',f:'গ্লাস ব্যাক খুলতে হিট গান বা গরম প্লেট লাগে। পুরনো আঠা ভালোভাবে পরিষ্কার করে নতুন আঠা লাগালে পানি ও ধুলা ঢোকার ঝুঁকি কমে।'},
chargingport:{a:'চার্জিং পোর্ট বোর্ডে সাধারণত USB পোর্ট, মাইক্রোফোন এবং কিছু ফোনে হেডফোন জ্যাক একসাথে থাকে। ঢিলা কেবল, ধীর চার্জিং বা মাঝে মাঝে চার্জ বন্ধ হওয়া এর সাধারণ লক্ষণ।',c:'আপনার ফোনে Type-C নাকি Micro-USB পোর্ট, আর বোর্ডটি আলাদা ছোট বোর্ড নাকি মাদারবোর্ডে সোল্ডার করা, তা জেনে নিন। দ্বিতীয় ক্ষেত্রে টেকনিশিয়ানের সোল্ডারিং লাগবে।',f:'পোর্ট বদলানোর আগে টুথপিক বা প্লাস্টিকের কিছু দিয়ে ময়লা পরিষ্কার করে একবার চেষ্টা করুন, অনেক সময় শুধু লিন্ট জমে থাকার কারণে চার্জ নেয় না।'},
rearcam:{a:'পেছনের ক্যামেরা মডিউলে লেন্স, সেন্সর আর ফোকাসের মোটর থাকে। ঝাপসা ছবি, ফোকাস না হওয়া, কালো স্ক্রিন বা ক্যামেরা খুলতে গেলে কাঁপা এর ত্রুটির লক্ষণ।',c:'অনেক ফোনে একাধিক ক্যামেরা থাকে (মেইন, আল্ট্রা-ওয়াইড, ম্যাক্রো, টেলিফটো)। কোন ক্যামেরাটি নষ্ট তা জেনে সেটিই অর্ডার করুন। শুধু বাইরের লেন্সের কাচ ফাটলে পুরো মডিউল লাগে না।',f:'সেন্সরে আঙুল লাগাবেন না এবং ধুলামুক্ত জায়গায় লাগান। লাগানোর পর অটোফোকাস, ফ্ল্যাশ ও প্রতিটি লেন্স আলাদা করে পরীক্ষা করুন।'},
frontcam:{a:'ফ্রন্ট বা সেলফি ক্যামেরা ভিডিও কল ও ফেস আনলকে ব্যবহার হয়। পাঞ্চ-হোল ডিসপ্লের ফোনে এটি ডিসপ্লের নিচে থাকে, তাই ডিসপ্লে বদলানোর সময় এটি ঠিকমতো বসানো জরুরি।',c:'কিছু ফোনে সেলফি ক্যামেরার সাথে প্রক্সিমিটি বা আলো মাপার সেন্সর একই ফ্লেক্সে থাকে। আইফোনে ফেস আইডির অংশগুলো আলাদা করে বদলানো যায় না, সেটা আগে জেনে নিন।',f:'ক্যামেরা লাগানোর পর ভিডিও কল করে মাইক ও ক্যামেরা একসাথে পরীক্ষা করুন, আর কলের সময় স্ক্রিন বন্ধ হচ্ছে কিনা দেখুন (প্রক্সিমিটি সেন্সর)।'},
motherboard:{a:'মাদারবোর্ডে প্রসেসর, মেমোরি ও স্টোরেজ থাকে, তাই এটাই ফোনের মস্তিষ্ক। মাদারবোর্ড বদলালে পুরনো ডেটা থাকে না, এবং অনেক ক্ষেত্রে IMEI ও নেটওয়ার্ক সংক্রান্ত বিষয় যাচাই করতে হয়।',c:'RAM ও স্টোরেজ সংস্করণ (যেমন 6/128 বা 8/256) এবং রিজিয়ন বা ভেরিয়েন্ট মিলিয়ে নিন। মাদারবোর্ড বদলানোর আগে একজন অভিজ্ঞ টেকনিশিয়ান দিয়ে নিশ্চিত হোন যে সমস্যাটি আসলেই বোর্ডে, অন্য সস্তা পার্টসে নয়।',f:'বৈধ IMEI ও কাগজপত্র নিশ্চিত না হয়ে কোনো বোর্ড কিনবেন না। লাগানোর আগে ব্যাটারি খুলে নিন এবং স্থির বিদ্যুৎ থেকে বাঁচতে অ্যান্টি-স্ট্যাটিক ব্যবস্থা নিন।'},
glass:{a:'টাচ গ্লাস (OCA) হলো ডিসপ্লের ওপরের কাচের স্তর। যদি শুধু কাচ ফেটে যায় কিন্তু ছবি ও টাচ ঠিক থাকে, তাহলে পুরো ডিসপ্লে না বদলে শুধু গ্লাস বদলে অনেক খরচ বাঁচানো যায়।',c:'গ্লাস বদলানো যাবে কিনা তা নির্ভর করে ডিসপ্লের ভেতরের প্যানেল অক্ষত আছে কিনা তার ওপর। কালো দাগ, লাইন বা টাচ কাজ না করলে গ্লাস নয়, পুরো ডিসপ্লে লাগবে।',f:'গ্লাস আলাদা করতে বিশেষ মেশিন (সেপারেটর ও ল্যামিনেটর) লাগে। ঘরে চেষ্টা করলে ভেতরের প্যানেল নষ্ট হওয়ার ঝুঁকি থাকে, তাই এটি দোকানে করানোই ভালো।'},
speaker:{a:'লাউড স্পিকার রিংটোন, গান ও স্পিকার ফোনের শব্দ দেয়। শব্দ ফাটা, খুব কম বা একেবারে না আসা এর সাধারণ সমস্যা, অনেক সময় যার কারণ শুধু গ্রিলে ময়লা জমা।',c:'স্পিকার বদলানোর আগে নরম ব্রাশ দিয়ে গ্রিল পরিষ্কার করুন এবং সেটিংসে কোনো ব্লুটুথ ডিভাইস যুক্ত আছে কিনা দেখুন। কিছু ফোনে স্পিকার নিচের বোর্ডের সাথে যুক্ত থাকে।',f:'লাগানোর পর রিংটোন, ভিডিও ও স্পিকার ফোন তিনভাবেই পরীক্ষা করুন। স্পিকারের রাবার গ্যাসকেট ঠিকমতো বসালে শব্দ পরিষ্কার হয় ও পানি কম ঢোকে।'},
earpiece:{a:'ইয়ারপিস হলো কানে লাগিয়ে কথা বলার সময় যে ছোট স্পিকার থেকে শব্দ আসে। কলের সময় অন্যজনের কথা শোনা না গেলে বা খুব আস্তে শোনা গেলে এটি দায়ী হতে পারে।',c:'অনেক নতুন ফোনে ইয়ারপিস দিয়েই স্টেরিও স্পিকারের দ্বিতীয় অংশের কাজ হয়। কিছু মডেলে এটি সেলফি ক্যামেরা বা সেন্সরের ফ্লেক্সের সাথে যুক্ত থাকে।',f:'বদলানোর আগে ইয়ারপিসের জালিতে জমা ময়লা পরিষ্কার করে দেখুন। লাগানোর পর একটি কল করে স্পিকার ও প্রক্সিমিটি সেন্সর একসাথে পরীক্ষা করুন।'},
mic:{a:'মাইক্রোফোন আপনার কণ্ঠ অন্যজনের কাছে পৌঁছায়। বেশিরভাগ ফোনে একাধিক মাইক থাকে: নিচে কথা বলার জন্য আর ওপরে শব্দ কমানোর জন্য।',c:'নিচের মাইক প্রায়ই চার্জিং পোর্ট বোর্ডের সাথে থাকে, তাই কিছু ফোনে আলাদা মাইক নয়, পুরো পোর্ট বোর্ড বদলাতে হয়। অর্ডারের আগে জেনে নিন।',f:'ভয়েস রেকর্ডার অ্যাপ দিয়ে নিচের ও ওপরের মাইক আলাদাভাবে পরীক্ষা করুন। মাইকের ছিদ্রে পিন ঢোকাবেন না, এতে ভেতরের ঝিল্লি নষ্ট হয়।'},
flex:{a:'মেইন ফ্লেক্স কেবল ফোনের ওপরের ও নিচের বোর্ড বা ডিসপ্লের সাথে মাদারবোর্ডের সংযোগ দেয়। ফ্লেক্স নষ্ট হলে চার্জ, টাচ বা ডিসপ্লে হঠাৎ বন্ধ হতে পারে।',c:'ফ্লেক্সের দৈর্ঘ্য ও কানেক্টরের পিন সংখ্যা মডেলভেদে আলাদা। পুরনো ফ্লেক্সের গায়ে লেখা কোড থাকলে সেটা পাঠালে সঠিক পার্টস মেলানো সহজ হয়।',f:'কানেক্টর লাগানোর সময় সোজা চাপ দিন, কাত করে চাপ দিলে পিন বেঁকে যেতে পারে। ফ্লেক্স ভাঁজ করে রাখবেন না।'},
frame:{a:'মিডল ফ্রেম বা হাউজিং ফোনের কাঠামো, যাতে ডিসপ্লে, ব্যাটারি ও বোর্ড বসানো থাকে। পড়ে গিয়ে বেঁকে গেলে ডিসপ্লে উঁচু হয়ে থাকা বা বাটন আটকে যাওয়ার সমস্যা হয়।',c:'রং এবং সাইড বাটন, সিম ট্রে ও স্পিকারের ছিদ্রের অবস্থান মিলিয়ে নিন। কিছু মডেলে ফ্রেমের সাথে ডিসপ্লে আগে থেকেই জোড়া থাকে।',f:'ফ্রেম বদলানো মানে প্রায় পুরো ফোন খুলে নতুন করে সাজানো। তাই এটি অভিজ্ঞ টেকনিশিয়ান দিয়ে করানো উচিত, আর সব স্ক্রু ও ছোট বন্ধনী ঠিক জায়গায় রাখা জরুরি।'},
buttons:{a:'পাওয়ার ও ভলিউম ফ্লেক্স হলো বাটনের নিচের পাতলা কেবল। বাটন না চাপা যাওয়া, নিজে নিজে ফোন রিস্টার্ট হওয়া বা ভলিউম আপনা থেকে বাড়া-কমা এর লক্ষণ।',c:'কিছু ফোনে পাওয়ার বাটনের মধ্যেই ফিঙ্গারপ্রিন্ট সেন্সর থাকে, তখন আলাদা পার্টস লাগে। আপনার ফোনে কোনটি আছে জেনে অর্ডার করুন।',f:'শুধু বাইরের প্লাস্টিক বাটন আটকে গেলে ফ্লেক্স না বদলে বাটন পরিষ্কার করে দেখুন। লাগানোর পর প্রতিটি বাটন কয়েকবার চেপে পরীক্ষা করুন।'},
fingerprint:{a:'ফিঙ্গারপ্রিন্ট সেন্সর পেছনে, পাশে (পাওয়ার বাটনে) বা ডিসপ্লের নিচে থাকতে পারে। ডিসপ্লের নিচের অপটিক্যাল বা আল্ট্রাসনিক সেন্সর ডিসপ্লে বদলানোর পর ঠিকমতো কাজ না করার সাধারণ কারণ।',c:'আপনার ফোনের সেন্সর কোথায় তা জেনে নিন। অনেক ব্র্যান্ডে সেন্সর মাদারবোর্ডের সাথে জোড়া থাকে, তখন নতুন সেন্সর লাগালেও কাজ নাও করতে পারে।',f:'নতুন সেন্সর লাগানোর পর পুরনো আঙুলের ছাপ মুছে নতুন করে যোগ করুন। স্ক্রিন প্রটেক্টর থাকলে সেটি ডিসপ্লের নিচের সেন্সরের সাথে মানানসই কিনা দেখুন।'},
simtray:{a:'সিম ট্রে সিম ও মেমোরি কার্ড ধরে রাখে। ট্রে হারিয়ে গেলে, বেঁকে গেলে বা রং মেলাতে চাইলে এটি বদলানো হয়।',c:'আপনার ফোন ডুয়াল সিম, নাকি সিমের সাথে মেমোরি কার্ড স্লট আছে, তা মিলিয়ে নিন। একই মডেলের বিভিন্ন দেশের সংস্করণে ট্রে আলাদা হতে পারে।',f:'বেঁকে যাওয়া ট্রে জোর করে ঢোকালে ভেতরের সিম রিডার নষ্ট হয়। নতুন ট্রে আলতো করে ঢোকান এবং রাবার সিল থাকলে সেটি ঠিকমতো বসেছে কিনা দেখুন।'},
vibrator:{a:'ভাইব্রেটর মোটর কল ও নোটিফিকেশনে কাঁপুনি দেয়। কাঁপুনি না হওয়া, দুর্বল হওয়া বা ঘড়ঘড় শব্দ হওয়া এর সমস্যার লক্ষণ।',c:'পুরনো ফোনে গোল কয়েন-আকৃতির মোটর আর নতুন ফোনে লম্বা লিনিয়ার মোটর থাকে। দুটো একে অপরের বদলে লাগানো যায় না।',f:'বদলানোর আগে সেটিংসে ভাইব্রেশন ও হ্যাপটিক চালু আছে কিনা দেখুন। লাগানোর পর কল, কিবোর্ড ও নোটিফিকেশনে কাঁপুনি পরীক্ষা করুন।'},
charger:{a:'চার্জার ও কেবল সঠিক না হলে ফোন ধীরে চার্জ হয়, গরম হয় বা ব্যাটারির আয়ু কমে। আপনার ফোনের সমর্থিত চার্জিং প্রযুক্তি অনুযায়ী অ্যাডাপ্টার বাছাই করা জরুরি।',c:'অ্যাডাপ্টারের ওয়াট (যেমন 18W, 25W, 33W, 67W), পোর্ট (USB-A নাকি Type-C) এবং কেবলের ধরন আপনার ফোনের সাথে মিলিয়ে নিন। বেশি ওয়াটের চার্জার সাধারণত নিরাপদ, তবে ফোন নিজের সর্বোচ্চ গতিতেই চার্জ নেবে।',f:'ছেঁড়া বা পোড়া দাগযুক্ত কেবল ব্যবহার করবেন না। নতুন চার্জারে চার্জ দেওয়ার সময় প্রথম দিকে ফোন অস্বাভাবিক গরম হচ্ছে কিনা খেয়াল রাখুন।'}
};
// ব্র্যান্ড অনুযায়ী মডেল নম্বর খোঁজার পথ ও বিশেষ সতর্কতা
const BTIP={
Apple:'আইফোনের মডেল জানতে Settings › General › About এ গিয়ে Model Name এবং Model Number দেখুন (Model Number এ একবার চাপলে A দিয়ে শুরু হওয়া নম্বর দেখায়)। আইফোনে ডিসপ্লে, ব্যাটারি বা ক্যামেরা বদলালে সেটিংসে "Unknown Part" বা "Genuine" নয় জাতীয় বার্তা আসতে পারে, আর ডিসপ্লে বদলালে True Tone চালু রাখতে টেকনিশিয়ানকে পুরনো ডিসপ্লের তথ্য স্থানান্তর করতে হয়।',
Samsung:'স্যামসাং ফোনের মডেল কোড SM- দিয়ে শুরু হয় (যেমন SM-A155F), যা Settings › About phone এ পাওয়া যায়। শেষের অক্ষর (F, E, B, U ইত্যাদি) রিজিয়ন বোঝায় এবং কিছু পার্টসে পার্থক্য আনতে পারে, তাই অর্ডারের সময় পুরো কোডটি জানান।',
Xiaomi:'শাওমি, রেডমি ও পোকো ফোনের মডেল নাম Settings › About phone এ থাকে, আর All specs এ গেলে পুরো মডেল কোড দেখা যায়। একই নামের গ্লোবাল ও চায়না সংস্করণে কিছু পার্টস আলাদা হতে পারে।',
Realme:'রিয়েলমি ফোনের মডেল কোড RMX দিয়ে শুরু হয় (Settings › About phone › Model)। একই নামের 4G ও 5G সংস্করণে ডিসপ্লে ও ব্যাটারি আলাদা হতে পারে, তাই কোডটি মিলিয়ে নিন।',
Oppo:'অপো ফোনের মডেল কোড সাধারণত CPH দিয়ে শুরু হয় এবং Settings › About phone এ পাওয়া যায়। অর্ডারের সময় এই কোডটি জানালে সঠিক পার্টস মেলানো সহজ হয়।',
OnePlus:'ওয়ানপ্লাস ফোনের মডেল কোড Settings › About device এ পাওয়া যায়। অনেক মডেলে ডিসপ্লের নিচে ফিঙ্গারপ্রিন্ট সেন্সর থাকে, তাই ডিসপ্লে বদলানোর পর সেন্সরটি আবার সেটআপ করতে হয়।',
Vivo:'ভিভো ফোনের মডেল কোড V দিয়ে শুরু হয় এবং Settings › About phone এ পাওয়া যায়। Y, V ও T সিরিজের কাছাকাছি নামের মডেলে পার্টস আলাদা হয়, তাই পুরো নাম ও কোড মিলিয়ে নিন।',
Infinix:'ইনফিনিক্স ফোনের মডেল কোড X দিয়ে শুরু হয় (যেমন X6831), যা Settings › About phone এ থাকে। Hot ও Note সিরিজের একই নামের NFC ও সাধারণ সংস্করণে ব্যাক কভার আলাদা হতে পারে।',
Tecno:'টেকনো ফোনের মডেল কোড Settings › About phone এ পাওয়া যায় (যেমন Spark সিরিজে K বা B দিয়ে শুরু কোড)। অর্ডারের সময় কোডটি জানালে ভুল পার্টসের ঝুঁকি কমে।',
Symphony:'সিম্ফনি ফোনের মডেল নাম ফোনের বক্স, ব্যাটারির নিচের স্টিকার বা Settings › About phone এ পাওয়া যায়। দেশি ব্র্যান্ড হওয়ায় অনেক মডেলের পার্টস অন্য ব্র্যান্ডের সাথে মিলতে পারে, তবে আমরা মডেল দেখে মিলিয়ে দিই।',
Walton:'ওয়ালটন ফোনের মডেল নাম Settings › About phone এ পাওয়া যায়। ওয়ালটনের অনেক মডেলের জন্য দেশেই সার্ভিস পার্টস পাওয়া যায়, তাই মডেলের পুরো নাম জানালে দ্রুত মেলানো যায়।'
};
const BTIP_DEF='ফোনের সঠিক মডেল জানতে Settings › About phone এ মডেল নাম ও নম্বর দেখুন, অথবা ফোনের বক্সের স্টিকার দেখুন। মডেল নিয়ে সন্দেহ থাকলে এই পেজের স্ক্রিনশট WhatsApp-এ পাঠান, আমরা মিলিয়ে দেব।';
const pct=(a,b)=>b>0?Math.round((1-a/b)*100):0;
function guideHTML(m,p){
  const g=PGUIDE[p.k];if(!g)return'';
  const os=offers(m,p),no=os.find(o=>o.c.k==='no'),nc=os.find(o=>o.c.k==='nc'),us=os.find(o=>o.c.k==='us');
  const all=PARTS.map(x=>[x,Math.min(...offers(m,x).map(o=>o.price))]).sort((a,b)=>b[1]-a[1]);
  const rank=all.findIndex(x=>x[0].k===p.k)+1;
  let price=`${esc(m.full)} এর ${bn(PARTS.length)}টি পার্টসের মধ্যে দামের দিক থেকে ${p.bn} ${bn(rank)} নম্বরে।`;
  if(no&&nc)price+=` অরিজিনালের (${tk(no.price)}) বদলে কম্প্যাটিবল (${tk(nc.price)}) নিলে প্রায় ${bn(pct(nc.price,no.price))}% কম খরচ হয়।`;
  if(no&&us)price+=` ইউজড অরিজিনাল ${tk(us.price)}, যা নতুন অরিজিনালের চেয়ে প্রায় ${bn(pct(us.price,no.price))}% কম।`;
  const tip=BTIP[m.brand]||BTIP_DEF;
  return `<h2>${esc(m.full)} ${p.bn}: যা জানা দরকার</h2><p>${g.a}</p><p>${price}</p>
<h3>অর্ডারের আগে মিলিয়ে নিন</h3><p>${g.c}</p><p>${tip}</p>
<h3>লাগানোর সময় সতর্কতা</h3><p>${g.f}</p>
<p>আরও জানতে পড়ুন: <a href="/guides/original-compatible-used/">অরিজিনাল, কম্প্যাটিবল আর ইউজড পার্টসের পার্থক্য</a> · <a href="/guides/check-parts-on-delivery/">পার্টস হাতে পেয়ে কীভাবে চেক করবেন</a></p>`;
}
function modelIntro(m){
  const b=BRANDS.find(x=>x.name===m.brand);
  const all=PARTS.map(x=>[x,Math.min(...offers(m,x).map(o=>o.price))]).sort((a,c)=>c[1]-a[1]);
  const hi=all[0],lo=all[all.length-1];
  const dp=offers(m,PBY.display),dno=dp.find(o=>o.c.k==='no'),dnc=dp.find(o=>o.c.k==='nc');
  const bt=Math.min(...offers(m,PBY.battery).map(o=>o.price));
  const sib=b?b.models.filter(x=>x.slug!==m.slug&&x.tier===m.tier).slice(0,4):[];
  let t=`<p>${esc(m.full)} ${esc(m.brand)} এর একটি ${TIER[m.tier]} শ্রেণির ফোন। এখানে এই মডেলের ${bn(PARTS.length)} ধরনের পার্টস পাওয়া যায়, যার মধ্যে সবচেয়ে কম দামের ${lo[0].bn} (${tk(lo[1])} থেকে) আর সবচেয়ে বেশি দামের ${hi[0].bn} (${tk(hi[1])} থেকে)।`;
  if(dno&&dnc)t+=` ডিসপ্লের অরিজিনাল ${tk(dno.price)} আর কম্প্যাটিবল ${tk(dnc.price)}, অর্থাৎ কম্প্যাটিবলে প্রায় ${bn(pct(dnc.price,dno.price))}% সাশ্রয়।`;
  t+=` ব্যাটারি পাওয়া যায় ${tk(bt)} থেকে।</p><p>${BTIP[m.brand]||BTIP_DEF}</p>`;
  if(sib.length)t+=`<p>${esc(m.brand)} এর একই শ্রেণির অন্য মডেল: ${sib.map(x=>`<a href="/${x.slug}/">${esc(x.full)}</a>`).join(', ')}।</p>`;
  return t;
}
function catIntro(p){
  const g=PGUIDE[p.k];if(!g)return'';
  return `<h2>${p.bn} সম্পর্কে</h2><p>${g.a}</p><h3>অর্ডারের আগে মিলিয়ে নিন</h3><p>${g.c}</p><h3>লাগানোর সময় সতর্কতা</h3><p>${g.f}</p>`;
}

/* ===================== VIEWS ===================== */
const app=$('#app');
function brandCard(b){return `<a class="bcard" href="#brand-${b.slug}">${brandMark(b,'display:grid;margin:0 auto 8px')}<b>${esc(b.name)}</b><small>${bn(b.models.length)}টি মডেল</small></a>`}
function catCard(p){return `<a class="ccard" href="#cat-${p.k}"><span class="ib">${icon(p.i)}</span><b>${p.bn}</b><small>${p.en}</small></a>`}
function modelCard(m,extra=''){return `<a class="mcard" href="${extra?'#item-'+m.slug+'--'+extra:'#model-'+m.slug}">${mimg(m)}<span><b>${esc(m.full)}</b><span class="tier t${m.tier}">${TIER[m.tier]}</span></span></a>`}
function usedFeed(){
  const gen=[];for(let i=0;i<8;i++){const m=MODELS[h('L'+i+'x')%MODELS.length],p=PARTS[h('P'+i+'y')%PARTS.length];const o=offers(m,p).find(x=>x.c.k==='us');gen.push({m,p,price:o.price,grade:o.grade,where:o.seller.a,who:o.seller.n,user:false})}
  const mine=listings.slice().reverse().map(l=>({m:BY[l.model],p:PBY[l.part],price:l.price,grade:l.grade,where:l.area,who:l.name,user:true})).filter(x=>x.m&&x.p);
  return mine.concat(gen).slice(0,12);
}
function lcard(x){return `<a class="lcard" href="#item-${x.m.slug}--${x.p.k}"><div class="top"><span class="ib">${icon(x.p.i)}</span><div><b>${x.p.bn}</b><div class="meta">${esc(x.m.full)}</div></div></div><div><span class="tag ${x.user?'user':'used'}">${x.user?'ব্যক্তিগত বিক্রেতা':'ইউজড'} · গ্রেড ${x.grade}</span></div><div class="pr">${tk(x.price)}</div><div class="meta">📍 ${esc(x.where)} · ${esc(x.who)}</div></a>`}

function viewHome(){
  const tags=['iPhone 13 display','A52 battery','Redmi Note 12 charging port','Realme C55 back cover','iPhone 11 camera','Symphony Z60 display'];
  app.innerHTML=`
  <div class="hero"><div class="wrap">
    <h1>যেকোনো মোবাইলের যেকোনো পার্টস: <em>নতুন</em> আর <em>ইউজড</em>, এক জায়গায়</h1>
    <p>ডিসপ্লে, ব্যাটারি, ক্যামেরা, চার্জিং পোর্ট থেকে মাদারবোর্ড পর্যন্ত। ঢাকা, চট্টগ্রামসহ সারা দেশের দোকান থেকে দাম মিলিয়ে কিনুন।</p>
    <form class="sbox" data-search><input name="q" placeholder="মডেল + পার্টস লিখুন, যেমন: Galaxy A52 display" autocomplete="off"><button>খুঁজুন</button></form>
    <div class="qtags">${tags.map(t=>`<button data-q="${t}">${t}</button>`).join('')}</div>
    <div class="stats"><div><b>${bn(BRANDS.length)}+</b>ব্র্যান্ড</div><div><b>${bn(MODELS.length)}+</b>মডেল</div><div><b>${bn(PARTS.length)}</b>পার্টস ক্যাটাগরি</div><div><b>৬৪</b>জেলায় ডেলিভারি</div></div>
  </div></div>
  <div class="trust"><div class="wrap">
    <div><i>✓</i><span><b>চেক করে নিন</b>ডেলিভারির সময় টেস্ট</span></div>
    <div><i>৳</i><span><b>ক্যাশ অন ডেলিভারি</b>বিকাশ / নগদ / রকেটও চলবে</span></div>
    <div><i>⟲</i><span><b>ওয়ারেন্টি</b>নতুনে ৬ মাস পর্যন্ত</span></div>
    <div><i>🛠</i><span><b>ফিটিং সার্ভিস</b>টেকনিশিয়ান দিয়ে লাগানো</span></div>
  </div></div>
  <section><div class="wrap">
    <div class="sh"><div><h2>ব্র্যান্ড বেছে নিন</h2><p>আপনার ফোনের ব্র্যান্ডে ক্লিক করে মডেল খুঁজুন</p></div><a href="#brands">সব দেখুন →</a></div>
    <div class="grid g-brand">${BRANDS.map(brandCard).join('')}</div>
  </div></section>
  <section style="padding-top:0"><div class="wrap">
    <div class="sh"><div><h2>পার্টস ক্যাটাগরি</h2><p>কোন পার্টস লাগবে?</p></div><a href="#cats">সব দেখুন →</a></div>
    <div class="grid g-cat">${PARTS.slice(0,12).map(catCard).join('')}</div>
  </div></section>
  <section style="padding-top:0"><div class="wrap">
    <div class="sh"><div><h2>সবচেয়ে বেশি খোঁজা মডেল</h2><p>বাংলাদেশে যে মডেলগুলোর পার্টস বেশি বিক্রি হয়</p></div><a href="#az">সব মডেল A–Z →</a></div>
    <div class="grid g-model">${POPULAR.map(s=>BY[s]).filter(Boolean).map(m=>modelCard(m)).join('')}</div>
  </div></section>
  <section style="padding-top:0"><div class="wrap">
    <div class="sh"><div><h2>সর্বশেষ ইউজড পার্টস</h2><p>টেস্ট করা অরিজিনাল পুল-আউট পার্টস, কম দামে</p></div><a href="#sell">আপনিও বিক্রি করুন →</a></div>
    <div class="grid g-list">${usedFeed().map(lcard).join('')}</div>
  </div></section>
  <section id="help" style="padding-top:0"><div class="wrap">
    <div class="sh"><div><h2>কোনটা কিনবেন? অরিজিনাল, কম্প্যাটিবল না ইউজড</h2><p>তিন ধরনের পার্টসের পার্থক্য</p></div></div>
    <div class="explain">
      <div><span class="tag new">নতুন · অরিজিনাল</span><h3>সেরা মান, পূর্ণ ওয়ারেন্টি</h3><p>কোম্পানির অরিজিনাল বা সার্ভিস-প্যাক পার্টস। দাম বেশি, কিন্তু ফোনের আসল পারফরম্যান্স ফিরে আসে।</p><ul><li>৬ মাস পর্যন্ত ওয়ারেন্টি</li><li>সিল প্যাকেট</li></ul></div>
      <div><span class="tag copy">নতুন · কম্প্যাটিবল (OEM)</span><h3>বাজেটে নতুন পার্টস</h3><p>থার্ড-পার্টি তৈরি AAA/OEM মানের পার্টস। দাম প্রায় অর্ধেক, তবে ডিসপ্লের রং বা ব্যাটারি ব্যাকআপে পার্থক্য থাকতে পারে।</p><ul><li>৭ দিন রিপ্লেসমেন্ট</li><li>দ্রুত স্টকে পাওয়া যায়</li></ul></div>
      <div><span class="tag used">ইউজড · অরিজিনাল</span><h3>অরিজিনাল, কম দামে</h3><p>অন্য ফোন থেকে খোলা (পুল-আউট) অরিজিনাল পার্টস। টেস্ট করে গ্রেড দেওয়া হয়: A = প্রায় নতুনের মতো, B = হালকা দাগ।</p><ul><li>৩ দিন চেকিং ওয়ারেন্টি</li><li>মাদারবোর্ডের জন্য সবচেয়ে জনপ্রিয়</li></ul></div>
    </div>
  </div></section>
  <section style="padding-top:0"><div class="wrap">
    <div class="cta"><div><h2>পুরনো ফোনের পার্টস বিক্রি করতে চান?</h2><p>ভাঙা বা নষ্ট ফোনের ভালো পার্টস বিক্রি করুন, অথবা আপনার দোকানকে বিক্রেতা হিসেবে যুক্ত করুন।</p></div><a class="btn red" href="#sell">বিজ্ঞাপন দিন, ফ্রি →</a></div>
  </div></section>`;
}

function viewBrands(){
  app.innerHTML=`<div class="phead"><div class="wrap"><div class="crumb"><a href="#">হোম</a> › সব ব্র্যান্ড</div><h1>সব ব্র্যান্ড</h1><p>${bn(BRANDS.length)}টি ব্র্যান্ডের ${bn(MODELS.length)}টি মডেল</p></div></div>
  <section><div class="wrap"><div class="grid g-brand">${BRANDS.map(brandCard).join('')}</div></div></section>`;
}
function viewCats(){
  app.innerHTML=`<div class="phead"><div class="wrap"><div class="crumb"><a href="#">হোম</a> › ক্যাটাগরি</div><h1>পার্টস ক্যাটাগরি</h1><p>পার্টস বেছে নিন, তারপর মডেল</p></div></div>
  <section><div class="wrap"><div class="grid g-cat">${PARTS.map(catCard).join('')}</div></div></section>`;
}
function viewBrand(s){
  const b=BRANDS.find(x=>x.slug===s);if(!b)return viewHome();
  app.innerHTML=`<div class="phead"><div class="wrap"><div class="crumb"><a href="#">হোম</a> › <a href="#brands">ব্র্যান্ড</a> › ${esc(b.name)}</div>
  <div class="mhead">${brandMark(b,'width:64px;height:64px;font-size:20px;margin:0;display:grid')}<div><h1>${esc(b.name)} মোবাইল পার্টস</h1><p>${bn(b.models.length)}টি মডেল · নতুন ও ইউজড পার্টস</p></div></div></div></div>
  <div class="wrap"><div class="toolbar"><input class="fin" id="mf" placeholder="${esc(b.name)} মডেল খুঁজুন…" style="flex:1;max-width:360px">
  <div class="chips" id="tf"><button class="chip on" data-t="0">সব</button>${[5,4,3,2,1].filter(t=>b.models.some(m=>m.tier===t)).map(t=>`<button class="chip" data-t="${t}">${TIER[t]}</button>`).join('')}</div></div>
  <div class="grid g-model" id="mg" style="margin:14px 0 30px"></div></div>`;
  let t=0;const draw=()=>{const q=$('#mf').value.toLowerCase().trim();const list=b.models.filter(m=>(!t||m.tier===t)&&m.full.toLowerCase().includes(q));$('#mg').innerHTML=list.length?list.map(m=>modelCard(m)).join(''):`<div class="empty">কোনো মডেল পাওয়া যায়নি</div>`};
  $('#mf').oninput=draw;$('#tf').onclick=e=>{const c=e.target.closest('.chip');if(!c)return;t=+c.dataset.t;$('#tf').querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===c));draw()};draw();
}
function offerRow(o,m,p){
  const st=o.stock===0?'<span class="stock no">স্টক আউট</span>':o.stock<4?`<span class="stock low">মাত্র ${bn(o.stock)}টি বাকি</span>`:'<span class="stock ok">স্টকে আছে</span>';
  return `<div class="orow"><div class="l"><span><span class="tag ${o.c.cls}">${o.c.bn}${o.grade?' · গ্রেড '+o.grade:''}</span></span><span class="meta">🛡 ${o.c.w}</span><span class="meta">🏪 ${o.seller.n}, ${o.seller.a}</span></div>
  <div class="r"><span class="pr"><s>${tk(o.mrp)}</s>${tk(o.price)}</span>${st}${o.stock===0?`<button class="btn ghost sm" data-req="${m.slug}|${p.k}">রিকোয়েস্ট</button>`:`<button class="btn sm" data-add="${o.id}">কার্টে যোগ</button>`}</div></div>`;
}
function userRow(l){
  return `<div class="orow"><div class="l"><span><span class="tag user">ব্যক্তিগত বিক্রেতা · গ্রেড ${esc(l.grade)}</span></span><span class="meta">👤 ${esc(l.name)} · 📍 ${esc(l.area)}</span>${l.note?`<span class="meta">“${esc(l.note)}”</span>`:''}</div>
  <div class="r"><span class="pr">${tk(l.price)}</span><span class="meta">☎ ${esc(l.phone)}</span><button class="btn sm" data-addu="${l.id}">কার্টে যোগ</button></div></div>`;
}
function viewModel(s){
  const m=BY[s];if(!m)return viewHome();
  const b=BRANDS.find(x=>x.name===m.brand);
  let cond='all',pk=partFocus;partFocus=null;
  app.innerHTML=`<div class="phead"><div class="wrap"><div class="crumb"><a href="#">হোম</a> › <a href="#brand-${b.slug}">${esc(b.name)}</a> › ${esc(m.name)}</div>
  <div class="mhead">${mimg(m)}<div><h1>${esc(m.full)} পার্টস</h1><p><span class="tier t${m.tier}">${TIER[m.tier]}</span> · ${bn(PARTS.length)}টি ক্যাটাগরি · নতুন, কম্প্যাটিবল ও ইউজড</p></div></div></div></div>
  <div class="wrap">
    <div class="toolbar"><div class="chips" id="cf"><button class="chip on" data-c="all">সব কন্ডিশন</button>${COND.map(c=>`<button class="chip" data-c="${c.k}">${c.bn}</button>`).join('')}</div>
    <select class="fin" id="sort"><option value="d">ডিফল্ট ক্রম</option><option value="l">কম দাম আগে</option><option value="h">বেশি দাম আগে</option></select></div>
    <div class="partnav" id="pf"><button class="chip ${pk?'':'on'}" data-p="">সব পার্টস</button>${PARTS.map(p=>`<button class="chip ${pk===p.k?'on':''}" data-p="${p.k}">${p.bn}</button>`).join('')}</div>
    <div class="pgrid" id="pg"></div>
    <div class="panel pguide" style="margin:26px 0 0"><h2>${esc(m.full)} পার্টস সম্পর্কে</h2>${modelIntro(m)}</div>
    <div class="panel" style="margin:26px 0 10px"><h3 style="margin:0 0 4px">যে পার্টস খুঁজছেন তা নেই?</h3><p style="margin:0 0 4px;color:var(--mut)">সরাসরি কল বা WhatsApp করুন, অথবা নিচের ফর্মে রিকোয়েস্ট দিন।</p>
    <div class="contactbox" style="margin-bottom:16px"><a class="btn wa" target="_blank" rel="noopener" href="${waLink('আসসালামু আলাইকুম, '+m.full+' এর পার্টস লাগবে। পার্টস: ')}">💬 WhatsApp: 01974585757</a><a class="btn ghost" href="tel:+8801974585757">☎ কল: 01974585757</a></div>${reqForm(m.slug,pk||'display')}</div>
  </div>`;
  const draw=()=>{
    const sort=$('#sort').value;
    let ps=PARTS.filter(p=>!pk||p.k===pk);
    if(sort!=='d'){const mn=p=>Math.min(...offers(m,p).map(o=>o.price));ps=ps.slice().sort((a,b)=>sort==='l'?mn(a)-mn(b):mn(b)-mn(a))}
    const html=ps.map(p=>{let os=offers(m,p);if(cond!=='all')os=os.filter(o=>o.c.k===cond);
      const ul=(cond==='all'||cond==='us')?listings.filter(l=>l.model===m.slug&&l.part===p.k):[];
      if(!os.length&&!ul.length)return'';
      const from=Math.min(...os.map(o=>o.price),...ul.map(l=>+l.price));
      return `<div class="pcard"><div class="hd"><span class="ib">${icon(p.i)}</span><div style="flex:1"><a href="#item-${m.slug}--${p.k}"><b>${p.bn}</b></a><small>${p.en} · <a class="more" href="#item-${m.slug}--${p.k}">বিস্তারিত দেখুন →</a></small></div><small style="text-align:right">শুরু<br><b style="font-family:Inter;color:var(--g)">${tk(from)}</b></small></div>${ul.map(userRow).join('')}${os.map(o=>offerRow(o,m,p)).join('')}</div>`}).join('');
    $('#pg').innerHTML=html||`<div class="empty">এই ফিল্টারে কিছু পাওয়া যায়নি</div>`;
  };
  $('#cf').onclick=e=>{const c=e.target.closest('.chip');if(!c)return;cond=c.dataset.c;$('#cf').querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===c));draw()};
  $('#pf').onclick=e=>{const c=e.target.closest('.chip');if(!c)return;pk=c.dataset.p||null;$('#pf').querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===c));draw()};
  $('#sort').onchange=draw;draw();
}
function viewItem(ms,pk){
  const m=BY[ms],p=PBY[pk];if(!m||!p)return viewHome();
  const b=BRANDS.find(x=>x.name===m.brand);
  const os=offers(m,p);
  let sel=os.find(o=>o.c.k==='no'&&o.stock>0)||os.find(o=>o.stock>0)||os[0],qty=1;fitPref=false;
  const ul=listings.filter(l=>l.model===m.slug&&l.part===p.k);
  const minP=Math.min(...os.map(o=>o.price));
  const title=`${m.full} ${p.bn}`;
  const cRow=(lab,f)=>`<tr><td>${lab}</td>${os.map(o=>`<td class="${o.c.k==='no'?'hl':''}">${f(o)}</td>`).join('')}</tr>`;
  const related=PARTS.filter(x=>x.k!==p.k).slice(0,8);
  const siblings=b.models.filter(x=>x.slug!==m.slug).sort((a,c)=>Math.abs(a.tier-m.tier)-Math.abs(c.tier-m.tier)).slice(0,8);
  app.innerHTML=`
  <div class="ihero"><div class="wrap">
   <div class="crumb"><a href="#">হোম</a> › <a href="#brand-${b.slug}">${esc(b.name)}</a> › <a href="#model-${m.slug}">${esc(m.name)}</a> › ${p.bn}</div>
   <div class="igrid">
    <div class="ivis" id="ivis">${phoneSVG(p)}<span style="position:absolute;right:18px;bottom:62px;background:#fff;border-radius:14px;padding:8px;box-shadow:0 6px 18px rgba(0,0,0,.1)">${mimg(m)}</span><span class="badge" id="vbadge"></span><span class="badge r">✓ ১০০% ফিটিং গ্যারান্টি</span>
      <div class="chipsb"><span>📦 সারাদেশে ডেলিভারি</span><span>💵 চেক করে পেমেন্ট</span><span>🛠 ফিটিং সার্ভিস</span></div></div>
    <div>
     <span class="tag new">${esc(b.name)} · ${TIER[m.tier]}</span>
     <h1 class="ititle">${esc(m.full)}<br><span style="color:var(--g)">${p.bn}</span></h1>
     <p class="isub">${p.en} · শুধু ${esc(m.full)} এর জন্য তৈরি। টেস্ট করে প্যাক করা হয়, হাতে পেয়ে চেক করে টাকা দিন।</p>
     <div class="pricebox" id="buy">
      <div class="bigpr"><b id="ipr"></b><s id="imrp"></s><span class="save" id="isave"></span></div>
      <div class="copts" id="copts">${os.map(o=>`<button class="copt ${o.stock===0?'out':''}" data-ck="${o.c.k}"><span class="dot"></span><span><b>${o.c.bn}${o.grade?' · গ্রেড '+o.grade:''}</b><small>🛡 ${o.c.w}${o.stock===0?' · স্টক আউট':''}</small></span><span class="p">${tk(o.price)}<small style="color:var(--r)"><s style="color:var(--mut);font-weight:400">${tk(o.mrp)}</s></small></span></button>`).join('')}</div>
      <p class="urg" id="iurg"></p>
      <div class="irow"><div class="stepper"><button id="qm">−</button><b id="qv">১</b><button id="qp">+</button></div>
       <label class="fitt"><input type="checkbox" id="fit"><span><b>টেকনিশিয়ান দিয়ে লাগিয়ে দিন</b><br><small style="color:var(--mut)">ঢাকায় আমাদের সার্ভিস পয়েন্টে, +${tk(SET.fit)}</small></span></label></div>
      <button class="btn red cta-main" id="ibuy">এখনই অর্ডার করুন →</button>
      <div class="cta2"><button class="btn ghost" id="icart">🛒 কার্টে যোগ করুন</button><a class="btn wa" id="iwa" target="_blank" rel="noopener">💬 WhatsApp-এ অর্ডার</a></div>
      <p style="text-align:center;margin:10px 0 0;font-size:14px">অথবা সরাসরি কল করুন: <a href="tel:+8801974585757" style="color:var(--g);font-weight:700">01974585757</a></p>
      <div class="minitrust"><span>✓ ক্যাশ অন ডেলিভারি</span><span>✓ বিকাশ / নগদ / রকেট</span><span>✓ ঢাকায় ২৪–৪৮ ঘণ্টা</span><span>✓ ঢাকার বাইরে ২–৪ দিন</span></div>
     </div>
     <p style="font-size:13.5px;color:var(--mut);margin:12px 4px 0" id="iseller"></p>
    </div>
   </div>
  </div></div>

  <section class="isec"><div class="wrap">
   <h2>কেন PartsBazar থেকে কিনবেন?</h2><p class="lead">দোকানে দোকানে ঘোরার দরকার নেই। সঠিক পার্টস, সঠিক দামে, আপনার দরজায়।</p>
   <div class="benefits"><div><i>🔍</i><b>টেস্ট করে পাঠানো</b><small>প্যাক করার আগে প্রতিটি পার্টস চেক করা হয়</small></div><div><i>💵</i><b>আগে দেখুন, পরে টাকা</b><small>ডেলিভারিম্যানের সামনে চেক করে পেমেন্ট</small></div><div><i>🛡</i><b>ওয়ারেন্টি</b><small>অরিজিনালে ৬ মাস, কম্প্যাটিবলে ৭ দিন রিপ্লেসমেন্ট</small></div><div><i>🚚</i><b>৬৪ জেলায় ডেলিভারি</b><small>ঢাকায় ${tk(SET.din)}, ঢাকার বাইরে ${tk(SET.dout)}</small></div></div>
  </div></section>

  <section class="isec" style="padding-top:0"><div class="wrap"><div class="symp">
   <div><h2>আপনার ${esc(m.name)} এ কি এই সমস্যাগুলো হচ্ছে?</h2><p style="opacity:.75;margin:0 0 16px">তাহলে সম্ভবত ${p.bn} বদলানোর সময় হয়েছে।</p><ul>${symFor(p).map(s=>`<li>${s}</li>`).join('')}</ul></div>
   <div class="fix"><h3>সমাধান: নতুন ${p.bn}</h3><p style="margin:0 0 14px;opacity:.9">মাত্র <b style="font-family:Inter;font-size:22px">${tk(minP)}</b> থেকে শুরু। চাইলে আমাদের টেকনিশিয়ান লাগিয়ে দেবে, ফোন আবার নতুনের মতো চলবে।</p><a class="btn red" href="#buy" style="width:100%">এখনই অর্ডার করুন</a></div>
  </div></div></section>

  <section class="isec" style="padding-top:0"><div class="wrap">
   <h2>কোনটা আপনার জন্য ঠিক?</h2><p class="lead">তিন ধরনের ${p.bn}। বাজেট আর প্রয়োজন অনুযায়ী বেছে নিন।</p>
   <div class="tblwrap"><table class="ctable"><thead><tr><th></th>${os.map(o=>`<th class="${o.c.k==='no'?'hl':''}">${o.c.bn}${o.c.k==='no'?'<span class="pick">সবচেয়ে জনপ্রিয়</span>':''}</th>`).join('')}</tr></thead><tbody>
    ${cRow('দাম',o=>`<b style="font-family:Inter;font-size:17px">${tk(o.price)}</b>`)}
    ${cRow('মান',o=>o.c.k==='no'?'⭐⭐⭐⭐⭐ কোম্পানির আসল':o.c.k==='nc'?'⭐⭐⭐ ভালো (AAA)':'⭐⭐⭐⭐ আসল, ব্যবহৃত')}
    ${cRow('ওয়ারেন্টি',o=>o.c.w)}
    ${cRow('কার জন্য',o=>o.c.k==='no'?'যারা সেরাটা চান':o.c.k==='nc'?'কম বাজেটে দ্রুত সমাধান':'কম দামে অরিজিনাল চান')}
    ${cRow('',o=>o.stock?`<button class="btn sm ${o.c.k==='no'?'red':''}" data-pick="${o.c.k}">এটা নেব</button>`:'<span class="stock no">স্টক আউট</span>')}
   </tbody></table></div>
  </div></section>

  <section class="isec" style="padding-top:0"><div class="wrap"><div class="panel pguide">${guideHTML(m,p)}</div></div></section>

  <section class="isec" style="padding-top:0"><div class="wrap">
   <h2>পার্টসের বিস্তারিত</h2><p class="lead">অর্ডারের আগে মিলিয়ে নিন</p>
   <div class="specs"><table><tr><td>পার্টস</td><td><b>${p.bn}</b> (${p.en})</td></tr><tr><td>যে মডেলে লাগবে</td><td><b>${esc(m.full)}</b></td></tr><tr><td>ব্র্যান্ড</td><td>${esc(b.name)}</td></tr><tr><td>কন্ডিশন</td><td id="sp-c"></td></tr><tr><td>ওয়ারেন্টি</td><td id="sp-w"></td></tr></table>
   <table><tr><td>প্রোডাক্ট কোড</td><td style="font-family:Inter">PB-${(h(m.slug+p.k)%90000+10000)}</td></tr><tr><td>বিক্রেতা</td><td id="sp-s"></td></tr><tr><td>ডেলিভারি</td><td>ঢাকা ২৪–৪৮ ঘণ্টা · বাইরে ২–৪ দিন</td></tr><tr><td>রিটার্ন</td><td>ভুল বা ত্রুটিপূর্ণ হলে ফ্রি রিপ্লেসমেন্ট</td></tr><tr><td>ফিটিং</td><td>নিজে লাগালে স্ক্রিনগার্ড ও আঠা সাথে পাবেন</td></tr></table></div>
   ${ul.length?`<div class="panel" style="margin-top:16px"><h3 style="margin:0 0 6px">ব্যক্তিগত বিক্রেতাদের অফার</h3>${ul.map(userRow).join('')}</div>`:''}
  </div></section>

  <section class="isec" style="padding-top:0"><div class="wrap">
   <h2>অর্ডার করা খুব সহজ</h2><p class="lead">মাত্র ৩ ধাপে পার্টস আপনার হাতে</p>
   <div class="steps"><div><em>১</em><b>কন্ডিশন বেছে নিন</b><p>অরিজিনাল, কম্প্যাটিবল নাকি ইউজড, বাজেট অনুযায়ী সিলেক্ট করুন।</p></div><div><em>২</em><b>অর্ডার করুন</b><p>ওয়েবসাইটে, WhatsApp-এ অথবা 01974585757 নম্বরে কল করে।</p></div><div><em>৩</em><b>চেক করে টাকা দিন</b><p>পার্টস হাতে পেয়ে দেখে নিন, তারপর পেমেন্ট করুন।</p></div></div>
  </div></section>

  <section class="isec" style="padding-top:0"><div class="wrap">
   <h2>সাধারণ প্রশ্ন</h2><p class="lead">আরও কিছু জানার থাকলে WhatsApp করুন</p>
   <div class="faq">
    <details open><summary>এই ${p.bn} কি আমার ${esc(m.full)} এ ঠিকমতো লাগবে?</summary><p>হ্যাঁ। এটি শুধু ${esc(m.full)} এর জন্য। মডেল নিয়ে সন্দেহ থাকলে ফোনের সেটিংস › About phone এর স্ক্রিনশট WhatsApp-এ পাঠান, আমরা মিলিয়ে দেব।</p></details>
    <details><summary>অরিজিনাল আর কম্প্যাটিবলের মধ্যে পার্থক্য কী?</summary><p>অরিজিনাল কোম্পানির তৈরি, মান ও স্থায়িত্ব সেরা। কম্প্যাটিবল (OEM/AAA) পার্টস ফোন কোম্পানির নয়, অন্য কারখানায় একই মাপে তৈরি, দাম প্রায় অর্ধেক, তবে রং, উজ্জ্বলতা বা ব্যাকআপে কিছুটা পার্থক্য থাকতে পারে।</p></details>
    <details><summary>ইউজড পার্টস কি নিরাপদ?</summary><p>ইউজড পার্টস অন্য ফোন থেকে খোলা অরিজিনাল পার্টস। প্রতিটি টেস্ট করে গ্রেড দেওয়া হয়: A মানে প্রায় নতুনের মতো, B মানে হালকা দাগ আছে কিন্তু পুরোপুরি কাজ করে। সাথে ৩ দিনের চেকিং ওয়ারেন্টি।</p></details>
    <details><summary>নিজে লাগাতে পারব?</summary><p>অভিজ্ঞতা থাকলে পারবেন, তবে ভুল লাগালে ফোনের অন্য ক্ষতি হতে পারে। ঢাকায় আমাদের টেকনিশিয়ান ${tk(SET.fit)} এ লাগিয়ে দেয়। নিজে লাগিয়ে ক্ষতি করলে ওয়ারেন্টি থাকবে না।</p></details>
    <details><summary>পেমেন্ট কীভাবে করব?</summary><p>ক্যাশ অন ডেলিভারি (হাতে পেয়ে টাকা), অথবা বিকাশ, নগদ ও রকেটে। ${tk(SET.free)} এর বেশি অর্ডারে ডেলিভারি ফ্রি।</p></details>
    <details><summary>সমস্যা হলে রিটার্ন করা যাবে?</summary><p>ভুল বা ত্রুটিপূর্ণ পার্টস হলে ওয়ারেন্টির মধ্যে ফ্রি রিপ্লেসমেন্ট। ফিজিক্যাল ড্যামেজ বা ভাঙা হলে ওয়ারেন্টি প্রযোজ্য নয়।</p></details>
   </div>
  </div></section>

  <section class="isec" style="padding-top:0"><div class="wrap">
   <div class="sh"><div><h2 style="text-align:left">${esc(m.name)} এর অন্যান্য পার্টস</h2></div><a href="#model-${m.slug}">সব পার্টস →</a></div>
   <div class="grid g-cat">${related.map(x=>`<a class="ccard" href="${itemHref(m,x)}"><span class="ib">${icon(x.i)}</span><b>${x.bn}</b><small>শুরু ${tk(Math.min(...offers(m,x).map(o=>o.price)))}</small></a>`).join('')}</div>
   <div class="sh" style="margin-top:28px"><div><h2 style="text-align:left">অন্য ${esc(b.name)} মডেলের ${p.bn}</h2></div></div>
   <div class="grid g-model">${siblings.map(x=>`<a class="mcard" href="${itemHref(x,p)}">${mimg(x)}<span><b>${esc(x.full)}</b><small>শুরু <b style="display:inline;color:var(--g);font-family:Inter">${tk(Math.min(...offers(x,p).map(o=>o.price)))}</b></small></span></a>`).join('')}</div>
  </div></section>

  <section class="isec" style="padding-top:0"><div class="wrap"><div class="fcta">
   <h2>এখনো সিদ্ধান্ত নিতে পারছেন না?</h2><p style="margin:0;opacity:.85">আমাদের টেকনিশিয়ানের সাথে ফ্রি পরামর্শ নিন। কোন পার্টস লাগবে আমরা বলে দেব।</p>
   <span class="num">01974585757</span>
   <div class="contactbox" style="justify-content:center"><a class="btn red" href="#buy">অর্ডার করুন</a><a class="btn wa" target="_blank" rel="noopener" href="${waLink('আসসালামু আলাইকুম, '+title+' নিয়ে জানতে চাই।')}">💬 WhatsApp</a><a class="btn" style="background:#fff;color:var(--g)" href="tel:+8801974585757">☎ কল করুন</a></div>
   <p style="margin:14px 0 0;opacity:.8;font-size:14px">ইমেইল: ${MAIL}</p>
  </div></div></section>

  <div class="sbar" id="sbar"><div class="t"><b id="sbp"></b><small>${esc(title)}</small></div><a class="btn wa sm" id="sbwa" target="_blank" rel="noopener">💬</a><button class="btn red" id="sbbuy">অর্ডার করুন</button></div>`;
  document.body.classList.add('has-bar');

  const upd=()=>{
    const fit=$('#fit').checked;fitPref=fit;
    const total=sel.price*qty+(fit?SET.fit:0);
    $('#ipr').textContent=tk(total);$('#imrp').textContent=tk(sel.mrp*qty+(fit?SET.fit:0));
    $('#isave').textContent=bn(Math.round((1-sel.price/sel.mrp)*100))+'% ছাড়';
    $('#vbadge').textContent='-'+bn(Math.round((1-sel.price/sel.mrp)*100))+'%';
    $('#qv').textContent=bn(qty);$('#sbp').textContent=tk(total);
    document.querySelectorAll('#copts .copt').forEach(x=>x.classList.toggle('on',x.dataset.ck===sel.c.k));
    $('#iurg').className='urg'+(sel.stock>3?' ok2':'');
    $('#iurg').innerHTML=sel.stock===0?'⛔ এই কন্ডিশন এখন স্টকে নেই। অন্যটি বেছে নিন বা WhatsApp-এ জিজ্ঞেস করুন':sel.stock<4?`🔥 তাড়াতাড়ি করুন! মাত্র ${bn(sel.stock)}টি বাকি আছে`:'✓ স্টকে আছে, আজ অর্ডার করলে দ্রুত ডেলিভারি';
    const dis=sel.stock===0;['#ibuy','#icart','#sbbuy'].forEach(s=>$(s).disabled=dis);
    $('#iseller').textContent=`🏪 বিক্রেতা: ${sel.seller.n}, ${sel.seller.a}`;
    $('#sp-c').textContent=sel.c.bn+(sel.grade?' · গ্রেড '+sel.grade:'');$('#sp-w').textContent=sel.c.w;$('#sp-s').textContent=sel.seller.n+', '+sel.seller.a;
    const wt=waLink(`আসসালামু আলাইকুম, আমি অর্ডার করতে চাই:\n${title}\nকন্ডিশন: ${sel.c.bn}${sel.grade?' (গ্রেড '+sel.grade+')':''}\nপরিমাণ: ${qty}\nফিটিং সার্ভিস: ${fit?'হ্যাঁ':'না'}\nমোট: ${tk(total)}\nপ্রোডাক্ট কোড: PB-${h(m.slug+p.k)%90000+10000}`);
    $('#iwa').href=wt;$('#sbwa').href=wt;
  };
  const item=()=>({id:sel.id,title:p.bn,part:p.k,model:m.full,cond:sel.c.bn+(sel.grade?' · গ্রেড '+sel.grade:''),cls:sel.c.cls,price:sel.price});
  const addN=()=>{for(let i=0;i<qty;i++)addCart(item())};
  const pick=k=>{const o=os.find(x=>x.c.k===k);if(o){sel=o;upd()}};
  $('#copts').onclick=e=>{const c=e.target.closest('.copt');if(c)pick(c.dataset.ck)};
  document.querySelectorAll('[data-pick]').forEach(bt=>bt.onclick=()=>{pick(bt.dataset.pick);$('#buy').scrollIntoView({behavior:'smooth',block:'center'})});
  $('#qm').onclick=()=>{if(qty>1){qty--;upd()}};$('#qp').onclick=()=>{if(qty<Math.max(1,sel.stock)){qty++;upd()}else toast('স্টকে এর বেশি নেই')};
  $('#fit').onchange=upd;
  $('#icart').onclick=()=>{addN()};
  const buyNow=()=>{const f=fitPref;addN();fitPref=f;checkout()};
  $('#ibuy').onclick=buyNow;$('#sbbuy').onclick=buyNow;
  try{new IntersectionObserver(([en])=>$('#sbar')&&$('#sbar').classList.toggle('on',!en.isIntersecting)).observe($('#buy'))}catch(e){$('#sbar').classList.add('on')}
  upd();
}
function viewAZ(){
  const L=['সব',...'ABCDEFGHIJKLMNOPQRSTUVWXYZ','0-9'];
  app.innerHTML=`<div class="phead"><div class="wrap"><div class="crumb"><a href="#">হোম</a> › সব মডেল A–Z</div><h1>সব মোবাইল মডেল A–Z</h1><p>${bn(BRANDS.length)}টি ব্র্যান্ডের ${bn(MODELS.length)}টি মডেল। অক্ষর, অঞ্চল বা ব্র্যান্ড দিয়ে খুঁজুন।</p></div></div>
  <div class="wrap"><div class="toolbar"><input class="fin" id="azq" placeholder="মডেলের নাম লিখুন… (যেমন: J7, Y91, Note 8)" style="flex:1;min-width:220px;max-width:420px">
   <select class="fin" id="azr"><option value="">সব অঞ্চল</option>${Object.entries(REG).map(([k,v])=>`<option value="${k}">${v} ব্র্যান্ড</option>`).join('')}</select>
   <select class="fin" id="azb"><option value="">সব ব্র্যান্ড</option>${BRANDS.map(b=>`<option>${esc(b.name)}</option>`).join('')}</select></div>
   <div class="chips azl" id="azl">${L.map((x,i)=>`<button class="chip ${i?'':'on'}" data-l="${x}">${x}</button>`).join('')}</div>
   <p id="azc" style="color:var(--mut);font-size:14px;margin:12px 0 4px"></p>
   <div id="azout"></div>
   <div class="panel" style="margin:26px 0 10px"><h3 style="margin:0 0 4px">আপনার মডেল তালিকায় নেই?</h3><p style="margin:0 0 4px;color:var(--mut)">কোনো মডেল বাদ পড়বে না। মডেলের নাম লিখে রিকোয়েস্ট দিন বা WhatsApp করুন, আমরা পার্টস খুঁজে দেব।</p>
   <div class="contactbox" style="margin-bottom:14px"><a class="btn wa" target="_blank" rel="noopener" href="${waLink('আসসালামু আলাইকুম, আমার মোবাইলের মডেল তালিকায় নেই। মডেল: ')}">💬 WhatsApp: 01974585757</a><a class="btn ghost" href="tel:+8801974585757">☎ 01974585757</a></div>${reqForm('','display')}</div></div>`;
  let l='সব';
  const keyOf=m=>m.name.replace(/^(iPhone|Galaxy|Pixel|Xperia)\s*/,'').trim();
  const draw=()=>{const q=$('#azq').value.toLowerCase().trim(),r=$('#azr').value,b=$('#azb').value;
    const list=MODELS.filter(m=>(!r||regionOf(m.brand)===r)&&(!b||m.brand===b)&&(!q||m.full.toLowerCase().includes(q))&&(l==='সব'||(l==='0-9'?/^[0-9]/.test(keyOf(m)):keyOf(m).toUpperCase().startsWith(l)))).sort((a,c)=>a.full.localeCompare(c.full,'en',{numeric:true}));
    $('#azc').textContent=bn(list.length)+'টি মডেল';
    const groups={};list.forEach(m=>(groups[m.brand]=groups[m.brand]||[]).push(m));
    $('#azout').innerHTML=Object.keys(groups).sort().map(g=>`<div class="azg"><h3>${esc(g)} <small>${REG[regionOf(g)]}</small></h3><div class="azlist">${groups[g].map(m=>`<a href="#model-${m.slug}">${esc(m.full)}</a>`).join('')}</div></div>`).join('')||'<div class="empty">কোনো মডেল পাওয়া যায়নি। নিচে রিকোয়েস্ট দিন।</div>';
    fixLinks($('#azout'));};
  $('#azq').oninput=draw;$('#azr').onchange=draw;$('#azb').onchange=draw;
  $('#azl').onclick=e=>{const c=e.target.closest('.chip');if(!c)return;l=c.dataset.l;$('#azl').querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===c));draw()};draw();
}
/* ===================== ACCOUNT VIEWS ===================== */
function authShell(title,sub,inner){return `<section><div class="wrap" style="max-width:480px"><div class="panel" style="padding:26px"><div style="text-align:center;margin-bottom:16px">${LOGO_MARK}<h1 style="margin:10px 0 4px;font-size:26px">${title}</h1><p style="margin:0;color:var(--mut)">${sub}</p></div>${inner}</div></div></section>`}
function viewLogin(){
  if(ME)return go(ME.role==='admin'?'admin':'account');
  app.innerHTML=authShell('লগইন করুন','অর্ডার ট্র্যাক করুন, দ্রুত চেকআউট করুন',`<form class="form" id="lf" style="grid-template-columns:1fr">
    <label>মোবাইল নম্বর বা ইমেইল<input name="id" required autocomplete="username" placeholder="01XXXXXXXXX / email"></label>
    <label>পাসওয়ার্ড<input name="password" type="password" required autocomplete="current-password"></label>${tsSlot()}
    <div class="err"></div><button class="btn red" style="width:100%">লগইন</button>
    <p style="text-align:center;margin:4px 0 0">অ্যাকাউন্ট নেই? <a href="#register" style="color:var(--g);font-weight:700">রেজিস্ট্রেশন করুন</a></p>
    <p style="text-align:center;margin:0;font-size:13px;color:var(--mut)">পাসওয়ার্ড ভুলে গেছেন? WhatsApp করুন: <a href="${waLink('পাসওয়ার্ড রিসেট করতে চাই। আমার নম্বর: ')}" target="_blank" rel="noopener" style="color:var(--g)">01974585757</a></p>
    ${ST?'':'<div class="ok" style="font-size:13.5px">প্রিভিউ ডেমো: <b>info@partsbazar.store</b> ইমেইল দিয়ে রেজিস্টার করলে সেই অ্যাকাউন্ট অ্যাডমিন হবে। <button type="button" class="btn sm" id="demoAdmin" style="margin-top:6px">এক ক্লিকে ডেমো অ্যাডমিন</button></div>'}
  </form>`);
  const f=$('#lf');tsRender(f);
  f.onsubmit=async e=>{e.preventDefault();const er=f.querySelector('.err');er.textContent='';
    try{let id=en(FE(f,'id').value.trim());if(/^[০-৯0-9+\s-]+$/.test(id))id=id.replace(/\D/g,'').replace(/^880/,'0');
      const r=await api('POST','/api/auth/login',{id,password:FE(f,'password').value,ts:tsToken(f)});ME=r.user;afterAuth()}catch(x){er.textContent=x.message}};
  const da=$('#demoAdmin');if(da)da.onclick=async()=>{try{const r=await api('POST','/api/auth/login',{id:'info@partsbazar.store',password:'admin123'});ME=r.user}catch(x){const r=await api('POST','/api/auth/register',{name:'Admin',phone:'01974585757',email:'info@partsbazar.store',password:'admin123'});ME=r.user}afterAuth()};
}
function viewRegister(){
  if(ME)return go('account');
  app.innerHTML=authShell('নতুন অ্যাকাউন্ট','১ মিনিটেই রেজিস্ট্রেশন, সম্পূর্ণ ফ্রি',`<form class="form" id="rf" style="grid-template-columns:1fr">
    <label>আপনার নাম<input name="name" required autocomplete="name"></label>
    <label>মোবাইল নম্বর<input name="phone" required placeholder="01XXXXXXXXX" inputmode="tel" autocomplete="tel"></label>
    <label>ইমেইল (ঐচ্ছিক)<input name="email" type="email" autocomplete="email"></label>
    <label>পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)<input name="password" type="password" required minlength="6" autocomplete="new-password"></label>${tsSlot()}
    <div class="err"></div><button class="btn red" style="width:100%">রেজিস্ট্রেশন করুন</button>
    <p style="text-align:center;margin:4px 0 0">আগে থেকেই অ্যাকাউন্ট আছে? <a href="#login" style="color:var(--g);font-weight:700">লগইন</a></p></form>`);
  const f=$('#rf');tsRender(f);
  f.onsubmit=async e=>{e.preventDefault();const er=f.querySelector('.err');const ph=en(FE(f,'phone').value).replace(/\D/g,'').replace(/^880/,'0');
    if(!/^01[3-9]\d{8}$/.test(ph))return er.textContent='সঠিক মোবাইল নম্বর দিন (01XXXXXXXXX)';
    try{const r=await api('POST','/api/auth/register',{name:FE(f,'name').value.trim(),phone:ph,email:FE(f,'email').value.trim(),password:FE(f,'password').value,ts:tsToken(f)});ME=r.user;afterAuth()}catch(x){er.textContent=x.message}};
}
function afterAuth(){updateAcct();toast('✓ স্বাগতম, '+ME.name);go(ME.role==='admin'?'admin':'account')}
function updateAcct(){const a=document.getElementById('acctLink');if(a){a.textContent=ME?'👤 '+ME.name.split(' ')[0]:'👤 লগইন';a.setAttribute('href',ST?(ME?'/account/':'/login/'):(ME?'#account':'#login'))}
  const b=document.querySelector('#bnav [data-nav=account]');if(b)b.setAttribute('href',ST?(ME?'/account/':'/login/'):(ME?'#account':'#login'));
  const ad=document.getElementById('admLink');if(ad)ad.style.display=ME&&ME.role==='admin'?'':'none'}
async function viewAccount(){
  if(!ME)return go('login');
  app.innerHTML=`<div class="phead"><div class="wrap"><div class="crumb"><a href="#">হোম</a> › আমার অ্যাকাউন্ট</div><h1>আসসালামু আলাইকুম, ${esc(ME.name)}</h1><p>${esc(ME.phone)}${ME.email?' · '+esc(ME.email):''}</p>
   <div class="contactbox">${ME.role==='admin'?'<a class="btn red" href="#admin">⚙ অ্যাডমিন প্যানেল</a>':''}<a class="btn ghost" href="#sell">➕ পার্টস বিক্রি করুন</a><button class="btn ghost" id="lo">লগআউট</button></div></div></div>
   <section><div class="wrap"><h2 style="margin:0 0 12px">আমার অর্ডার</h2><div id="myo"><div class="empty">লোড হচ্ছে…</div></div>
   <h2 style="margin:28px 0 12px">আমার বিজ্ঞাপন</h2><div id="myl"><div class="empty">লোড হচ্ছে…</div></div></div></section>`;
  fixLinks(app);
  $('#lo').onclick=async()=>{await api('POST','/api/auth/logout').catch(()=>{});ME=null;updateAcct();go('')};
  try{const {orders}=await api('GET','/api/orders/mine');$('#myo').innerHTML=orders.length?orders.map(o=>`<div class="panel" style="margin-bottom:10px;padding:16px"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><b>অর্ডার ${esc(o.code)}</b><span class="tag ${STCLS[o.status]}">${STATUS[o.status]||o.status}</span></div><div style="color:var(--mut);font-size:13.5px;margin:4px 0 8px">${new Date(o.created).toLocaleString('en-GB')} · ${tk(o.total)} · ${esc(o.pay)}${o.paid?' · <b style="color:var(--g)">✓ পরিশোধিত</b>':''}</div>${o.tracking?`<div class="ok" style="padding:8px 12px;margin-bottom:8px;font-size:14px">🚚 ${esc(o.courier||'কুরিয়ার')} · ট্র্যাকিং নম্বর: <b>${esc(o.tracking)}</b></div>`:''}${(o.items||[]).map(i=>`<div style="font-size:14px">• ${esc(i.model)}: ${esc(i.title)} (${esc(i.cond)}) ×${i.q}</div>`).join('')}</div>`).join(''):'<div class="empty">এখনো কোনো অর্ডার নেই। <a href="#" style="color:var(--g)">কেনাকাটা শুরু করুন</a></div>'}catch(x){$('#myo').innerHTML=`<div class="empty">${esc(x.message)}</div>`}
  try{const {listings:ls}=await api('GET','/api/listings/mine');$('#myl').innerHTML=ls.length?ls.map(l=>`<div class="panel" style="margin-bottom:8px;padding:14px;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><span>${esc(BY[l.model]?.full||l.model)}: ${esc(PBY[l.part]?.bn||l.part)} · ${tk(l.price)}</span><span class="tag ${l.status==='approved'?'new':l.status==='rejected'?'user':'used'}">${{pending:'অনুমোদনের অপেক্ষায়',approved:'প্রকাশিত',rejected:'বাতিল'}[l.status]}</span></div>`).join(''):'<div class="empty">কোনো বিজ্ঞাপন নেই</div>'}catch(x){$('#myl').innerHTML=''}
  fixLinks(app);
}

/* ===================== ADMIN PANEL ===================== */
let ATAB='dash';
const ATABS=[['dash','📊 ড্যাশবোর্ড'],['orders','🧾 অর্ডার'],['visits','👥 ভিজিটর'],['products','💰 দাম ও স্টক'],['models','📱 মডেল যোগ'],['listings','🏷 ইউজড বিজ্ঞাপন'],['requests','📨 রিকোয়েস্ট'],['users','👤 ইউজার'],['notify','🔔 SMS ও ইমেইল'],['facebook','📣 Facebook পোস্ট'],['integrations','🔌 কুরিয়ার ও পেমেন্ট'],['images','🖼 লোগো ও ছবি'],['errors','⚠ এরর লগ'],['settings','⚙ সেটিংস']];
function viewAdmin(){
  if(!ME){return go('login')}
  if(ME.role!=='admin'){app.innerHTML=authShell('অনুমতি নেই','এই পেজ শুধু অ্যাডমিনের জন্য','<a class="btn" href="#" style="width:100%">হোমে ফিরে যান</a>');fixLinks(app);return}
  app.innerHTML=`<div class="adm"><aside class="admside"><div class="admhd">${LOGO_MARK}<div><b>অ্যাডমিন প্যানেল</b><small>${esc(ME.name)}</small></div></div>
    <nav id="atabs">${ATABS.map(([k,t])=>`<button data-at="${k}" class="${k===ATAB?'on':''}">${t}<i id="ab-${k}"></i></button>`).join('')}</nav>
    <a class="btn ghost sm" href="#" style="margin:12px">← সাইটে ফিরুন</a></aside><div class="admmain" id="amain"></div></div>`;
  fixLinks(app);
  $('#atabs').onclick=e=>{const b=e.target.closest('[data-at]');if(!b)return;ATAB=b.dataset.at;$('#atabs').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));adminTab()};
  adminTab();startOrderWatch();
  api('GET','/api/admin/stats').then(s=>{const set=(k,v)=>{const el=document.getElementById('ab-'+k);if(el&&v)el.textContent=bn(v)};set('orders',s.pending);set('listings',s.listingsPending);set('requests',s.requestsOpen);set('errors',s.errors)}).catch(()=>{});
}
const A=()=>$('#amain');
const aerr=x=>A().innerHTML=`<div class="empty">⚠ ${esc(x.message)}</div>`;
const fmtD=s=>s?new Date(s).toLocaleString('en-GB',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'}):'';
const bars=(rows,max)=>rows.length?rows.map(([k,v])=>`<div class="abar"><span title="${esc(k)}">${esc(k)}</span><i style="width:${Math.max(4,v/max*100)}%"></i><b>${bn(v)}</b></div>`).join(''):'<div class="empty" style="padding:14px">এখনো ডেটা নেই</div>';
async function adminTab(){
  const el=A();el.innerHTML='<div class="empty">লোড হচ্ছে…</div>';
  try{
  if(ATAB==='dash'){const s=await api('GET','/api/admin/stats');const v=await api('GET','/api/admin/visits?days=7');const o=await api('GET','/api/admin/orders');
    el.innerHTML=`<h2>ড্যাশবোর্ড</h2><div class="kpis">
     <div><small>আজকের ভিজিটর</small><b>${bn(s.visitsToday)}</b></div><div><small>নতুন অর্ডার (অপেক্ষায়)</small><b style="color:var(--r)">${bn(s.pending)}</b></div><div><small>আজকের অর্ডার</small><b>${bn(s.today)}</b></div><div><small>ডেলিভারড বিক্রি</small><b>${tk(s.revenue)}</b></div>
     <div><small>চলমান অর্ডারের মূল্য</small><b>${tk(s.pipeline)}</b></div><div><small>অনুমোদন বাকি বিজ্ঞাপন</small><b>${bn(s.listingsPending)}</b></div><div><small>খোলা রিকোয়েস্ট</small><b>${bn(s.requestsOpen)}</b></div><div><small>মোট ইউজার</small><b>${bn(s.users)}</b></div></div>
     <div class="agrid"><div class="apanel"><h3>সর্বশেষ অর্ডার</h3>${o.items.slice(0,6).map(x=>`<div class="arow"><span><b>${esc(x.code)}</b> · ${esc(x.name)}</span><span class="tag ${STCLS[x.status]}">${STATUS[x.status]}</span><b>${tk(x.total)}</b></div>`).join('')||'<div class="empty" style="padding:14px">এখনো অর্ডার নেই</div>'}</div>
     <div class="apanel"><h3>ভিজিটর কোথা থেকে আসছে (৭ দিন)</h3>${bars(v.sources,Math.max(1,...v.sources.map(x=>x[1])))}</div>
     <div class="apanel"><h3>সবচেয়ে বেশি দেখা পেজ</h3>${bars(v.pages.slice(0,6),Math.max(1,...v.pages.map(x=>x[1])))}</div>
     <div class="apanel"><h3>মানুষ যা সার্চ করছে</h3>${bars(v.searches.slice(0,6),Math.max(1,...v.searches.map(x=>x[1])))}</div></div>`}
  if(ATAB==='visits'){let days=+(el.dataset.days||7);const v=await api('GET','/api/admin/visits?days='+days);const mx=a=>Math.max(1,...a.map(x=>x[1]));const dmax=Math.max(1,...v.days.map(x=>x[1]));
    el.innerHTML=`<div class="ahead"><h2>ভিজিটর অ্যানালিটিক্স</h2><div class="chips">${[1,7,30,90].map(d=>`<button class="chip ${d===days?'on':''}" data-days="${d}">${d===1?'আজ':bn(d)+' দিন'}</button>`).join('')}</div></div>
     <div class="kpis"><div><small>ভিজিটর</small><b>${bn(v.visitors)}</b></div><div><small>পেজ ভিউ</small><b>${bn(v.pageviews)}</b></div><div><small>সার্চ</small><b>${bn(v.searches.reduce((a,x)=>a+x[1],0))}</b></div><div><small>প্রতি ভিজিটরে পেজ</small><b>${v.visitors?bn((v.pageviews/v.visitors).toFixed(1)):'০'}</b></div></div>
     <div class="apanel"><h3>দিন অনুযায়ী পেজ ভিউ</h3><div class="vchart">${v.days.map(([d,pv,u])=>`<div title="${d}: ${pv} ভিউ, ${u} ভিজিটর"><i style="height:${pv/dmax*100}%"></i><small>${d.slice(5)}</small></div>`).join('')||'<div class="empty">ডেটা নেই</div>'}</div></div>
     <div class="agrid"><div class="apanel"><h3>🔗 কোথা থেকে এসেছে (সোর্স)</h3>${bars(v.sources,mx(v.sources))}</div><div class="apanel"><h3>🌍 দেশ</h3>${bars(v.countries,mx(v.countries))}</div>
     <div class="apanel"><h3>🏙 শহর</h3>${bars(v.cities,mx(v.cities))}</div><div class="apanel"><h3>📱 ডিভাইস</h3>${bars(v.devices,mx(v.devices))}</div>
     <div class="apanel"><h3>📄 কোন পেজ দেখছে</h3>${bars(v.pages,mx(v.pages))}</div><div class="apanel"><h3>🔍 কী সার্চ করছে</h3>${bars(v.searches,mx(v.searches))}</div></div>
     <div class="apanel"><h3>লাইভ: সর্বশেষ ভিজিট</h3><div class="tblwrap"><table class="atable"><tr><th>সময়</th><th>পেজ</th><th>সোর্স</th><th>লোকেশন</th><th>ডিভাইস</th></tr>${v.recent.map(x=>`<tr><td>${fmtD(x.created)}</td><td>${x.type==='search'?'🔍 '+esc(x.q):esc(x.title||x.path)}</td><td>${esc(x.source||'')}</td><td>${esc([x.city,x.country].filter(Boolean).join(', '))}</td><td>${esc(x.device||'')}</td></tr>`).join('')}</table></div></div>`;
    el.querySelectorAll('[data-days]').forEach(b=>b.onclick=()=>{el.dataset.days=b.dataset.days;adminTab()})}
  if(ATAB==='orders'){const st=el.dataset.st||'';const {items}=await api('GET','/api/admin/orders'+(st?'?status='+st:''));
    el.innerHTML=`<div class="ahead"><h2>অর্ডার</h2><div class="chips"><button class="chip ${st?'':'on'}" data-st="">সব</button>${Object.entries(STATUS).map(([k,v])=>`<button class="chip ${st===k?'on':''}" data-st="${k}">${v}</button>`).join('')}</div></div>
     <div class="tblwrap"><table class="atable"><tr><th>অর্ডার</th><th>সময়</th><th>কাস্টমার</th><th>আইটেম</th><th>মোট</th><th>পেমেন্ট</th><th>স্ট্যাটাস</th><th></th></tr>
     ${items.map(o=>`<tr><td><b>${esc(o.code)}</b></td><td>${fmtD(o.created)}</td><td>${esc(o.name)}<br><small>${esc(o.phone)}</small></td><td>${(o.items||[]).length}টি</td><td><b>${tk(o.total)}</b></td><td>${esc(o.pay)}</td><td><span class="tag ${STCLS[o.status]}">${STATUS[o.status]}</span></td><td><button class="btn sm" data-oid="${o.id}">দেখুন</button></td></tr>`).join('')}</table></div>${items.length?'':'<div class="empty">কোনো অর্ডার নেই</div>'}<div id="odet"></div>`;
    el.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{el.dataset.st=b.dataset.st;adminTab()});
    el.querySelectorAll('[data-oid]').forEach(b=>b.onclick=()=>{const o=items.find(x=>x.id==b.dataset.oid);
      $('#odet').innerHTML=`<div class="apanel" style="margin-top:16px"><h3>অর্ডার ${esc(o.code)}</h3><div class="agrid"><div><p><b>${esc(o.name)}</b><br>📞 ${esc(o.phone)}<br>📍 ${esc(o.address)}<br>এলাকা: ${o.zone==SET.dout?'ঢাকার বাইরে':'ঢাকার ভেতরে'} · ফিটিং: ${o.fit?'হ্যাঁ':'না'} · পেমেন্ট: ${esc(o.pay)}</p>
       <div class="contactbox"><a class="btn wa sm" target="_blank" rel="noopener" href="https://wa.me/88${esc(o.phone)}?text=${encodeURIComponent('আসসালামু আলাইকুম, PartsBazar BD থেকে বলছি। আপনার অর্ডার '+o.code+' কনফার্ম করতে চাই।')}">💬 কাস্টমারকে WhatsApp</a><a class="btn ghost sm" href="tel:${esc(o.phone)}">☎ কল</a></div></div>
       <div>${(o.items||[]).map(i=>`<div class="arow"><span>${esc(i.model)}: ${esc(i.title)}<br><small>${esc(i.cond)} ×${i.q}</small></span><b>${tk(i.price*i.q)}</b></div>`).join('')}<div class="arow"><span>ডেলিভারি + ফিটিং</span><b>${tk((+o.delivery||0)+(+o.fit_fee||0))}</b></div><div class="arow"><b>মোট</b><b>${tk(o.total)}</b></div></div></div>
       <div class="apanel" style="margin:12px 0 0;background:var(--bg)"><h3>🚚 কুরিয়ার ও পেমেন্ট</h3><div class="arow"><span>পেমেন্ট</span><b>${o.paid?'<span class="tag new">✓ অনলাইনে পরিশোধিত</span>':o.pay==='COD'?'ক্যাশ অন ডেলিভারি':esc(o.pay)+' (অপেক্ষায়)'}</b></div>${o.tracking?`<div class="arow"><span>${esc(o.courier||'')}</span><b>ট্র্যাকিং: ${esc(o.tracking)}${o.courier_status?' · '+esc(o.courier_status):''}</b></div>`:''}<div class="contactbox"><button class="btn sm" id="osf">🚚 Steadfast এ পার্সেল বুক করুন</button>${o.tracking?'<button class="btn ghost sm" id="osfs">🔄 কুরিয়ার স্ট্যাটাস চেক</button>':''}</div><div class="form" style="margin-top:10px"><label>অন্য কুরিয়ার (নাম)<input id="ocr" value="${esc(o.courier||'')}" placeholder="Pathao / RedX / Sundarban"></label><label>ট্র্যাকিং নম্বর<input id="otr" value="${esc(o.tracking||'')}"></label></div></div>
       <div class="form" style="margin-top:12px"><label>স্ট্যাটাস<select id="ost">${Object.entries(STATUS).map(([k,v])=>`<option value="${k}" ${k===o.status?'selected':''}>${v}</option>`).join('')}</select></label><label>নোট (শুধু অ্যাডমিন দেখবে)<input id="ono" value="${esc(o.note||'')}"></label><div class="full"><button class="btn" id="osv">সেভ করুন</button> <small class="amut">স্ট্যাটাস বদলালে কাস্টমার অটো SMS ও ইমেইল পাবে</small></div></div><div class="form" style="margin-top:12px"><label class="full">কাস্টমারকে নিজের মেসেজ পাঠান (SMS + ইমেইল)<textarea id="omsg" rows="2" placeholder="যেমন: আপনার পার্টস আজ বিকেলে পৌঁছাবে"></textarea></label><div class="full"><button class="btn ghost" id="osend">📨 পাঠান</button></div></div></div>`;
      $('#osf').onclick=async()=>{try{const r=await api('POST','/api/admin/courier/'+o.id,{});toast('✓ পার্সেল বুক হয়েছে: '+r.tracking);adminTab()}catch(x){toast('⚠ '+x.message)}};
      const sfs=$('#osfs');if(sfs)sfs.onclick=async()=>{try{const r=await api('GET','/api/admin/courier/'+o.id);toast('কুরিয়ার স্ট্যাটাস: '+r.status);adminTab()}catch(x){toast('⚠ '+x.message)}};
      $('#osend').onclick=async()=>{const m=$('#omsg').value.trim();if(!m)return;await api('POST','/api/admin/notify',{phone:o.phone,email:o.email,subject:'অর্ডার '+o.code+' সম্পর্কে',message:m});toast('✓ মেসেজ পাঠানো হয়েছে');$('#omsg').value=''};
      $('#osv').onclick=async()=>{await api('PATCH','/api/admin/orders/'+o.id,{status:$('#ost').value,note:$('#ono').value,courier:$('#ocr').value.trim(),tracking:$('#otr').value.trim()});toast('✓ আপডেট হয়েছে');adminTab()};$('#odet').scrollIntoView({behavior:'smooth'})})}
  if(ATAB==='products'){
    el.innerHTML=`<h2>দাম ও স্টক</h2><p class="amut">যেকোনো মডেলের যেকোনো পার্টসের দাম ও স্টক বদলান। খালি রাখলে অটো দাম থাকবে।</p>
     <div class="form"><label>ব্র্যান্ড<select id="pb">${BRANDS.map(b=>`<option>${esc(b.name)}</option>`).join('')}</select></label><label>মডেল<select id="pm"></select></label></div>
     <div id="ptbl" style="margin-top:14px"></div>
     <div class="apanel" style="margin-top:18px"><h3>একসাথে দাম বাড়ান/কমান</h3><div class="form"><label>ব্র্যান্ড<select id="bb">${BRANDS.map(b=>`<option>${esc(b.name)}</option>`).join('')}</select></label><label>পার্টস<select id="bp"><option value="">সব পার্টস</option>${partOptions('')}</select></label><label>কন্ডিশন<select id="bc"><option value="">সব</option>${COND.map(c=>`<option value="${c.k}">${c.bn}</option>`).join('')}</select></label><label>পরিবর্তন (%)<input id="bpct" type="number" placeholder="যেমন: 10 বা -5"></label><div class="full"><button class="btn" id="bgo">প্রয়োগ করুন</button> <button class="btn ghost" id="breset">এই ব্র্যান্ডের সব কাস্টম দাম রিসেট</button></div></div></div>`;
    const fillM=()=>{const b=BRANDS.find(x=>x.name===$('#pb').value);$('#pm').innerHTML=b.models.map(m=>`<option value="${m.slug}">${esc(m.full)}</option>`).join('');drawP()};
    const drawP=()=>{const m=BY[$('#pm').value];if(!m)return;$('#ptbl').innerHTML=`<div class="tblwrap"><table class="atable"><tr><th>পার্টস</th><th>কন্ডিশন</th><th>অটো দাম</th><th>নতুন দাম (৳)</th><th>স্টক</th></tr>${PARTS.map(p=>{const raw=offersRaw(m,p);return raw.map(o=>{const v=OV[o.id]||{};return `<tr><td>${p.bn}</td><td><span class="tag ${o.c.cls}">${o.c.bn}</span></td><td>${tk(o.price)}</td><td><input class="ain" data-id="${o.id}" data-f="price" value="${v.price||''}" placeholder="${o.price}" inputmode="numeric"></td><td><input class="ain" style="width:70px" data-id="${o.id}" data-f="stock" value="${v.stock??''}" placeholder="${o.stock}" inputmode="numeric"></td></tr>`}).join('')}).join('')}</table></div><div class="contactbox"><button class="btn red" id="psv">সব পরিবর্তন সেভ করুন</button></div>`;
      $('#psv').onclick=async()=>{const map={};$('#ptbl').querySelectorAll('.ain').forEach(i=>{map[i.dataset.id]=map[i.dataset.id]||{id:i.dataset.id};map[i.dataset.id][i.dataset.f]=i.value.trim()});
        const items=Object.values(map).map(x=>x.price===''&&x.stock===''?{id:x.id,reset:1}:{id:x.id,price:x.price===''?0:+x.price,stock:x.stock===''?null:+x.stock});
        await api('POST','/api/admin/overrides',{items});items.forEach(it=>{if(it.reset)delete OV[it.id];else OV[it.id]={price:it.price,stock:it.stock}});toast('✓ দাম ও স্টক সেভ হয়েছে')}};
    $('#pb').onchange=fillM;$('#pm').onchange=drawP;fillM();
    $('#bgo').onclick=async()=>{const pct=+$('#bpct').value;if(!pct)return toast('% লিখুন');const b=BRANDS.find(x=>x.name===$('#bb').value),pk=$('#bp').value,ck=$('#bc').value;const items=[];
      b.models.forEach(m=>PARTS.filter(p=>!pk||p.k===pk).forEach(p=>offersRaw(m,p).filter(o=>!ck||o.c.k===ck).forEach(o=>{const base=(OV[o.id]&&OV[o.id].price)||o.price;items.push({id:o.id,price:Math.round(base*(1+pct/100)/10)*10,stock:OV[o.id]?OV[o.id].stock:null})})));
      if(!confirmBox(`${bn(items.length)}টি দাম ${pct>0?'বাড়বে':'কমবে'} ${bn(Math.abs(pct))}%`))return;
      await api('POST','/api/admin/overrides',{items});items.forEach(it=>OV[it.id]={price:it.price,stock:it.stock});toast('✓ '+bn(items.length)+'টি দাম আপডেট হয়েছে');drawP()};
    $('#breset').onclick=async()=>{const b=BRANDS.find(x=>x.name===$('#bb').value);const items=Object.keys(OV).filter(id=>b.models.some(m=>id.startsWith(m.slug+'|'))).map(id=>({id,reset:1}));if(!items.length)return toast('কোনো কাস্টম দাম নেই');await api('POST','/api/admin/overrides',{items});items.forEach(it=>delete OV[it.id]);toast('✓ রিসেট হয়েছে');drawP()}}
  if(ATAB==='models'){const {models}=await api('GET','/api/catalog');
    el.innerHTML=`<h2>নতুন মডেল যোগ করুন</h2><p class="amut">তালিকায় না থাকা যেকোনো মডেল এখানে যোগ করুন। সাথে সাথে সাইটে সব পার্টসসহ চলে আসবে।</p>
     <form class="form apanel" id="mf2"><label>ব্র্যান্ড (নতুন ব্র্যান্ডও লেখা যাবে)<input name="brand" list="bl" required placeholder="যেমন: Samsung"><datalist id="bl">${BRANDS.map(b=>`<option value="${esc(b.name)}">`).join('')}</datalist></label>
     <label>মডেলের নাম<input name="name" required placeholder="যেমন: Galaxy A57"></label><label>দামের স্তর<select name="tier">${[1,2,3,4,5].map(t=>`<option value="${t}" ${t===2?'selected':''}>${TIER[t]}</option>`).join('')}</select></label><div class="full"><div class="err"></div><button class="btn red">মডেল যোগ করুন</button></div></form>
     <h3 style="margin:22px 0 10px">আপনার যোগ করা মডেল (${bn(models.length)})</h3><div class="tblwrap"><table class="atable"><tr><th>ব্র্যান্ড</th><th>মডেল</th><th>স্তর</th><th>যোগের সময়</th><th></th></tr>${models.slice().reverse().map(m=>`<tr><td>${esc(m.brand)}</td><td><b>${esc(m.name)}</b></td><td>${TIER[m.tier]}</td><td>${fmtD(m.created)}</td><td><button class="btn ghost sm" data-del="${m.id}">মুছুন</button></td></tr>`).join('')}</table></div>`;
    $('#mf2').onsubmit=async e=>{e.preventDefault();const f=e.target,b=FE(f,'brand').value.trim(),n=FE(f,'name').value.trim();if(BY[slug(b+' '+n)]){f.querySelector('.err').textContent='এই মডেলটি আগে থেকেই আছে';return}
      const {model}=await api('POST','/api/admin/models',{brand:b,name:n,tier:+FE(f,'tier').value});addCustomModel(model);toast('✓ '+b+' '+n+' যোগ হয়েছে');adminTab()};
    el.querySelectorAll('[data-del]').forEach(b=>b.onclick=async()=>{if(!confirmBox('মডেলটি মুছে ফেলবেন?'))return;await api('DELETE','/api/admin/models/'+b.dataset.del);toast('মুছে ফেলা হয়েছে (রিলোডের পর সাইট থেকে সরবে)');adminTab()})}
  if(ATAB==='listings'){const {items}=await api('GET','/api/admin/listings');
    el.innerHTML=`<h2>ইউজড পার্টস বিজ্ঞাপন</h2><p class="amut">কাস্টমারের দেওয়া বিজ্ঞাপন অনুমোদন দিলে সাইটে দেখাবে।</p><div class="tblwrap"><table class="atable"><tr><th>সময়</th><th>পার্টস</th><th>দাম</th><th>বিক্রেতা</th><th>স্ট্যাটাস</th><th>অ্যাকশন</th></tr>
     ${items.map(l=>`<tr><td>${fmtD(l.created)}</td><td>${esc(BY[l.model]?.full||l.model)}<br><small>${esc(PBY[l.part]?.bn||l.part)} · গ্রেড ${esc(l.grade)}</small>${l.note?`<br><small>“${esc(l.note)}”</small>`:''}</td><td><b>${tk(l.price)}</b></td><td>${esc(l.name)}<br><small>${esc(l.phone)} · ${esc(l.area)}</small></td><td><span class="tag ${l.status==='approved'?'new':l.status==='rejected'?'user':'used'}">${{pending:'অপেক্ষায়',approved:'প্রকাশিত',rejected:'বাতিল'}[l.status]}</span></td>
     <td style="white-space:nowrap">${l.status!=='approved'?`<button class="btn sm" data-ls="${l.id}|approved">অনুমোদন</button> `:''}${l.status!=='rejected'?`<button class="btn ghost sm" data-ls="${l.id}|rejected">বাতিল</button> `:''}<button class="btn ghost sm" data-ld="${l.id}">🗑</button></td></tr>`).join('')}</table></div>${items.length?'':'<div class="empty">কোনো বিজ্ঞাপন নেই</div>'}`;
    el.querySelectorAll('[data-ls]').forEach(b=>b.onclick=async()=>{const [i,s]=b.dataset.ls.split('|');await api('PATCH','/api/admin/listings/'+i,{status:s});toast('✓ আপডেট হয়েছে');await reloadCatalog();adminTab()});
    el.querySelectorAll('[data-ld]').forEach(b=>b.onclick=async()=>{if(!confirmBox('বিজ্ঞাপনটি মুছবেন?'))return;await api('DELETE','/api/admin/listings/'+b.dataset.ld);await reloadCatalog();adminTab()})}
  if(ATAB==='requests'){const {items}=await api('GET','/api/admin/requests');
    el.innerHTML=`<h2>পার্টস রিকোয়েস্ট</h2><p class="amut">যে পার্টস কাস্টমার খুঁজে পায়নি। স্টক জোগাড় করে কল দিন।</p><div class="tblwrap"><table class="atable"><tr><th>সময়</th><th>মডেল / পার্টস</th><th>কাস্টমার</th><th>বিস্তারিত</th><th>স্ট্যাটাস</th></tr>
     ${items.map(r=>`<tr><td>${fmtD(r.created)}</td><td>${esc(BY[r.model]?.full||r.model||'—')}<br><small>${esc(PBY[r.part]?.bn||r.part)}</small></td><td>${esc(r.name||'')}<br><a href="https://wa.me/88${esc(r.phone)}" target="_blank" rel="noopener" style="color:var(--g)">${esc(r.phone)}</a></td><td>${esc(r.note||'')}</td><td>${r.status==='open'?`<button class="btn sm" data-rq="${r.id}">✓ সম্পন্ন</button>`:'<span class="tag new">সম্পন্ন</span>'}</td></tr>`).join('')}</table></div>${items.length?'':'<div class="empty">কোনো রিকোয়েস্ট নেই</div>'}`;
    el.querySelectorAll('[data-rq]').forEach(b=>b.onclick=async()=>{await api('PATCH','/api/admin/requests/'+b.dataset.rq,{status:'done'});adminTab()})}
  if(ATAB==='users'){const {items}=await api('GET','/api/admin/users');
    el.innerHTML=`<h2>ইউজার (${bn(items.length)})</h2><div class="tblwrap"><table class="atable"><tr><th>নাম</th><th>মোবাইল</th><th>ইমেইল</th><th>যোগদান</th><th>রোল</th><th>অ্যাকশন</th></tr>
     ${items.map(u=>`<tr><td><b>${esc(u.name)}</b>${u.blocked?' <span class="tag user">ব্লকড</span>':''}</td><td>${esc(u.phone)}</td><td>${esc(u.email||'')}</td><td>${fmtD(u.created)}</td><td>${u.role==='admin'?'<span class="tag new">অ্যাডমিন</span>':'কাস্টমার'}</td>
     <td style="white-space:nowrap">${u.id!==ME.id?`<button class="btn ghost sm" data-ur="${u.id}|${u.role==='admin'?'customer':'admin'}">${u.role==='admin'?'অ্যাডমিন সরান':'অ্যাডমিন করুন'}</button> <button class="btn ghost sm" data-ub="${u.id}|${u.blocked?0:1}">${u.blocked?'আনব্লক':'ব্লক'}</button>`:'(আপনি)'}</td></tr>`).join('')}</table></div>`;
    el.querySelectorAll('[data-ur]').forEach(b=>b.onclick=async()=>{const [i,r]=b.dataset.ur.split('|');if(!confirmBox(r==='admin'?'এই ইউজারকে অ্যাডমিন বানাবেন? সে সব কিছু পরিবর্তন করতে পারবে।':'অ্যাডমিন অনুমতি সরাবেন?'))return;await api('PATCH','/api/admin/users/'+i,{role:r});adminTab()});
    el.querySelectorAll('[data-ub]').forEach(b=>b.onclick=async()=>{const [i,v]=b.dataset.ub.split('|');await api('PATCH','/api/admin/users/'+i,{blocked:+v});adminTab()})}
  if(ATAB==='errors'){const {items}=await api('GET','/api/admin/errors');
    el.innerHTML=`<div class="ahead"><h2>এরর লগ</h2>${items.length?'<button class="btn ghost sm" id="eclr">সব মুছুন</button>':''}</div><p class="amut">ভিজিটরদের ব্রাউজারে কোনো সমস্যা (JavaScript error) হলে এখানে অটো রিপোর্ট আসে: কোন পেজে, কোন ডিভাইসে।</p>
     ${items.length?`<div class="tblwrap"><table class="atable"><tr><th>সময়</th><th>এরর</th><th>পেজ</th><th>ডিভাইস</th></tr>${items.map(x=>`<tr><td>${fmtD(x.created)}</td><td style="color:var(--r)">${esc(x.msg)}<br><small>${esc(x.src)}${x.line?':'+x.line:''}</small></td><td>${esc(x.path)}</td><td><small>${esc(x.ua)}</small></td></tr>`).join('')}</table></div>`:'<div class="ok">✓ কোনো এরর নেই। সাইট ঠিকঠাক চলছে।</div>'}`;
    const c=$('#eclr');if(c)c.onclick=async()=>{await api('DELETE','/api/admin/errors');adminTab()}}
  if(ATAB==='notify'){const st=await api('GET','/api/admin/notify-status');const {items}=await api('GET','/api/admin/notify');
    const badge=ok=>ok?'<span class="tag new">✓ চালু</span>':'<span class="tag user">সেটআপ বাকি</span>';
    el.innerHTML=`<h2>SMS ও ইমেইল নোটিফিকেশন</h2>
     <div class="kpis"><div><small>SMS সার্ভিস</small><b style="font-size:18px">${badge(st.sms)}</b></div><div><small>ইমেইল সার্ভিস</small><b style="font-size:18px">${badge(st.email)}</b></div><div><small>পাঠানো মেসেজ (লগ)</small><b>${bn(items.length)}</b></div></div>
     ${st.demo?'<div class="ok" style="margin-bottom:14px">প্রিভিউ মোড: এখানে মেসেজ আসলে যায় না, শুধু লগে দেখায় কী যেত। লাইভ সাইটে SMS ও ইমেইল API key বসালে সত্যি যাবে (README দেখুন)।</div>':(!st.sms||!st.email)?'<div class="ok" style="margin-bottom:14px;background:var(--yl);border-color:#f3d48a;color:#7a5200">SMS/ইমেইল চালু করতে Cloudflare এ API key বসান। README এর “SMS ও ইমেইল” অংশ দেখুন।</div>':''}
     <div class="apanel"><h3>অটো যা যায়</h3><div class="arow"><span>রেজিস্ট্রেশন হলে</span><span>কাস্টমার: স্বাগতম SMS + ইমেইল</span></div><div class="arow"><span>নতুন অর্ডার</span><span>কাস্টমার: কনফার্মেশন · আপনি: নতুন অর্ডার অ্যালার্ট</span></div><div class="arow"><span>অর্ডার স্ট্যাটাস বদলালে</span><span>কাস্টমার: আপডেট SMS + ইমেইল</span></div><div class="arow"><span>বিজ্ঞাপন অনুমোদন</span><span>বিক্রেতা: প্রকাশিত হয়েছে</span></div><div class="arow"><span>রিকোয়েস্ট সম্পন্ন</span><span>কাস্টমার: পার্টস পাওয়া গেছে</span></div></div>
     <form class="form apanel" id="nf" style="margin-top:14px"><h3 class="full" style="margin:0">মেসেজ পাঠান</h3>
      <label class="full" style="flex-direction:row;gap:8px;align-items:center;font-weight:500"><input type="checkbox" name="all" style="width:auto"> সব রেজিস্টার্ড কাস্টমারকে পাঠান (অফার/নোটিশ)</label>
      <label>মোবাইল নম্বর<input name="phone" placeholder="01XXXXXXXXX"></label><label>ইমেইল<input name="email" type="email"></label>
      <label class="full">বিষয় (ইমেইলের জন্য)<input name="subject" placeholder="যেমন: ঈদ অফার"></label><label class="full">মেসেজ<textarea name="message" rows="3" required></textarea></label>
      <div class="full"><button class="btn red">📨 পাঠান</button></div></form>
     <h3 style="margin:20px 0 10px">পাঠানো মেসেজের লগ</h3><div class="tblwrap"><table class="atable"><tr><th>সময়</th><th>মাধ্যম</th><th>কাকে</th><th>ধরন</th><th>মেসেজ</th><th>অবস্থা</th></tr>${items.slice(0,200).map(n=>`<tr><td>${fmtD(n.created)}</td><td>${n.channel==='sms'?'📱 SMS':'✉ ইমেইল'}</td><td>${esc(n.to)}</td><td>${esc(n.kind)}</td><td>${esc(n.body)}</td><td><small>${esc(n.status)}</small></td></tr>`).join('')}</table></div>`;
    $('#nf').onsubmit=async e=>{e.preventDefault();const f=e.target,all=FE(f,'all').checked;if(all&&!confirmBox('সব কাস্টমারকে মেসেজ যাবে। নিশ্চিত?'))return;
      const r=await api('POST','/api/admin/notify',{all,phone:FE(f,'phone').value.trim(),email:FE(f,'email').value.trim(),subject:FE(f,'subject').value.trim(),message:FE(f,'message').value.trim()});toast('✓ '+bn(r.sent)+' জনকে পাঠানো হয়েছে');adminTab()}}
  if(ATAB==='images'){
    el.innerHTML=`<h2>ব্র্যান্ড লোগো ও মডেলের ছবি</h2><p class="amut">ছবি আপলোড করলে সাথে সাথে সাইটে দেখাবে। ছবি অটো ছোট করে (৩০০px) সেভ হয়। নিজের তোলা ছবি বা যেসব ছবি ব্যবহারের অনুমতি আছে শুধু সেগুলো দিন।</p>
     <div class="agrid"><div class="apanel"><h3>ব্র্যান্ড লোগো</h3><div class="form" style="grid-template-columns:1fr"><label>ব্র্যান্ড<select id="ib">${BRANDS.map(b=>`<option value="${b.slug}">${esc(b.name)}</option>`).join('')}</select></label><label>লোগো ফাইল (PNG/JPG/SVG/WebP)<input type="file" id="ibf" accept="image/*"></label></div><div id="ibp" class="imgprev"></div></div>
     <div class="apanel"><h3>মডেলের ছবি</h3><div class="form" style="grid-template-columns:1fr"><label>ব্র্যান্ড<select id="imb">${BRANDS.map(b=>`<option>${esc(b.name)}</option>`).join('')}</select></label><label>মডেল<select id="imm"></select></label><label>ছবি ফাইল<input type="file" id="imf" accept="image/*"></label></div><div id="imp" class="imgprev"></div></div></div>
     <div class="apanel"><h3>আপলোড করা ব্র্যান্ড লোগো</h3><div class="grid g-brand">${BRANDS.map(b=>`<div class="bcard">${brandMark(b,'display:grid;margin:0 auto 8px')}<b>${esc(b.name)}</b><small>${IMGS['brand-'+b.slug]?'✓ লোগো আছে':'লোগো নেই'}</small></div>`).join('')}</div></div>`;
    const prev=(box,key,label)=>{const src=imgSrc(key);box.innerHTML=src?`<img src="${src}" alt=""><button class="btn ghost sm" data-rm="${key}">মুছুন</button>`:`<small class="amut">${label}: কোনো ছবি নেই</small>`;const b=box.querySelector('[data-rm]');if(b)b.onclick=async()=>{await api('DELETE','/api/admin/images/'+key);delete IMGS[key];toast('মুছে ফেলা হয়েছে');adminTab()}};
    const fillM=()=>{const b=BRANDS.find(x=>x.name===$('#imb').value);$('#imm').innerHTML=b.models.map(m=>`<option value="${m.slug}">${esc(m.full)}</option>`).join('');prev($('#imp'),'model-'+$('#imm').value,'এই মডেল')};
    $('#imb').onchange=fillM;$('#imm').onchange=()=>prev($('#imp'),'model-'+$('#imm').value,'এই মডেল');fillM();
    $('#ib').onchange=()=>prev($('#ibp'),'brand-'+$('#ib').value,'এই ব্র্যান্ড');prev($('#ibp'),'brand-'+$('#ib').value,'এই ব্র্যান্ড');
    const up=async(file,key)=>{if(!file)return;try{const data=await shrinkImage(file,300);await api('POST','/api/admin/images',{key,data});IMGS[key]=ST?Date.now():data;toast('✓ ছবি আপলোড হয়েছে');adminTab()}catch(x){toast('⚠ '+x.message)}};
    $('#ibf').onchange=e=>up(e.target.files[0],'brand-'+$('#ib').value);$('#imf').onchange=e=>up(e.target.files[0],'model-'+$('#imm').value)}
  if(ATAB==='facebook')await adminFacebook(el);
  if(ATAB==='integrations')await adminIntegrations(el);
  if(ATAB==='settings'){
    el.innerHTML=`<h2>সাইট সেটিংস</h2><form class="form apanel" id="sf">
     <label>ঢাকার ভেতরে ডেলিভারি (৳)<input name="din" type="number" value="${SET.din}"></label><label>ঢাকার বাইরে ডেলিভারি (৳)<input name="dout" type="number" value="${SET.dout}"></label>
     <label>যত টাকার বেশি অর্ডারে ফ্রি ডেলিভারি (৳)<input name="free" type="number" value="${SET.free}"></label><label>ফিটিং সার্ভিস চার্জ (৳)<input name="fit" type="number" value="${SET.fit}"></label>
     <label class="full">সাইটের উপরে নোটিশ (খালি রাখলে দেখাবে না)<input name="notice" value="${esc(SET.notice||'')}" placeholder="যেমন: ঈদ অফার! সব ডিসপ্লেতে ১০% ছাড়"></label>
     <div class="full"><button class="btn red">সেভ করুন</button></div></form>
     <div class="apanel" style="margin-top:16px"><h3>যোগাযোগ তথ্য</h3><p class="amut" style="margin:0">WhatsApp/কল: <b>01974585757</b> · ইমেইল: <b>info@partsbazar.store</b>। এগুলো বদলাতে README ফাইলের নির্দেশনা দেখুন।</p></div>`;
    $('#sf').onsubmit=async e=>{e.preventDefault();const f=e.target,v={din:+FE(f,'din').value||0,dout:+FE(f,'dout').value||0,free:+FE(f,'free').value||0,fit:+FE(f,'fit').value||0,notice:FE(f,'notice').value.trim()};await api('PUT','/api/admin/settings',v);SET={...SET,...v};showNotice();toast('✓ সেটিংস সেভ হয়েছে')}}
  }catch(x){aerr(x)}
}
function confirmBox(msg){try{return window.confirm(msg)}catch(e){return true}}
function showNotice(){let n=document.getElementById('notice');if(!SET.notice){if(n)n.remove();return}if(!n){n=document.createElement('div');n.id='notice';n.className='notice';document.querySelector('header').before(n)}n.textContent='📢 '+SET.notice}
async function reloadCatalog(){
  try{const c=await api('GET','/api/catalog');IMGS=c.images||{};if(c.tsKey)window.PB_TS_KEY=c.tsKey;SET.online=!!c.online;OV=c.overrides||{};(c.models||[]).forEach(addCustomModel);listings=c.listings||[];SET={...SET,...(c.settings||{})};showNotice()}catch(e){}
}

function shrinkImage(file,max){return new Promise((res,rej)=>{if(file.size>8e6)return rej(new Error('ফাইল ৮MB এর বেশি'));const fr=new FileReader();fr.onerror=()=>rej(new Error('ফাইল পড়া যায়নি'));fr.onload=()=>{const im=new Image();im.onerror=()=>rej(new Error('ছবি খোলা যায়নি'));im.onload=()=>{const sc=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);const x=c.getContext('2d');x.drawImage(im,0,0,c.width,c.height);let d=c.toDataURL('image/webp',.85);if(!d.startsWith('data:image/webp'))d=c.toDataURL('image/png');res(d)};im.src=fr.result};fr.readAsDataURL(file)})}

let watchT=null,lastPending=null;
function beep(){try{const a=new (window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator(),g=a.createGain();o.connect(g);g.connect(a.destination);o.frequency.value=880;g.gain.value=.15;o.start();setTimeout(()=>{o.frequency.value=1320},180);setTimeout(()=>{o.stop();a.close()},420)}catch(e){}}
function startOrderWatch(){
  try{if(window.Notification&&Notification.permission==='default')Notification.requestPermission().catch(()=>{})}catch(e){}
  clearInterval(watchT);lastPending=null;
  const tick=async()=>{if(!document.body.classList.contains('is-admin')){clearInterval(watchT);return}
    try{const s=await api('GET','/api/admin/stats');if(lastPending!=null&&s.pending>lastPending){const n=s.pending-lastPending;beep();toast('🔔 '+bn(n)+'টি নতুন অর্ডার এসেছে!');
      try{if(window.Notification&&Notification.permission==='granted')new Notification('PartsBazar BD: নতুন অর্ডার',{body:bn(n)+'টি নতুন অর্ডার এসেছে',icon:'/assets/icon-192.png'})}catch(e){}
      document.title='('+s.pending+') নতুন অর্ডার | PartsBazar BD';if(ATAB==='dash'||ATAB==='orders')adminTab()}
      lastPending=s.pending;const el=document.getElementById('ab-orders');if(el)el.textContent=s.pending?bn(s.pending):''}catch(e){}};
  tick();watchT=setInterval(tick,30000);
}

/* ===================== FACEBOOK POSTS + INTEGRATIONS (admin) ===================== */
const siteURL=()=>ST?location.origin:'https://partsbazar.store';
const tagOf=s=>'#'+String(s).replace(/[^A-Za-z0-9]/g,'');
function fbCaption(m,p,style){
  const os=offers(m,p),by=k=>os.find(o=>o.c.k===k),mn=Math.min(...os.map(o=>o.price)),url=siteURL()+pathFor('item-'+m.slug+'--'+p.k);
  const lines=[by('no')&&`✅ অরিজিনাল: ${tk(by('no').price)}`,by('nc')&&`✅ কম্প্যাটিবল (OEM): ${tk(by('nc').price)}`,by('us')&&`✅ ইউজড অরিজিনাল (গ্রেড ${by('us').grade}): ${tk(by('us').price)}`].filter(Boolean).join('\n');
  const tags=`#PartsBazarBD #MobileParts #MobilePartsBD ${tagOf(m.brand)} ${tagOf(m.name)} ${tagOf(p.en.split(' /')[0])}`;
  const sym=symFor(p)[(h(m.slug)%symFor(p).length)];
  if(style==='problem')return `😟 আপনার ${m.full} এ কি এই সমস্যা হচ্ছে?\n👉 ${sym}\n\nচিন্তা নেই! নতুন ${p.bn} লাগালেই ফোন আবার নতুনের মতো চলবে। 💪\n\n💰 দাম মাত্র ${tk(mn)} থেকে শুরু\n${lines}\n\n🛡 ওয়ারেন্টি সহ · 🚚 সারাদেশে ক্যাশ অন ডেলিভারি\n🛠 ঢাকায় টেকনিশিয়ান দিয়ে ফিটিং সার্ভিস\n\n📲 অর্ডার করতে এখনই WhatsApp/কল করুন: 01974585757\n🌐 ${url}\n\n${tags}`;
  if(style==='flash')return `⚡ আজকের হট ডিল ⚡\n\n📱 ${m.full}\n🔧 ${p.bn} (${p.en.split(' /')[0]})\n\n🔥 মাত্র ${tk(mn)} থেকে!\n⏳ স্টক সীমিত, আগে আসলে আগে পাবেন\n\n✔ হাতে পেয়ে চেক করে টাকা দিন\n✔ ঢাকায় ২৪–৪৮ ঘণ্টায় ডেলিভারি\n\n📲 WhatsApp/কল: 01974585757\n🌐 ${url}\n\n${tags}`;
  return `🔥 ${m.full} এর ${p.bn} এখন স্টকে! 🔥\n\n${lines}\n\n🚚 সারাদেশে হোম ডেলিভারি, ক্যাশ অন ডেলিভারি\n🛡 অরিজিনালে ৬ মাস ওয়ারেন্টি\n🛠 ঢাকায় ফিটিং সার্ভিস (${tk(SET.fit)})\n💳 বিকাশ · নগদ · রকেট\n\n📲 অর্ডার করতে WhatsApp/কল: 01974585757\n🌐 ${url}\n\n${tags}`;
}
const fbImage=m=>m.custom?siteURL()+'/assets/og-image.png':siteURL()+'/assets/og/'+m.slug+'.jpg';
const POPULAR_PARTS=['display','battery','chargingport','backcover','rearcam','display','battery','motherboard','frontcam','speaker'];
function pickProducts(n){const pool=MODELS.filter(m=>m.tier>=2).sort((a,b)=>h('fb'+a.slug)-h('fb'+b.slug));const out=[];const used=new Set();
  for(let i=0;out.length<n&&i<pool.length*3;i++){const m=pool[i%pool.length],p=PBY[POPULAR_PARTS[(h(m.slug)+i)%POPULAR_PARTS.length]];const k=m.slug+p.k;if(used.has(k))continue;used.add(k);out.push([m,p])}return out}
async function adminFacebook(el){
  const st=await api('GET','/api/admin/fb'),q=st.items.filter(x=>x.status==='queued'),hist=st.items.filter(x=>x.status!=='queued');
  el.innerHTML=`<h2>Facebook অটো পোস্ট</h2><p class="amut">প্রোডাক্টের নাম, ছবি আর দাম দিয়ে সেলস-ফোকাসড পোস্ট অটো তৈরি হয়। কিউতে রাখলে প্রতিদিন নির্দিষ্ট সময়ে আপনার Facebook Page এ নিজে থেকে পোস্ট হবে।</p>
   <div class="kpis"><div><small>Facebook Page</small><b style="font-size:16px">${st.connected?'<span class="tag new">✓ যুক্ত</span>':'<span class="tag user">যুক্ত নয়</span>'}</b></div><div><small>অটো পোস্ট</small><b style="font-size:16px">${st.auto?`<span class="tag new">চালু · প্রতিদিন ${bn(st.hour)}টায়</span>`:'<span class="tag user">বন্ধ</span>'}</b></div><div><small>কিউতে বাকি</small><b>${bn(q.length)} দিন</b></div><div><small>পোস্ট হয়েছে</small><b>${bn(hist.filter(x=>x.status==='posted').length)}</b></div></div>
   ${st.connected?'':'<div class="ok" style="margin-bottom:14px;background:var(--yl);border-color:#f3d48a;color:#7a5200">Facebook Page যুক্ত করতে “🔌 ইন্টিগ্রেশন” ট্যাবে Page ID ও Page Access Token দিন (README তে ধাপে ধাপে দেওয়া আছে)। ততক্ষণ পোস্ট তৈরি ও কিউ করা যাবে।</div>'}
   <div class="agrid"><div class="apanel"><h3>নতুন পোস্ট তৈরি</h3><div class="form" style="grid-template-columns:1fr 1fr">
     <label>ব্র্যান্ড<select id="fbb">${BRANDS.map(b=>`<option>${esc(b.name)}</option>`).join('')}</select></label><label>মডেল<select id="fbm"></select></label>
     <label>পার্টস<select id="fbp">${partOptions('display')}</select></label><label>টেমপ্লেট<select id="fbs"><option value="offer">🔥 অফার / দামের তালিকা</option><option value="problem">😟 সমস্যা → সমাধান</option><option value="flash">⚡ ফ্ল্যাশ ডিল</option></select></label>
     <label class="full">ক্যাপশন (চাইলে এডিট করুন)<textarea id="fbc" rows="12"></textarea></label></div>
     <div class="contactbox"><button class="btn red" id="fbnow">📣 এখনই পোস্ট করুন</button><button class="btn" id="fbq">🗓 কিউতে রাখুন</button><button class="btn ghost" id="fbcopy">📋 কপি</button></div></div>
    <div class="apanel"><h3>প্রিভিউ</h3><div class="fbprev"><div class="fbh">${LOGO_MARK}<div><b>PartsBazar BD</b><small>Sponsored · 🌐</small></div></div><div class="fbt" id="fbt"></div><div class="fbimg" id="fbi"></div><div class="fbf">👍 Like · 💬 Comment · ↗ Share</div></div></div></div>
   <div class="apanel"><h3>একসাথে অনেক দিনের পোস্ট অটো তৈরি</h3><p class="amut" style="margin:0 0 10px">জনপ্রিয় মডেল ও পার্টস থেকে আলাদা আলাদা পোস্ট বানিয়ে কিউতে রাখবে। প্রতিদিন একটা করে পোস্ট হবে।</p>
    <div class="contactbox"><button class="btn" data-bulk="7">৭ দিনের পোস্ট</button><button class="btn" data-bulk="30">৩০ দিনের পোস্ট</button><button class="btn" data-bulk="90">৯০ দিনের পোস্ট</button>${q.length?'<button class="btn ghost" id="fbclr">কিউ খালি করুন</button>':''}</div></div>
   <div class="apanel"><h3>কিউ ও হিস্ট্রি</h3><div class="tblwrap"><table class="atable"><tr><th>প্রোডাক্ট</th><th>ক্যাপশন</th><th>অবস্থা</th><th>সময়</th><th></th></tr>${st.items.slice(0,150).map(x=>`<tr><td>${esc(BY[x.model]?.full||x.model)}<br><small>${esc(PBY[x.part]?.bn||x.part)}</small></td><td><small>${esc(String(x.caption).slice(0,90))}…</small></td><td>${x.status==='posted'?'<span class="tag new">পোস্ট হয়েছে</span>':x.status==='failed'?`<span class="tag user" title="${esc(x.error||'')}">ব্যর্থ</span><br><small>${esc(String(x.error||'').slice(0,60))}</small>`:'<span class="tag used">কিউতে</span>'}</td><td><small>${fmtD(x.posted||x.created)}</small></td><td>${x.status!=='posted'?`<button class="btn ghost sm" data-fbdel="${x.id}">🗑</button>`:''}</td></tr>`).join('')}</table></div>${st.items.length?'':'<div class="empty">এখনো কোনো পোস্ট নেই</div>'}</div>`;
  const fillM=()=>{const b=BRANDS.find(x=>x.name===$('#fbb').value);$('#fbm').innerHTML=b.models.map(m=>`<option value="${m.slug}">${esc(m.full)}</option>`).join('');gen()};
  const cur=()=>[BY[$('#fbm').value],PBY[$('#fbp').value]];
  const gen=()=>{const [m,p]=cur();if(!m)return;$('#fbc').value=fbCaption(m,p,$('#fbs').value);prev()};
  const prev=()=>{const [m]=cur();$('#fbt').textContent=$('#fbc').value;$('#fbi').innerHTML=ST&&!m.custom?`<img src="${fbImage(m)}" alt="">`:`<div class="fbart">${modelArt(m)}<div><b>${esc(m.full)}</b><span>${esc(PBY[$('#fbp').value].bn)} · PartsBazar BD</span></div></div>`};
  $('#fbb').onchange=fillM;$('#fbm').onchange=gen;$('#fbp').onchange=gen;$('#fbs').onchange=gen;$('#fbc').oninput=prev;fillM();
  const payload=()=>{const [m,p]=cur();return {model:m.slug,part:p.k,caption:$('#fbc').value,image:fbImage(m)}};
  $('#fbnow').onclick=async()=>{const b=$('#fbnow');b.disabled=true;try{const r=await api('POST','/api/admin/fb/post',payload());toast(r.demo?'ডেমো: লাইভ সাইটে এটি Facebook এ পোস্ট হবে':'✓ Facebook এ পোস্ট হয়েছে')}catch(x){toast('⚠ '+x.message)}b.disabled=false;adminTab()};
  $('#fbq').onclick=async()=>{await api('POST','/api/admin/fb/queue',{items:[payload()]});toast('✓ কিউতে যোগ হয়েছে');adminTab()};
  $('#fbcopy').onclick=()=>{try{navigator.clipboard.writeText($('#fbc').value);toast('✓ কপি হয়েছে')}catch(e){toast('কপি করা যায়নি')}};
  el.querySelectorAll('[data-bulk]').forEach(b=>b.onclick=async()=>{const n=+b.dataset.bulk,styles=['offer','problem','flash'];const items=pickProducts(n).map(([m,p],i)=>({model:m.slug,part:p.k,caption:fbCaption(m,p,styles[i%3]),image:fbImage(m)}));await api('POST','/api/admin/fb/queue',{items});toast('✓ '+bn(items.length)+'টি পোস্ট কিউতে যোগ হয়েছে');adminTab()});
  el.querySelectorAll('[data-fbdel]').forEach(b=>b.onclick=async()=>{await api('DELETE','/api/admin/fb/'+b.dataset.fbdel);adminTab()});
  const c=$('#fbclr');if(c)c.onclick=async()=>{if(!confirmBox('কিউর সব পোস্ট মুছবেন?'))return;await api('DELETE','/api/admin/fb/queued');adminTab()};
}
async function adminIntegrations(el){
  const c=await api('GET','/api/admin/integrations');
  const sec=(k,label,ph='')=>`<label>${label}<input name="${k}" type="password" autocomplete="off" placeholder="${c[k]?'•••••• সেভ করা আছে (বদলাতে নতুন লিখুন)':ph}"></label>`;
  const txt=(k,label,ph='')=>`<label>${label}<input name="${k}" value="${esc(c[k]??'')}" placeholder="${ph}"></label>`;
  const chk=(k,label)=>`<label class="full" style="flex-direction:row;gap:8px;align-items:center"><input type="checkbox" name="${k}" style="width:auto" ${c[k]?'checked':''}> ${label}</label>`;
  const badge=ok=>ok?'<span class="tag new">✓ চালু</span>':'<span class="tag user">বন্ধ</span>';
  el.innerHTML=`<h2>ইন্টিগ্রেশন: কুরিয়ার, পেমেন্ট, Facebook, SMS, ইমেইল</h2><p class="amut">সব API key এখানে নিরাপদে সেভ হয়। key কখনো সাইটের ভিজিটররা দেখতে পায় না। কোথা থেকে key পাবেন, README তে ধাপে ধাপে আছে।</p>
  ${ST?'':'<div class="ok" style="margin-bottom:14px">প্রিভিউ মোড: সেটিংস সেভ হবে, কিন্তু আসল কুরিয়ার/পেমেন্ট/Facebook এ সংযোগ শুধু লাইভ সাইটে হবে।</div>'}
  <form id="intf">
   <div class="apanel"><h3>🔔 নতুন অর্ডারের অ্যালার্ট (অ্যাডমিন)</h3><div class="form">${chk('alert_sms','নতুন অর্ডারে আমাকে SMS দিন')}${chk('alert_email','নতুন অর্ডারে আমাকে ইমেইল দিন')}${txt('admin_phone','অ্যালার্টের মোবাইল নম্বর','01974585757')}${txt('admin_email','অ্যালার্টের ইমেইল','info@partsbazar.store')}</div><p class="amut" style="margin:8px 0 0">অ্যাডমিন প্যানেল খোলা থাকলে নতুন অর্ডার এলে সাউন্ড, পপআপ ও ব্রাউজার নোটিফিকেশন আসবে (প্রতি ৩০ সেকেন্ডে চেক)।</p></div>
   <div class="apanel"><h3>🚚 Steadfast Courier ${badge(c.steadfast_enabled)}</h3><div class="form">${chk('steadfast_enabled','Steadfast চালু করুন (অর্ডার পেজ থেকে এক ক্লিকে পার্সেল বুকিং)')}${sec('steadfast_key','API Key')}${sec('steadfast_secret','Secret Key')}</div>
    <p class="amut" style="margin:8px 0 0">Pathao, RedX, Sundarban বা অন্য কুরিয়ার: অর্ডার পেজে কুরিয়ারের নাম ও ট্র্যাকিং নম্বর হাতে লিখে দিন, কাস্টমার SMS ও অ্যাকাউন্টে দেখতে পাবে।</p></div>
   <div class="apanel"><h3>💳 SSLCommerz পেমেন্ট গেটওয়ে ${badge(c.ssl_enabled)}</h3><p class="amut" style="margin:0 0 8px">একটি গেটওয়েতেই বিকাশ, নগদ, রকেট, ভিসা/মাস্টারকার্ড ও ব্যাংক পেমেন্ট নেওয়া যায়।</p><div class="form">${chk('ssl_enabled','অনলাইন পেমেন্ট চালু করুন (চেকআউটে “অনলাইন পেমেন্ট” অপশন দেখাবে)')}${chk('ssl_sandbox','টেস্ট মোড (Sandbox): আসল টাকা কাটবে না')}${txt('ssl_store_id','Store ID')}${sec('ssl_store_pass','Store Password')}</div></div>
   <div class="apanel"><h3>📣 Facebook Page ${badge(c.fb_page_id&&c.fb_token)}</h3><div class="form">${txt('fb_page_id','Page ID','যেমন: 123456789012345')}${sec('fb_token','Page Access Token (long-lived)')}${chk('fb_auto','প্রতিদিন কিউ থেকে অটো পোস্ট করুন')}<label>প্রতিদিন কয়টায় পোস্ট (বাংলাদেশ সময়)<select name="fb_hour">${Array.from({length:24},(_,i)=>`<option value="${i}" ${+c.fb_hour===i?'selected':''}>${String(i).padStart(2,'0')}:00</option>`).join('')}</select></label>${txt('graph_version','Graph API ভার্সন','v23.0')}</div></div>
   <div class="apanel"><h3>📱 SMS গেটওয়ে ${badge(c.sms_url)}</h3><div class="form">${sec('sms_url','SMS API URL ({number} ও {message} সহ)','https://...api_key=XXX&number={number}&message={message}')}</div><p class="amut" style="margin:8px 0 0">BulkSMSBD, SSL Wireless, Alpha SMS ইত্যাদি যেকোনো প্রোভাইডারের URL দিন। নম্বর 8801XXXXXXXXX ফরম্যাটে যাবে।</p></div>
   <div class="apanel"><h3>✉ ইমেইল (Resend) ${badge(c.resend_key&&c.mail_from)}</h3><div class="form">${sec('resend_key','Resend API Key')}${txt('mail_from','From ঠিকানা','PartsBazar BD <noreply@আপনার-ডোমেইন>')}</div></div>
   <div class="apanel"><h3>⏰ অটোমেশন (Cron)</h3><div class="form">${sec('cron_key','Cron Secret Key (যেকোনো লম্বা গোপন শব্দ)')}<label>Cron URL<input readonly value="${esc(siteURL())}/api/cron?key=আপনার-key"></label></div><p class="amut" style="margin:8px 0 0">README এর “অটোমেশন” অংশে দেওয়া ছোট Cloudflare Worker প্রতি ঘণ্টায় এই URL চালাবে, তাতে Facebook অটো পোস্ট ও কুরিয়ার স্ট্যাটাস আপডেট হবে।</p></div>
   <div class="contactbox"><button class="btn red">সব সেভ করুন</button><button type="button" class="btn ghost" id="testsms">📱 টেস্ট SMS পাঠান</button><button type="button" class="btn ghost" id="testmail">✉ টেস্ট ইমেইল পাঠান</button></div>
  </form>`;
  const f=$('#intf');
  f.onsubmit=async e=>{e.preventDefault();const v={};f.querySelectorAll('input[name],select[name]').forEach(i=>{if(i.type==='checkbox')v[i.name]=i.checked;else if(i.type==='password'){if(i.value.trim())v[i.name]=i.value.trim()}else v[i.name]=i.value.trim()});await api('PUT','/api/admin/integrations',v);toast('✓ সেভ হয়েছে');reloadCatalog();adminTab()};
  $('#testsms').onclick=async()=>{await api('POST','/api/admin/notify',{phone:'01974585757',message:'PartsBazar BD টেস্ট SMS ✓'});toast('টেস্ট SMS পাঠানো হয়েছে, লগ দেখুন')};
  $('#testmail').onclick=async()=>{await api('POST','/api/admin/notify',{email:'info@partsbazar.store',subject:'PartsBazar BD টেস্ট ইমেইল',message:'ইমেইল সেটআপ ঠিকঠাক কাজ করছে ✓'});toast('টেস্ট ইমেইল পাঠানো হয়েছে, লগ দেখুন')};
}

function viewCat(k){
  const p=PBY[k];if(!p)return viewCats();
  app.innerHTML=`<div class="phead"><div class="wrap"><div class="crumb"><a href="#">হোম</a> › <a href="#cats">ক্যাটাগরি</a> › ${p.bn}</div>
  <div class="mhead"><span class="ib" style="width:64px;height:64px;border-radius:16px;background:var(--gl);color:var(--g);display:grid;place-items:center">${icon(p.i)}</span><div><h1>${p.bn}</h1><p>${p.en} · সব মডেলের জন্য</p></div></div></div></div>
  <div class="wrap"><div class="toolbar"><input class="fin" id="mf" placeholder="মডেলের নাম লিখুন…" style="flex:1;max-width:360px">
  <div class="chips" id="bf"><button class="chip on" data-b="">সব ব্র্যান্ড</button>${BRANDS.map(b=>`<button class="chip" data-b="${b.name}">${esc(b.name)}</button>`).join('')}</div></div>
  <div class="grid g-model" id="mg" style="margin:14px 0 30px"></div><div class="panel pguide" style="margin:0 0 30px">${catIntro(p)}</div></div>`;
  let bf='';const draw=()=>{const q=$('#mf').value.toLowerCase().trim();const list=MODELS.filter(m=>(!bf||m.brand===bf)&&m.full.toLowerCase().includes(q)).slice(0,120);
    $('#mg').innerHTML=list.map(m=>{const mn=Math.min(...offers(m,p).map(o=>o.price));return `<a class="mcard" href="#item-${m.slug}--${p.k}">${mimg(m)}<span><b>${esc(m.full)}</b><small>শুরু <b style="display:inline;color:var(--g);font-family:Inter">${tk(mn)}</b></small></span></a>`}).join('')||`<div class="empty">কোনো মডেল পাওয়া যায়নি</div>`};
  $('#mf').oninput=draw;$('#bf').onclick=e=>{const c=e.target.closest('.chip');if(!c)return;bf=c.dataset.b;$('#bf').querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===c));draw()};draw();
}
function parseQuery(q){
  let s=' '+en(q).toLowerCase().trim()+' ';let part=null;
  for(const p of PARTS){for(const w of p.kw){const re=new RegExp('(^|\\s)'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(\\s|$)');if(re.test(s)){part=part||p;s=s.replace(re,' ')}}}
  const toks=s.replace(/[^a-z0-9+ ]/g,' ').split(/\s+/).filter(Boolean);
  const models=toks.length?MODELS.filter(m=>toks.every(t=>m.key.split(' ').some(w=>w.startsWith(t))||m.key.includes(t))):[];
  return {part,models,toks};
}
function viewSearch(){
  const q=lastQ;if(!q)return viewHome();
  const {part,models,toks}=parseQuery(q);
  let body='';
  if(models.length===1&&part){go('item-'+models[0].slug+'--'+part.k);return}
  if(models.length){body=`<div class="sh"><div><h2>${bn(models.length)}টি মডেল পাওয়া গেছে</h2>${part?`<p>পার্টস: <b>${part.bn}</b>। মডেলে ক্লিক করলে সরাসরি এই পার্টস দেখাবে</p>`:''}</div></div><div class="grid g-model">${models.slice(0,60).map(m=>modelCard(m,part?part.k:'')).join('')}</div>`}
  else if(part&&!toks.length){go('cat-'+part.k);return}
  else body=`<div class="panel"><div class="empty" style="padding:10px 0 20px">“${esc(q)}” এর সাথে কোনো মডেল মেলেনি। নাম একটু ছোট করে লিখে দেখুন (যেমন “A52”, “Note 12”), অথবা রিকোয়েস্ট দিন।</div>${reqForm('', part?part.k:'display', q)}</div>`;
  app.innerHTML=`<div class="phead"><div class="wrap"><div class="crumb"><a href="#">হোম</a> › সার্চ</div><h1>“${esc(q)}” এর ফলাফল</h1></div></div><section><div class="wrap">${body}</div></section>`;
}
function modelOptions(sel){return BRANDS.map(b=>`<optgroup label="${esc(b.name)}">${b.models.map(m=>`<option value="${m.slug}" ${m.slug===sel?'selected':''}>${esc(m.full)}</option>`).join('')}</optgroup>`).join('')}
function partOptions(sel){return PARTS.map(p=>`<option value="${p.k}" ${p.k===sel?'selected':''}>${p.bn}</option>`).join('')}
function reqForm(ms,pk,free=''){
  return `<form class="form" data-reqform>
  <label>মডেল<select name="model"><option value="">— মডেল বাছুন —</option>${modelOptions(ms)}</select></label>
  <label>পার্টস<select name="part">${partOptions(pk)}</select></label>
  <label>আপনার নাম<input name="name" required placeholder="নাম"></label>
  <label>মোবাইল নম্বর<input name="phone" required placeholder="01XXXXXXXXX" inputmode="tel"></label>
  <label class="full">বিস্তারিত (ঐচ্ছিক)<input name="note" value="${esc(free)}" placeholder="যেমন: অরিজিনাল লাগবে, বাজেট ৳৩০০০"></label>
  <div class="full err"></div><div class="full"><button class="btn">রিকোয়েস্ট পাঠান</button></div></form>`;
}
function viewSell(){
  app.innerHTML=`<div class="phead"><div class="wrap"><div class="crumb"><a href="#">হোম</a> › ইউজড পার্টস বিক্রি</div><h1>আপনার ইউজড পার্টস বিক্রি করুন</h1><p>বিজ্ঞাপন দেওয়া ফ্রি। ক্রেতা সরাসরি আপনাকে ফোন করবে।</p></div></div>
  <section><div class="wrap" style="display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:18px">
   <div class="panel" id="sellp"><form class="form" id="sellf">
    <label>ব্র্যান্ড<select name="brand" id="sb">${BRANDS.map(b=>`<option>${esc(b.name)}</option>`).join('')}</select></label>
    <label>মডেল<select name="model" id="sm"></select></label>
    <label>পার্টস<select name="part">${partOptions('display')}</select></label>
    <label>কন্ডিশন / গ্রেড<select name="grade"><option value="A">গ্রেড A: প্রায় নতুন, দাগ নেই</option><option value="B">গ্রেড B: হালকা দাগ, পুরো কাজ করে</option><option value="C">গ্রেড C: দাগ আছে / আংশিক সমস্যা</option></select></label>
    <label>দাম (টাকা)<input name="price" required inputmode="numeric" placeholder="যেমন: 2500"></label>
    <label>এলাকা<input name="area" required placeholder="যেমন: মিরপুর, ঢাকা"></label>
    <label>আপনার নাম / দোকানের নাম<input name="name" required></label>
    <label>মোবাইল নম্বর<input name="phone" required placeholder="01XXXXXXXXX" inputmode="tel"></label>
    <label class="full">বিস্তারিত<textarea name="note" rows="3" placeholder="যেমন: ফোন পানিতে পড়েছিল, ডিসপ্লে ১০০% ঠিক আছে, টাচ পারফেক্ট"></textarea></label>
    <div class="full err"></div><div class="full"><button class="btn red">বিজ্ঞাপন পোস্ট করুন</button></div></form></div>
   <div class="panel" style="align-self:start"><h3 style="margin-top:0">বিক্রির টিপস</h3><ul style="padding-left:18px;margin:0;color:var(--mut);font-size:14.5px"><li>পার্টস টেস্ট করে সঠিক গ্রেড দিন</li><li>বাজারদরের চেয়ে ১০–২০% কম দাম দিলে দ্রুত বিক্রি হয়</li><li>ডিসপ্লের ক্ষেত্রে টাচ, রং আর ডেড পিক্সেলের কথা লিখুন</li><li>দেখা করে লেনদেন করলে পাবলিক জায়গা বেছে নিন</li><li>অগ্রিম টাকা পাঠানোর আগে যাচাই করুন</li></ul>
   <hr style="border:0;border-top:1px solid var(--line);margin:16px 0"><h3 style="margin:0 0 6px">দোকানদার?</h3><p style="margin:0;color:var(--mut);font-size:14.5px">বাল্ক লিস্টিং, হোলসেল রেট আর “ভেরিফায়েড সেলার” ব্যাজের জন্য যোগাযোগ করুন।</p><div class="contactbox"><a class="btn wa sm" target="_blank" rel="noopener" href="${waLink('আসসালামু আলাইকুম, আমি PartsBazar এ সেলার হিসেবে যোগ দিতে চাই।')}">💬 WhatsApp</a><a class="btn ghost sm" href="tel:+8801974585757">☎ 01974585757</a></div></div>
  </div></section>`;
  if(innerWidth<800)$('#sellp').parentElement.style.gridTemplateColumns='1fr';
  const fill=()=>{const b=BRANDS.find(x=>x.name===$('#sb').value);$('#sm').innerHTML=b.models.map(m=>`<option value="${m.slug}">${esc(m.full)}</option>`).join('')};
  $('#sb').onchange=fill;fill();
  $('#sellf').onsubmit=async e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));const er=e.target.querySelector('.err');
    const ph=en(f.phone).replace(/\D/g,''),pr=+en(f.price).replace(/[^\d]/g,'');
    if(!/^01[3-9]\d{8}$/.test(ph))return er.textContent='সঠিক মোবাইল নম্বর দিন (01XXXXXXXXX)';
    if(!pr||pr<50)return er.textContent='সঠিক দাম দিন';
    const l={model:f.model,part:f.part,grade:f.grade,price:pr,area:f.area.trim(),name:f.name.trim(),phone:ph,note:f.note.trim()};
    try{await api('POST','/api/listings',l)}catch(x){er.textContent=x.message;return}
    $('#sellp').innerHTML=`<div class="ok"><b>✓ বিজ্ঞাপন জমা হয়েছে!</b> অ্যাডমিন যাচাই করে অনুমোদন দিলেই সাইটে দেখাবে, আর আপনি SMS পাবেন।<br>${esc(BY[l.model].full)}, ${PBY[l.part].bn}, ${tk(l.price)}</div><div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap">${ME?'<a class="btn" href="#account">আমার বিজ্ঞাপন দেখুন</a>':'<a class="btn" href="#register">অ্যাকাউন্ট খুলুন (ট্র্যাক করতে)</a>'}<button class="btn ghost" onclick="viewSell()">আরেকটি পোস্ট করুন</button></div>`;fixLinks($('#sellp'));
  };
}

/* ===================== CART & CHECKOUT ===================== */
function addCart(item){const ex=cart.find(c=>c.id===item.id);if(ex)ex.q++;else cart.push({...item,q:1});saveCart();toast('✓ কার্টে যোগ হয়েছে');}
function openCart(){renderCart();$('#drawer').classList.add('on');$('#ov').classList.add('on')}
function closeAll(){$('#smenu').classList.remove('on');$('#drawer').classList.remove('on');$('#modal').classList.remove('on');$('#ov').classList.remove('on')}
function subtotal(){return cart.reduce((a,c)=>a+c.price*c.q,0)}
function cartText(){return cart.map((c,i)=>`${i+1}. ${c.model}: ${c.title} (${c.cond}) x${c.q} = ${tk(c.price*c.q)}`).join('\n')}
function renderCart(){
  const d=$('#drawer');
  d.innerHTML=`<div class="dh"><h3>🛒 আপনার কার্ট</h3><button class="x" data-close>×</button></div>
  <div class="db">${cart.length?cart.map((c,i)=>`<div class="ci"><span class="ib">${icon(PBY[c.part]?.i)}</span><div style="flex:1"><b>${esc(c.title)}</b><div class="meta">${esc(c.model)}</div><span class="tag ${c.cls}">${esc(c.cond)}</span><div class="qty"><button data-q="${i}|-1">−</button><b>${bn(c.q)}</b><button data-q="${i}|1">+</button><button data-q="${i}|x" style="width:auto;padding:0 8px;color:var(--r);border-color:var(--rl)">মুছুন</button></div></div><b style="font-family:Inter">${tk(c.price*c.q)}</b></div>`).join(''):'<div class="empty">কার্ট খালি।<br><br><a class="btn sm" href="#" data-close>কেনাকাটা শুরু করুন</a></div>'}</div>
  ${cart.length?`<div class="df"><div class="sum t"><span>সাবটোটাল</span><span>${tk(subtotal())}</span></div><p style="font-size:12.5px;color:var(--mut);margin:4px 0 10px">ডেলিভারি চার্জ চেকআউটে যোগ হবে</p><button class="btn red" style="width:100%" data-checkout>চেকআউট করুন →</button><a class="btn wa" style="width:100%;margin-top:8px" target="_blank" rel="noopener" href="${waLink('আসসালামু আলাইকুম, আমি এই পার্টসগুলো অর্ডার করতে চাই:\n'+cartText()+'\nসাবটোটাল: '+tk(subtotal()))}">💬 WhatsApp-এ সরাসরি অর্ডার</a></div>`:''}`;
}
function checkout(){
  $('#drawer').classList.remove('on');
  const m=$('#modal');
  m.innerHTML=`<div class="dh" style="padding:0 0 12px;border:0"><h3>চেকআউট</h3><button class="x" data-close>×</button></div>
  <form class="form" id="cof">
   <label>নাম<input name="name" required value="${ME?esc(ME.name):''}"></label>
   <label>মোবাইল নম্বর<input name="phone" required placeholder="01XXXXXXXXX" inputmode="tel" value="${ME?esc(ME.phone):''}"></label>
   ${ME?'':'<p class="full" style="margin:0;font-size:13px;color:var(--mut)">অর্ডার ট্র্যাক করতে <a href="#login" data-close style="color:var(--g);font-weight:600">লগইন</a> করুন (ঐচ্ছিক)</p>'}
   <label class="full">পূর্ণ ঠিকানা<textarea name="addr" rows="2" required placeholder="বাসা/রোড, এলাকা, থানা, জেলা"></textarea></label>
   <div class="full"><b style="font-size:14px">ডেলিভারি এলাকা</b><div class="radios" style="margin-top:6px"><label><input type="radio" name="zone" value="${SET.din}" checked> ঢাকা সিটির ভেতরে (${tk(SET.din)})</label><label><input type="radio" name="zone" value="${SET.dout}"> ঢাকার বাইরে (${tk(SET.dout)})</label></div></div>
   <label class="full" style="flex-direction:row;align-items:center;gap:8px;font-weight:500"><input type="checkbox" name="fit" style="width:auto" ${fitPref?'checked':''}> টেকনিশিয়ান দিয়ে ফিটিং করিয়ে নিতে চাই (+${tk(SET.fit)})</label>
   <div class="full"><b style="font-size:14px">পেমেন্ট</b><div class="pay" style="margin-top:6px"><label><input type="radio" name="pay" value="COD" checked>ক্যাশ অন ডেলিভারি</label><label><input type="radio" name="pay" value="bKash">বিকাশ</label><label><input type="radio" name="pay" value="Nagad">নগদ</label><label><input type="radio" name="pay" value="Rocket">রকেট</label>${window.PB_STATIC?'<label style="grid-column:1/-1"><input type="radio" name="pay" value="Online">💳 অনলাইনে এখনই পেমেন্ট — bKash · Nagad · Rocket · Upay · ব্যাংক</label>':''}</div></div>
   <div class="full" id="cosum"></div><div class="full err"></div>
   <div class="full"><button class="btn red" style="width:100%">অর্ডার কনফার্ম করুন</button></div>
  </form>`;
  m.classList.add('on');$('#ov').classList.add('on');
  const f=$('#cof');
  const upd=()=>{const z=+FV(f,'zone'),fit=FE(f,'fit').checked?SET.fit:0,s=subtotal(),del=s>=SET.free?0:z;$('#cosum').innerHTML=`<div class="sum"><span>সাবটোটাল</span><span>${tk(s)}</span></div><div class="sum"><span>ডেলিভারি${s>=SET.free?' (${bn(SET.free)}+ এ ফ্রি)':''}</span><span>${tk(del)}</span></div>${fit?`<div class="sum"><span>ফিটিং সার্ভিস</span><span>${tk(fit)}</span></div>`:''}<div class="sum t"><span>মোট</span><span>${tk(s+del+fit)}</span></div>`;return s+del+fit};
  f.onchange=upd;upd();
  f.onsubmit=async e=>{e.preventDefault();const er=f.querySelector('.err');const ph=en(FE(f,'phone').value).replace(/\D/g,'').replace(/^880/,'0');
    if(!/^01[3-9]\d{8}$/.test(ph))return er.textContent='সঠিক মোবাইল নম্বর দিন (01XXXXXXXXX)';
    const total=upd(),pay=FV(f,'pay'),id='PB'+String(Date.now()).slice(-7);
    const msg0=`\n\n${cartText()}\n\nফিটিং সার্ভিস: ${FE(f,'fit').checked?'হ্যাঁ':'না'}\nমোট: ${tk(total)}\nপেমেন্ট: ${pay==='COD'?'ক্যাশ অন ডেলিভারি':pay}\n\nনাম: ${FE(f,'name').value}\nমোবাইল: ${ph}\nঠিকানা: ${FE(f,'addr').value}`;
    const ord={name:FE(f,'name').value.trim(),phone:ph,email:ME&&ME.email||'',address:FE(f,'addr').value.trim(),zone:+FV(f,'zone'),fit:FE(f,'fit').checked?1:0,pay,items:cart.map(c=>({id:c.id,title:c.title,model:c.model,cond:c.cond,price:c.price,q:c.q})),subtotal:subtotal(),delivery:(subtotal()>=SET.free?0:+FV(f,'zone')),fit_fee:FE(f,'fit').checked?SET.fit:0,total};
    let saved=null;void msg0;try{saved=(await api('POST','/api/orders',ord)).order}catch(x){}
    const oid=saved?saved.code:id;
    if(saved&&pay==='Online'){try{const pr=await api('POST','/api/pay/init',{code:saved.code});if(pr.url){cart=[];saveCart();location.href=pr.url;return}}catch(x){er.textContent='অনলাইন পেমেন্ট শুরু করা যায়নি: '+x.message+'। অর্ডার সেভ হয়েছে, আমরা কল করব।'}}
    const msg=`আসসালামু আলাইকুম, নতুন অর্ডার (${oid})`+msg0;
    cart=[];saveCart();track('order',{q:oid});
    m.innerHTML=`<div style="text-align:center;padding:10px"><div style="width:64px;height:64px;border-radius:50%;background:var(--gl);color:var(--g);display:grid;place-items:center;margin:0 auto 10px;font-size:30px">✓</div><h2 style="margin:0 0 6px">অর্ডার রিকোয়েস্ট তৈরি হয়েছে</h2><p style="color:var(--mut);margin:0 0 14px">অর্ডার নং <b>${oid}</b> · মোট <b>${tk(total)}</b> · ${pay==='COD'?'ক্যাশ অন ডেলিভারি':pay}</p><div class="ok" style="text-align:left;font-size:14px">${saved?'<b>✓ অর্ডার আমাদের কাছে পৌঁছেছে।</b> শিগগিরই 01974585757 থেকে কল করে কনফার্ম করব। চাইলে WhatsApp-এও পাঠাতে পারেন।':'<b>শেষ ধাপ:</b> অর্ডারটি কনফার্ম করতে নিচের বাটনে চাপ দিয়ে WhatsApp-এ পাঠিয়ে দিন। আমরা 01974585757 থেকে কল করে কনফার্ম করব।'}</div>
    <div class="contactbox" style="justify-content:center;margin-top:16px"><a class="btn wa" target="_blank" rel="noopener" href="${waLink(msg)}">💬 WhatsApp-এ অর্ডার পাঠান</a><a class="btn ghost" href="tel:+8801974585757">☎ কল করুন</a><a class="btn ghost" href="${mailLink('নতুন অর্ডার '+id,msg)}">✉ ইমেইলে পাঠান</a></div>
    <p style="font-size:12.5px;color:var(--mut);margin:12px 0 0">লিংক না খুললে সরাসরি কল বা WhatsApp করুন: 01974585757 · ইমেইল: info@partsbazar.store</p><button class="btn" style="margin-top:12px;background:#eef1f3;color:var(--ink)" data-close>বন্ধ করুন</button></div>`;
  };
}
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),1800)}

/* ===================== EVENTS & ROUTER ===================== */
document.addEventListener('submit',e=>{
  if(e.target.matches('[data-search]')){e.preventDefault();const q=e.target.q.value.trim();if(!q)return;lastQ=q;e.target.q.blur();closeAll();track('search',{q});go('search')}
  if(e.target.matches('[data-reqform]')){e.preventDefault();const f=e.target,er=f.querySelector('.err');const ph=en(FE(f,'phone').value).replace(/\D/g,'');
    if(!/^01[3-9]\d{8}$/.test(ph))return er.textContent='সঠিক মোবাইল নম্বর দিন (01XXXXXXXXX)';
    const m=BY[FE(f,'model').value];api('POST','/api/requests',{model:FE(f,'model').value,part:FE(f,'part').value,name:FE(f,'name').value.trim(),phone:ph,note:FE(f,'note').value.trim()}).catch(()=>{});
    f.outerHTML=`<div class="ok"><b>✓ রিকোয়েস্ট নেওয়া হয়েছে।</b> ${m?esc(m.full)+', ':''}${PBY[FE(f,'part').value].bn}। স্টক মিললে বিক্রেতা ${ph} নম্বরে যোগাযোগ করবে।</div>`}
});
document.addEventListener('click',e=>{
  if(e.target.closest('[data-menu]')){$('#smenu').classList.add('on');$('#ov').classList.add('on');return}
  if(e.target.closest('[data-searchfocus]')){const i=document.querySelector('.msearch input');window.scrollTo({top:0,behavior:'smooth'});setTimeout(()=>i&&i.focus(),250);return}
  if(e.target.closest('#smenu a[href]'))setTimeout(closeAll,10);
  const t=e.target.closest('[data-q],[data-add],[data-addu],[data-req],[data-opencart],[data-close],[data-checkout],[data-focus]');if(!t)return;
  if(t.matches('.qtags [data-q]')){lastQ=t.dataset.q;go('search');return}
  if(t.matches('.qty [data-q]')){const [i,a]=t.dataset.q.split('|');if(a==='x')cart.splice(i,1);else{cart[i].q+= +a;if(cart[i].q<1)cart.splice(i,1)}saveCart();renderCart();return}
  if(t.dataset.focus!==undefined&&t.dataset.focus)partFocus=t.dataset.focus;
  if(t.dataset.add){const r=findOffer(t.dataset.add);if(r)addCart({id:r.o.id,title:r.p.bn,part:r.p.k,model:r.m.full,cond:r.o.c.bn+(r.o.grade?' · গ্রেড '+r.o.grade:''),cls:r.o.c.cls,price:r.o.price})}
  if(t.dataset.addu){const l=listings.find(x=>String(x.id)===t.dataset.addu);if(l)addCart({id:l.id,title:PBY[l.part].bn,part:l.part,model:BY[l.model].full,cond:'ব্যক্তিগত বিক্রেতা · গ্রেড '+l.grade,cls:'user',price:+l.price})}
  if(t.dataset.req!==undefined){const fm=document.querySelector('[data-reqform]');if(fm){const [ms,pk]=t.dataset.req.split('|');FE(fm,'model').value=ms;FE(fm,'part').value=pk;fm.scrollIntoView({behavior:'smooth',block:'center'});FE(fm,'name').focus()}}
  if(t.matches('[data-opencart]')){$('#smenu').classList.remove('on');openCart()}
  if(t.matches('[data-checkout]'))checkout();
  if(t.matches('[data-close]')){if(t.tagName==='A')e.preventDefault();closeAll()}
});
$('#ov').onclick=closeAll;
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAll()});

const SITE_NAME='PartsBazar BD';
const LOGO_MARK='<svg viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><defs><linearGradient id="pbgA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#14a374"/><stop offset="1" stop-color="#06422f"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="url(#pbgA)"/><rect x="15" y="9" width="25" height="44" rx="6.5" fill="none" stroke="#fff" stroke-width="4.2"/><rect x="24" y="14.5" width="7" height="2.6" rx="1.3" fill="#fff"/><path d="M54.58 42.94 L58.08 43.24 L58.08 46.76 L54.58 47.06 L53.23 50.32 L55.49 53.01 L53.01 55.49 L50.32 53.23 L47.06 54.58 L46.76 58.08 L43.24 58.08 L42.94 54.58 L39.68 53.23 L36.99 55.49 L34.51 53.01 L36.77 50.32 L35.42 47.06 L31.92 46.76 L31.92 43.24 L35.42 42.94 L36.77 39.68 L34.51 36.99 L36.99 34.51 L39.68 36.77 L42.94 35.42 L43.24 31.92 L46.76 31.92 L47.06 35.42 L50.32 36.77 L53.01 34.51 L55.49 36.99 L53.23 39.68 Z" fill="#0a5a41" stroke="#0a5a41" stroke-width="5" stroke-linejoin="round"/><path d="M54.58 42.94 L58.08 43.24 L58.08 46.76 L54.58 47.06 L53.23 50.32 L55.49 53.01 L53.01 55.49 L50.32 53.23 L47.06 54.58 L46.76 58.08 L43.24 58.08 L42.94 54.58 L39.68 53.23 L36.99 55.49 L34.51 53.01 L36.77 50.32 L35.42 47.06 L31.92 46.76 L31.92 43.24 L35.42 42.94 L36.77 39.68 L34.51 36.99 L36.99 34.51 L39.68 36.77 L42.94 35.42 L43.24 31.92 L46.76 31.92 L47.06 35.42 L50.32 36.77 L53.01 34.51 L55.49 36.99 L53.23 39.68 Z" fill="#e63946" stroke="#e63946" stroke-width="1" stroke-linejoin="round"/><circle cx="45" cy="45" r="3.6" fill="#fff"/></svg>';
function route(){
  let hs=decodeURIComponent(location.hash.slice(1));
  if(hs==='buy')return;
  if(!hs&&ST)hs=routeFromPath();
  closeAll();document.body.classList.remove('has-bar');
  const D='সারাদেশে ক্যাশ অন ডেলিভারি। কল/WhatsApp: 01974585757';
  let nav='';
  if(hs==='help'){viewHome();setTimeout(()=>document.getElementById('help')?.scrollIntoView(),30);nav='home'}
  else if(!hs){viewHome();nav='home';setMeta('PartsBazar BD — মোবাইল পার্টস, নতুন ও ইউজড | ডিসপ্লে, ব্যাটারি, ক্যামেরা','বাংলাদেশে সব মোবাইলের অরিজিনাল, কম্প্যাটিবল ও ইউজড পার্টস। Samsung, iPhone, Xiaomi, Realme, Oppo, Vivo, Infinix, Tecno, Symphony। '+D,{"@context":"https://schema.org","@type":"WebSite","name":SITE_NAME,"potentialAction":{"@type":"SearchAction","target":"/?q={search_term_string}#search","query-input":"required name=search_term_string"}})}
  else if(hs==='brands'){viewBrands();setMeta('সব মোবাইল ব্র্যান্ডের পার্টস | '+SITE_NAME,'Samsung, Apple iPhone, Xiaomi, Realme, Oppo, Vivo সহ '+BRANDS.length+'টি ব্র্যান্ডের মোবাইল পার্টস। '+D)}
  else if(hs==='cats'){viewCats();nav='cats';setMeta('মোবাইল পার্টস ক্যাটাগরি: ডিসপ্লে, ব্যাটারি, ক্যামেরা | '+SITE_NAME,'ডিসপ্লে, ব্যাটারি, চার্জিং পোর্ট, ক্যামেরা, মাদারবোর্ডসহ '+PARTS.length+'টি ক্যাটাগরির মোবাইল পার্টস। '+D)}
  else if(hs==='sell'){viewSell();nav='sell';setMeta('ইউজড মোবাইল পার্টস বিক্রি করুন, ফ্রি বিজ্ঞাপন | '+SITE_NAME,'পুরনো বা নষ্ট ফোনের ভালো পার্টস বিক্রি করুন। ফ্রি বিজ্ঞাপন, ক্রেতা সরাসরি ফোন করবে।')}
  else if(hs==='login'){viewLogin();nav='account';setMeta('লগইন | '+SITE_NAME,'PartsBazar BD অ্যাকাউন্টে লগইন করুন')}
  else if(hs==='register'){viewRegister();nav='account';setMeta('রেজিস্ট্রেশন | '+SITE_NAME,'PartsBazar BD তে ফ্রি অ্যাকাউন্ট খুলুন')}
  else if(hs==='account'){viewAccount();nav='account';setMeta('আমার অ্যাকাউন্ট | '+SITE_NAME,'আমার অর্ডার ও বিজ্ঞাপন')}
  else if(hs==='admin'){viewAdmin();nav='account';setMeta('অ্যাডমিন প্যানেল | '+SITE_NAME,'অ্যাডমিন')}
  else if(hs==='az'){viewAZ();setMeta('সব মোবাইল মডেল A–Z, পার্টস দাম | '+SITE_NAME,BRANDS.length+'টি ব্র্যান্ডের '+MODELS.length+'টি মোবাইল মডেলের পার্টস। Samsung, iPhone, Xiaomi, Symphony, Walton ও আরও। '+D)}
  else if(hs==='search'){viewSearch();setMeta('“'+lastQ+'” সার্চ ফলাফল | '+SITE_NAME,D)}
  else if(hs.startsWith('brand-')){const b=BRANDS.find(x=>x.slug===hs.slice(6));viewBrand(hs.slice(6));if(b)setMeta(b.name+' মোবাইল পার্টস দাম বাংলাদেশে: ডিসপ্লে, ব্যাটারি | '+SITE_NAME,b.name+' এর '+b.models.length+'টি মডেলের অরিজিনাল, কম্প্যাটিবল ও ইউজড পার্টস। '+D)}
  else if(hs.startsWith('model-')){const m=BY[hs.slice(6)];viewModel(hs.slice(6));if(m)setMeta(m.full+' পার্টস দাম: ডিসপ্লে, ব্যাটারি, ক্যামেরা | '+SITE_NAME,m.full+' এর সব পার্টস: ডিসপ্লে, ব্যাটারি, চার্জিং পোর্ট, ক্যামেরা, ব্যাক কভার। অরিজিনাল, কম্প্যাটিবল ও ইউজড। '+D)}
  else if(hs.startsWith('cat-')){const p=PBY[hs.slice(4)];viewCat(hs.slice(4));nav='cats';if(p)setMeta('মোবাইল '+p.bn+' দাম বাংলাদেশে ('+p.en+') | '+SITE_NAME,'সব মডেলের মোবাইল '+p.bn+' ('+p.en+'): অরিজিনাল, কম্প্যাটিবল ও ইউজড। '+D)}
  else if(hs.startsWith('item-')){const [a,c]=hs.slice(5).split('--');const m=BY[a],p=PBY[c];viewItem(a,c);if(m&&p){const mn=Math.min(...offers(m,p).map(o=>o.price));setMeta(m.full+' '+p.en+' Price in BD | '+p.bn+' দাম '+tk(mn)+' থেকে','অরিজিনাল '+m.full+' '+p.bn+' ('+p.en+') এর দাম বাংলাদেশে '+tk(mn)+' থেকে শুরু। নতুন, কম্প্যাটিবল ও ইউজড, ওয়ারেন্টিসহ। '+D,productLD(m,p))}}
  else if(hs.startsWith('info-')){if(!ST||!app.querySelector('.info-page'))location.href=pathFor(hs);nav=''}
  else{viewHome();nav='home'}
  document.querySelectorAll('#bnav [data-nav]').forEach(x=>x.classList.toggle('on',x.dataset.nav===nav));
  fixLinks(app);document.body.classList.toggle('is-admin',hs==='admin');
  if(hs!=='help')window.scrollTo(0,0);
  if(hs!=='search')setTimeout(()=>track('view'),60);
}
addEventListener('hashchange',()=>{if(booted)route()});
document.getElementById('smcats').innerHTML=PARTS.map(p=>`<a href="#cat-${p.k}">${p.bn}</a>`).join('');
document.getElementById('smbrands').innerHTML=BRANDS.map(b=>`<a href="#brand-${b.slug}">${esc(b.name)}</a>`).join('');
fixLinks(document);
if(ST){const q=new URLSearchParams(location.search).get('q');if(q&&location.hash==='#search')lastQ=q}
saveCart();
let booted=false;
(()=>{const q=new URLSearchParams(location.search);const pd=q.get('paid'),pf=q.get('payfail');if(pd||pf)setTimeout(()=>toast(pd?'✓ পেমেন্ট সফল হয়েছে! অর্ডার '+pd:'⚠ পেমেন্ট সম্পন্ন হয়নি। অর্ডার সেভ আছে, আমরা কল করব।'),900)})();
Promise.race([Promise.all([reloadCatalog(),api('GET','/api/me').then(r=>{ME=r.user}).catch(()=>{})]),new Promise(r=>setTimeout(r,2500))]).then(()=>{booted=true;updateAcct();route()});