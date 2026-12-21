import subprocess, os, sys
root = os.path.dirname(os.path.abspath(__file__))
out = os.path.join(root, '..', 'riazah')
tmp = '/tmp/claude-0/cards'; os.makedirs(tmp, exist_ok=True)
DATE = '২১ ডিসেম্বর ২০২৬'

TPL = """<!doctype html><html><head><meta charset="utf-8"><style>/*FONTS*/
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1350px;overflow:hidden;font-family:'Hind Siliguri','Baloo Da 2',sans-serif;font-weight:700;
background:radial-gradient(circle at 25%% 15%%,%(g1)s,%(g2)s 70%%);color:#fff;position:relative}
.top{position:absolute;top:60px;left:60px;right:60px;display:flex;justify-content:space-between;align-items:center}
.tag{background:%(acc)s;color:%(tagc)s;font-size:38px;padding:14px 32px 8px;border-radius:44px}
.date{font-size:34px;color:%(soft)s}
.art{position:absolute;top:180px;left:60px;width:960px;height:440px}
.h{position:absolute;top:640px;left:60px;right:50px;font-family:'Baloo Da 2','Hind Siliguri';font-size:%(hs)spx;line-height:1.2}
.h span{color:%(acc)s;display:block}
.b{position:absolute;top:%(bt)spx;left:60px;right:60px;font-size:37px;line-height:1.5;color:%(body)s}
.b em{font-style:normal;color:%(acc)s}
.line{position:absolute;top:1180px;left:60px;right:60px;height:3px;background:%(soft)s;opacity:.35}
.src{position:absolute;top:1235px;left:60px;font-size:29px;color:%(soft)s;max-width:680px;line-height:1.3}
.brand{position:absolute;top:1208px;right:60px;background:%(acc)s;color:%(tagc)s;font-family:'Baloo Da 2';font-size:42px;padding:18px 36px 12px;border-radius:48px}
</style></head><body>
<div class="top"><div class="tag">%(tag)s</div><div class="date">%(date)s</div></div>
<svg class="art" viewBox="0 0 960 440" xmlns="http://www.w3.org/2000/svg" font-family="Hind Siliguri" font-weight="700">%(svg)s</svg>
<div class="h">%(h1)s<span>%(h2)s</span></div>
<div class="b">%(body_t)s</div>
<div class="line"></div>
<div class="src">সূত্র: %(src)s</div>
<div class="brand">Riaz Ah</div>
</body></html>"""

cards = []


# 1 cyber alert
cards.append(dict(fn='2026-12-21_banks_cyber_alert', g1='#4a2a8c', g2='#150b33', acc='#4be3d0', tagc='#150b33', soft='#d5c9f5', body='#f5f1ff', hs=84, bt=870,
 tag='ব্যাংক ও প্রযুক্তি', h1='সাইবার হামলার শঙ্কায়', h2='কয়েক ব্যাংকের সেবা সীমিত',
 body_t='সতর্কতা পেয়ে সোনালী ব্যাংক, সিটি ব্যাংকসহ কয়েকটি ব্যাংক কিছু ডিজিটাল সেবা সাময়িক বন্ধ রাখে। ইসলামী ব্যাংক বলছে, তাদের সেবা এখন স্বাভাবিক। সোনালী ব্যাংকের এমডি বলেছেন, <em>গ্রাহকের টাকা নিরাপদ</em>, সেবা ধাপে ধাপে ফিরছে।',
 src='The Daily Star, Dhaka Tribune, bdnews24',
 svg='''
<g transform="translate(110,10)">
 <rect x="0" y="0" width="230" height="420" rx="34" fill="#0c0620" />
 <rect x="14" y="16" width="202" height="388" rx="22" fill="#f5f1ff" />
 <rect x="80" y="26" width="70" height="12" rx="6" fill="#0c0620" />
 <circle cx="115" cy="130" r="56" fill="#4a2a8c" />
 <text x="115" y="152" text-anchor="middle" font-size="64" fill="#4be3d0">৳</text>
 <rect x="40" y="215" width="150" height="18" rx="9" fill="#d5c9f5" /><rect x="40" y="248" width="110" height="18" rx="9" fill="#d5c9f5" />
 <rect x="40" y="310" width="150" height="54" rx="27" fill="#ffb4a2" />
 <text x="115" y="347" text-anchor="middle" font-size="28" fill="#5a1020">সাময়িক বন্ধ</text>
</g>
<path d="M360 220 L470 220" stroke="#d5c9f5" stroke-width=8 stroke-dasharray="18 14" />
<g transform="translate(490,20)">
 <path d="M190 0 L370 60 L370 190 C370 300 290 370 190 405 C90 370 10 300 10 190 L10 60 Z" fill="#4be3d0" />
 <path d="M190 34 L338 84 L338 190 C338 280 272 338 190 368 C108 338 42 280 42 190 L42 84 Z" fill="#150b33" />
 <path d="M140 180 L140 145 C140 78 240 78 240 145 L240 180" stroke="#4be3d0" stroke-width=20 fill="none" />
 <rect x="112" y="178" width="156" height="116" rx="18" fill="#4be3d0" />
 <circle cx="190" cy="226" r="16" fill="#150b33" /><rect x="183" y="230" width="14" height="38" rx="6" fill="#150b33" />
</g>
<g fill="#d5c9f5" font-size="30" opacity=".6"><text x="0" y="90">১০১</text><text x="20" y="250">০১</text><text x="0" y="390">১১০</text><text x="890" y="80">০১১</text><text x="900" y="400">১০</text></g>
'''))

# 2 UP polls
cards.append(dict(fn='2026-12-21_up_polls_no_cancel', g1='#a83a1c', g2='#3a0f08', acc='#ffd98a', tagc='#3a0f08', soft='#f7d3c4', body='#fff5ef', hs=78, bt=870,
 tag='নির্বাচন', h1='পুরো ইউপি ভোট বাতিলের', h2='পরিকল্পনা নেই: সিইসি',
 body_t='রাষ্ট্রপতির সঙ্গে বৈঠকের পর রোববার সিইসি এ কথা বলেন। প্রথম ধাপের ভোট <em>২১ জানুয়ারি</em>, এক হাজারের বেশি ইউনিয়নে। মনোনয়নপত্র জমার শেষ দিন ২৪ ডিসেম্বর। রাষ্ট্রপতি অবাধ ও সুষ্ঠু ভোটের আহ্বান জানান।',
 src='Dhaka Tribune, The Business Standard, The Daily Star, BSS',
 svg='''
<g transform="translate(60,0)">
 <g transform="translate(0,24) rotate(-8 230 90)"><rect x="150" y="0" width="170" height="210" rx="10" fill="#fff" />
 <circle cx="190" cy="45" r="14" fill="#a83a1c" /><rect x="216" y="38" width="80" height="14" rx="7" fill="#f7d3c4" />
 <circle cx="190" cy="90" r="14" fill="#f7d3c4" /><rect x="216" y="83" width="80" height="14" rx="7" fill="#f7d3c4" /></g>
 <path d="M40 170 L430 170 L470 220 L0 220 Z" fill="#ffd98a" />
 <rect x="130" y="184" width="210" height="18" rx="9" fill="#3a0f08" />
 <rect x="0" y="220" width="470" height="200" rx="12" fill="#ffecc4" />
 <text x="235" y="345" text-anchor="middle" font-size="64" fill="#a83a1c">ব্যালট</text>
</g>
<g transform="translate(610,40)">
 <rect x="0" y="0" width="310" height="340" rx="28" fill="#fff" />
 <path d="M28 0 L282 0 A28 28 0 0 1 310 28 L310 90 L0 90 L0 28 A28 28 0 0 1 28 0 Z" fill="#ffd98a" />
 <text x="155" y="62" text-anchor="middle" font-size="44" fill="#3a0f08">জানুয়ারি</text>
 <text x="155" y="235" text-anchor="middle" font-size="140" fill="#3a0f08">২১</text>
 <text x="155" y="305" text-anchor="middle" font-size="36" fill="#a83a1c">প্রথম ধাপ</text>
</g>
'''))

# 3 medical admission
cards.append(dict(fn='2026-12-21_medical_admission_result', g1='#1483b8', g2='#06293f', acc='#ffe66d', tagc='#06293f', soft='#c6e6f5', body='#f0faff', hs=86, bt=870,
 tag='শিক্ষা ও স্বাস্থ্য', h1='মেডিকেল ভর্তি পরীক্ষায়', h2='পাস ৪৩ হাজার ৬০৭ জন',
 body_t='২০২৬-২৭ শিক্ষাবর্ষে সরকারি ও বেসরকারি মেডিকেল ও ডেন্টাল কলেজে ভর্তির এই ফল রোববার বিকেলে ঘোষণা করেন স্বাস্থ্যমন্ত্রী। পাসের হার <em>প্রায় ৪৭ শতাংশ</em>।',
 src='bdnews24, Dhaka Tribune',
 svg='''
<g transform="translate(70,20)">
 <rect x="0" y="30" width="300" height="380" rx="22" fill="#ffe66d" />
 <rect x="22" y="58" width="256" height="330" rx="10" fill="#fff" />
 <rect x="90" y="8" width="120" height="56" rx="16" fill="#06293f" />
 <g fill="#c6e6f5"><rect x="90" y="110" width="160" height="18" rx="9" /><rect x="90" y="170" width="130" height="18" rx="9" /><rect x="90" y="230" width="160" height="18" rx="9" /><rect x="90" y="290" width="110" height="18" rx="9" /></g>
 <g stroke="#1fa06a" stroke-width=9 fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M44 118 L55 130 L74 106" /><path d="M44 178 L55 190 L74 166" /><path d="M44 238 L55 250 L74 226" /><path d="M44 298 L55 310 L74 286" /></g>
</g>
<g fill="none" stroke="#f0faff" stroke-width=16 stroke-linecap="round">
 <path d="M470 50 L470 150 C470 250 610 250 610 150 L610 50" />
 <path d="M540 226 L540 300 C540 410 730 410 730 300 L730 240" />
</g>
<circle cx="470" cy="42" r="16" fill="#ffe66d" /><circle cx="610" cy="42" r="16" fill="#ffe66d" />
<circle cx="730" cy="200" r="46" fill="#ffe66d" /><circle cx="730" cy="200" r="24" fill="#06293f" />
<g transform="translate(810,40)"><rect x="45" y="0" width="50" height="140" rx="8" fill="#ff6b6b" /><rect x="0" y="45" width="140" height="50" rx="8" fill="#ff6b6b" /></g>
<text x="865" y="350" text-anchor="middle" font-size="64" fill="#ffe66d">৪৭%</text>
<text x="865" y="396" text-anchor="middle" font-size="30" fill="#c6e6f5">পাসের হার</text>
'''))

# 4 e-parliament
cards.append(dict(fn='2026-12-21_e_parliament', g1='#37474f', g2='#10181c', acc='#ffa94d', tagc='#10181c', soft='#cfd8dc', body='#f4f8fa', hs=86, bt=870,
 tag='জাতীয় সংসদ', h1='কাগজ ছাড়াই চলবে সংসদ,', h2='লক্ষ্য ২০৩০ সাল',
 body_t='ই-পার্লামেন্ট প্রকল্প <em>২৬ মার্চ ২০২৭</em> চালুর পরিকল্পনা নেওয়া হয়েছে। সম্ভাব্য ব্যয় ৯৪২ কোটি ৮৯ লাখ টাকা। ৩০ ডিসেম্বরের মধ্যে চূড়ান্ত প্রস্তাব যাবে পরিকল্পনা মন্ত্রণালয়ে।',
 src='The Business Standard, BSS',
 svg='''
<g transform="translate(20,40)">
 <g transform="rotate(-6 130 200)"><rect x="20" y="60" width="210" height="270" rx="8" fill="#90a4ae" /></g>
 <g transform="rotate(4 130 200)"><rect x="20" y="50" width="210" height="270" rx="8" fill="#b0bec5" /></g>
 <rect x="20" y="40" width="210" height="280" rx="8" fill="#fff" />
 <g fill="#cfd8dc"><rect x="46" y="76" width="158" height="16" rx="8" /><rect x="46" y="112" width="130" height="16" rx="8" /><rect x="46" y="148" width="158" height="16" rx="8" /><rect x="46" y="184" width="100" height="16" rx="8" /><rect x="46" y="220" width="150" height="16" rx="8" /></g>
 <text x="125" y="376" text-anchor="middle" font-size="34" fill="#cfd8dc">কাগজ</text>
</g>
<path d="M285 200 L355 200" stroke="#ffa94d" stroke-width=14 stroke-linecap="round" /><path d="M350 168 L395 200 L350 232 Z" fill="#ffa94d" />
<g transform="translate(420,20)">
 <rect x="0" y="0" width="520" height="320" rx="24" fill="#0a0f12" />
 <rect x="18" y="18" width="484" height="284" rx="12" fill="#ffe8cc" />
 <path d="M150 90 L260 48 L370 90 Z" fill="#ffa94d" />
 <rect x="130" y="90" width="260" height="20" fill="#37474f" />
 <g fill="#37474f"><rect x="150" y="118" width="26" height="74" /><rect x="206" y="118" width="26" height="74" /><rect x="288" y="118" width="26" height="74" /><rect x="344" y="118" width="26" height="74" /></g>
 <rect x="120" y="196" width="280" height="18" fill="#ffa94d" />
 <rect x="80" y="236" width="160" height="46" rx="23" fill="#2b8a3e" /><text x="160" y="269" text-anchor="middle" font-size="28" fill="#fff">হ্যাঁ</text>
 <rect x="280" y="236" width="160" height="46" rx="23" fill="#c92a2a" /><text x="360" y="269" text-anchor="middle" font-size="28" fill="#fff">না</text>
 <path d="M-20 340 L540 340 L510 374 L10 374 Z" fill="#90a4ae" />
</g>
'''))

# 5 women village police
cards.append(dict(fn='2026-12-21_women_village_police', g1='#a3245f', g2='#380b22', acc='#b8f26b', tagc='#26071a', soft='#f5cfe0', body='#fff2f8', hs=82, bt=870,
 tag='স্থানীয় সরকার', h1='ইউনিয়ন পরিষদে আসছেন', h2='৯,১৭৬ নারী গ্রাম পুলিশ',
 body_t='দেশের ৪ হাজার ৫৮৮টি ইউনিয়নের প্রতিটিতে <em>আরও দুজন নারী</em> গ্রাম পুলিশ নিয়োগের নির্দেশ দিয়েছে স্থানীয় সরকার বিভাগ। এখন প্রতি ইউনিয়নে আছেন ১০ জন গ্রাম পুলিশ।',
 src='BSS, কালের কণ্ঠ, কালবেলা',
 svg='''
<ellipse cx="480" cy="425" rx="480" ry="50" fill="#26071a" opacity=".6" />
<g transform="translate(40,130)">
 <path d="M-20 90 L150 0 L320 90 Z" fill="#b8f26b" />
 <rect x="10" y="90" width="280" height="190" fill="#fff2f8" />
 <rect x="50" y="102" width="200" height="44" rx="6" fill="#a3245f" /><text x="150" y="134" text-anchor="middle" font-size="26" fill="#fff">ইউনিয়ন পরিষদ</text>
 <rect x="120" y="170" width="60" height="110" fill="#380b22" /><rect x="40" y="175" width="54" height="50" fill="#f5cfe0" /><rect x="206" y="175" width="54" height="50" fill="#f5cfe0" />
</g>
<g id="w" transform="translate(410,60)">
 <path d="M40 90 C40 10 180 10 180 90 L190 170 L30 170 Z" fill="#26071a" />
 <circle cx="110" cy="100" r="52" fill="#e0a986" />
 <path d="M50 78 C60 25 160 25 170 78 Z" fill="#2f6fb0" /><rect x="44" y="72" width="132" height="16" rx="8" fill="#1d4a78" /><circle cx="110" cy="56" r="10" fill="#b8f26b" />
 <path d="M10 360 L10 230 C10 180 50 165 110 165 C170 165 210 180 210 230 L210 360 Z" fill="#2f6fb0" />
 <path d="M85 165 L110 200 L135 165 Z" fill="#e0a986" />
 <rect x="10" y="310" width="200" height="22" fill="#1d4a78" /><rect x="96" y="306" width="28" height="30" rx="4" fill="#b8f26b" />
 <rect x="140" y="225" width="44" height="28" rx="5" fill="#b8f26b" />
</g>
<g transform="translate(680,60)">
 <path d="M40 90 C40 10 180 10 180 90 L190 170 L30 170 Z" fill="#26071a" />
 <circle cx="110" cy="100" r="52" fill="#b97a56" />
 <path d="M50 78 C60 25 160 25 170 78 Z" fill="#2f6fb0" /><rect x="44" y="72" width="132" height="16" rx="8" fill="#1d4a78" /><circle cx="110" cy="56" r="10" fill="#b8f26b" />
 <path d="M10 360 L10 230 C10 180 50 165 110 165 C170 165 210 180 210 230 L210 360 Z" fill="#2f6fb0" />
 <path d="M85 165 L110 200 L135 165 Z" fill="#b97a56" />
 <rect x="10" y="310" width="200" height="22" fill="#1d4a78" /><rect x="96" y="306" width="28" height="30" rx="4" fill="#b8f26b" />
 <rect x="140" y="225" width="44" height="28" rx="5" fill="#b8f26b" />
</g>
<text x="925" y="80" text-anchor="middle" font-size="60" fill="#b8f26b">+২</text>
'''))

which = sys.argv[1:] or [c['fn'] for c in cards]
for c in cards:
    if c['fn'] not in which: continue
    c['date'] = DATE
    h = os.path.join(tmp, c['fn'] + '.html')
    open(h, 'w').write(TPL % c)
    subprocess.run(['python3', os.path.join(root, 'card.py'), h, os.path.join(out, c['fn'] + '.jpg')], check=True)
    print('ok', c['fn'])
