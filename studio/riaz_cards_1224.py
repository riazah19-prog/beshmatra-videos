import subprocess, os, sys
root = os.path.dirname(os.path.abspath(__file__))
out = os.path.join(root, '..', 'riazah')
tmp = '/tmp/claude-0/cards'; os.makedirs(tmp, exist_ok=True)
DATE = '২৪ ডিসেম্বর ২০২৬'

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
# 1 policy rate
cards.append(dict(fn='2026-12-24_policy_rate_cut', g1='#0f8a6b', g2='#03241c', acc='#ffd45c', tagc='#03241c', soft='#c9efe2', body='#f1fffa', hs=80, bt=870,
 tag='অর্থনীতি', h1='নীতি সুদহার কমিয়ে ৯%', h2='করল বাংলাদেশ ব্যাংক',
 body_t='বুধবার মুদ্রানীতি কমিটির সভায় নীতি সুদহার (রেপো) ৯.৫% থেকে কমিয়ে ৯% করা হয়। নতুন হার কার্যকর হবে <em>৩ জানুয়ারি</em> থেকে। এসএলএফ হার ১১% থেকে কমে ১০% হয়েছে।',
 src='The Daily Star, bdnews24, The Business Standard',
 svg='''
<g transform="translate(70,40)">
 <path d="M0 110 L180 20 L360 110 Z" fill="#c9efe2" />
 <rect x="20" y="110" width="320" height="22" fill="#c9efe2" />
 <g fill="#c9efe2"><rect x="45" y="150" width="34" height="170" /><rect x="125" y="150" width="34" height="170" /><rect x="205" y="150" width="34" height="170" /><rect x="285" y="150" width="34" height="170" /></g>
 <rect x="10" y="330" width="340" height="30" fill="#c9efe2" />
 <text x="180" y="96" text-anchor="middle" font-size="42" fill="#03241c">৳</text>
</g>
<g transform="translate(500,30)">
 <rect x="0" y="0" width="190" height="120" rx="24" fill="#03241c" stroke="#c9efe2" stroke-width=5 />
 <text x="95" y="82" text-anchor="middle" font-size="64" fill="#c9efe2">৯.৫%</text>
 <path d="M95 150 L95 250" stroke="#ffd45c" stroke-width=16 stroke-linecap="round" />
 <path d="M55 225 L95 275 L135 225" stroke="#ffd45c" stroke-width=16 fill="none" stroke-linecap="round" stroke-linejoin="round" />
 <circle cx="300" cy="330" r="80" fill="#ffd45c" />
 <text x="300" y="358" text-anchor="middle" font-size="80" fill="#03241c">৯%</text>
 <rect x="20" y="300" width="160" height="70" rx="35" fill="#c9efe2" />
 <text x="100" y="347" text-anchor="middle" font-size="32" fill="#03241c">৩ জানুয়ারি</text>
</g>
'''))

# 2 PM national security
cards.append(dict(fn='2026-12-24_pm_national_security', g1='#1f5a2e', g2='#07170c', acc='#ff5a5a', tagc='#ffffff', soft='#cfe8d4', body='#f3fff5', hs=82, bt=870,
 tag='জাতীয় নিরাপত্তা', h1='জাতীয় নিরাপত্তার প্রশ্নে', h2='আপস নয়: প্রধানমন্ত্রী',
 body_t='বুধবার মিরপুর সেনানিবাসে ডিএসসিএসসির কোর্স সমাপনীতে প্রধানমন্ত্রী তারেক রহমান বলেন, বাংলাদেশ সব দেশের সঙ্গে বন্ধুত্বে বিশ্বাসী, তবে <em>শান্তি রক্ষার জন্যও শক্তির প্রয়োজন</em>।',
 src='bdnews24, Channel i, Kaler Kantho',
 svg='''
<g transform="translate(350,10)">
 <path d="M130 0 L260 50 L260 190 C260 300 180 370 130 400 C80 370 0 300 0 190 L0 50 Z" fill="#0b2a14" stroke="#cfe8d4" stroke-width=8 />
 <rect x="45" y="110" width="170" height="110" fill="#1f8a45" />
 <circle cx="120" cy="165" r="36" fill="#ff5a5a" />
 <path d="M80 280 L130 320 L180 280" stroke="#cfe8d4" stroke-width=10 fill="none" stroke-linecap="round" />
</g>
<g transform="translate(70,90)" fill="#f3fff5">
 <path d="M40 80 C70 30 140 20 190 50 C150 55 130 70 120 95 C150 95 175 110 185 135 C140 120 100 130 70 150 C70 120 55 100 40 80 Z" />
 <circle cx="175" cy="58" r="6" fill="#07170c" />
 <path d="M190 52 L225 48 L195 66 Z" fill="#ffd45c" />
 <path d="M200 70 C220 90 240 95 260 92" stroke="#7bc68f" stroke-width=6 fill="none" />
 <g fill="#7bc68f"><ellipse cx="230" cy="80" rx="14" ry="7" /><ellipse cx="250" cy="98" rx="14" ry="7" /></g>
</g>
<text x="170" y="320" text-anchor="middle" font-size="40" fill="#cfe8d4">বন্ধুত্ব</text>
<g transform="translate(700,100)">
 <rect x="0" y="0" width="200" height="200" rx="30" fill="#0b2a14" stroke="#ff5a5a" stroke-width=6 />
 <text x="100" y="125" text-anchor="middle" font-size="60" fill="#ff5a5a">শক্তি</text>
</g>
<text x="800" y="370" text-anchor="middle" font-size="34" fill="#cfe8d4">শান্তি রক্ষায়</text>
'''))

# 3 e-rickshaw fares
cards.append(dict(fn='2026-12-24_erickshaw_fare', g1='#e0702a', g2='#3a1404', acc='#fff06a', tagc='#3a1404', soft='#ffe0c8', body='#fff8f2', hs=80, bt=870,
 tag='ঢাকার যাতায়াত', h1='ঢাকায় ই-রিকশার ভাড়া ঠিক', h2='করল সরকার, সর্বনিম্ন ২০ টাকা',
 body_t='স্থানীয় সরকার প্রতিমন্ত্রী মীর শাহে আলম বুধবার জানান, প্রথম কিলোমিটারে ভাড়া ৩০ টাকা, পরের প্রতি কিলোমিটারে <em>১৫ টাকা</em>। ১৫ জানুয়ারি থেকে ধাপে ধাপে নিবন্ধন শুরু হবে।',
 src='The Daily Star, Prothom Alo, Kaler Kantho',
 svg='''
<path d="M0 380 L960 380" stroke="#ffe0c8" stroke-width=6 />
<g stroke="#ffe0c8" stroke-width=6 stroke-dasharray="40 30"><path d="M0 420 L960 420" /></g>
<g transform="translate(90,70)">
 <path d="M40 60 L300 60 L330 120 L330 250 L20 250 L20 100 Z" fill="#3a1404" />
 <path d="M30 60 C60 10 280 10 310 60 Z" fill="#fff06a" />
 <rect x="60" y="100" width="110" height="80" rx="12" fill="#ffe0c8" />
 <rect x="190" y="100" width="110" height="80" rx="12" fill="#ffe0c8" />
 <rect x="20" y="200" width="310" height="20" fill="#fff06a" />
 <circle cx="80" cy="270" r="40" fill="#1a0901" stroke="#ffe0c8" stroke-width=8 />
 <circle cx="280" cy="270" r="40" fill="#1a0901" stroke="#ffe0c8" stroke-width=8 />
 <path d="M330 150 L365 150 L365 200" stroke="#fff06a" stroke-width=10 fill="none" />
 <rect x="350" y="120" width="40" height="30" rx="6" fill="#fff06a" />
 <path d="M374 124 L362 138 L372 138 L366 148 L380 132 L370 132 Z" fill="#3a1404" />
</g>
<g transform="translate(560,40)">
 <rect x="0" y="0" width="350" height="290" rx="26" fill="#fff8f2" />
 <rect x="0" y="0" width="350" height="70" rx="26" fill="#fff06a" /><rect x="0" y="45" width="350" height="25" fill="#fff06a" />
 <text x="175" y="50" text-anchor="middle" font-size="36" fill="#3a1404">ভাড়ার তালিকা</text>
 <g font-size="34" fill="#3a1404">
  <text x="30" y="130">সর্বনিম্ন</text><text x="320" y="130" text-anchor="end">২০ ৳</text>
  <text x="30" y="195">প্রথম কিমি</text><text x="320" y="195" text-anchor="end">৩০ ৳</text>
  <text x="30" y="260">পরের প্রতি কিমি</text><text x="320" y="260" text-anchor="end">১৫ ৳</text>
 </g>
</g>
'''))

# 4 RMG wage loans
cards.append(dict(fn='2026-12-24_rmg_wage_loan', g1='#2d4fa8', g2='#0a1433', acc='#ffb347', tagc='#0a1433', soft='#d3defa', body='#f4f7ff', hs=76, bt=870,
 tag='পোশাকশিল্প', h1='শ্রমিকের দুই মাসের মজুরি', h2='দিতে কারখানাকে বিশেষ ঋণ',
 body_t='বাংলাদেশ ব্যাংকের নতুন প্রজ্ঞাপন অনুযায়ী রপ্তানিমুখী পোশাক কারখানা ডিসেম্বর-জানুয়ারি বা জানুয়ারি-ফেব্রুয়ারির মজুরির জন্য ঋণ পাবে। টাকা যাবে <em>সরাসরি শ্রমিকের হিসাবে</em>, শোধ ১৮ মাসে।',
 src='The Business Standard, The Daily Star, Daily Sun',
 svg='''
<g transform="translate(60,60)">
 <path d="M0 340 L0 140 L90 80 L90 140 L180 80 L180 140 L270 80 L270 140 L360 80 L360 340 Z" fill="#d3defa" />
 <rect x="300" y="0" width="40" height="120" fill="#d3defa" />
 <g fill="#2d4fa8"><rect x="40" y="200" width="60" height="50" rx="6" /><rect x="150" y="200" width="60" height="50" rx="6" /><rect x="260" y="200" width="60" height="50" rx="6" /></g>
 <rect x="140" y="275" width="80" height="65" fill="#0a1433" />
</g>
<g transform="translate(470,90)">
 <path d="M60 0 L120 0 L180 40 L150 90 L130 75 L130 220 L50 220 L50 75 L30 90 L0 40 Z" fill="#ffb347" />
 <path d="M70 0 C80 25 100 25 110 0" stroke="#0a1433" stroke-width=6 fill="none" />
</g>
<g transform="translate(690,90)">
 <rect x="0" y="0" width="220" height="140" rx="22" fill="#f4f7ff" />
 <text x="110" y="62" text-anchor="middle" font-size="34" fill="#0a1433">২ মাসের</text>
 <text x="110" y="112" text-anchor="middle" font-size="34" fill="#2d4fa8">মজুরি</text>
 <circle cx="110" cy="260" r="70" fill="#ffb347" />
 <text x="110" y="285" text-anchor="middle" font-size="72" fill="#0a1433">৳</text>
</g>
<path d="M660 330 L600 330" stroke="#ffb347" stroke-width=8 stroke-dasharray="14 10" />
'''))

# 5 World Bank
cards.append(dict(fn='2026-12-24_worldbank_378m', g1='#6a2c91', g2='#1a0828', acc='#5ee0d0', tagc='#1a0828', soft='#e4d3f2', body='#faf5ff', hs=74, bt=870,
 tag='উন্নয়ন সহযোগিতা', h1='স্বাস্থ্য-ডিজিটালে বিশ্বব্যাংকের', h2='৩৭৮ মিলিয়ন ডলার',
 body_t='‘ওয়ান হেলথ’ প্রকল্পে ২১৮ মিলিয়ন এবং ব্রডব্যান্ড ও ডিজিটাল সেবার ‘ডিস্টার’ প্রকল্পে ১৬০ মিলিয়ন ডলার অনুমোদন দিয়েছে বিশ্বব্যাংক। এটি ঋণ, শোধের মেয়াদ <em>২৫ বছর</em>, ৫ বছর গ্রেস পিরিয়ড।',
 src='The Daily Star, The Business Standard, Dhaka Tribune',
 svg='''
<g transform="translate(330,30)">
 <circle cx="150" cy="190" r="170" fill="#1a0828" stroke="#e4d3f2" stroke-width=6 />
 <ellipse cx="150" cy="190" rx="75" ry="170" fill="none" stroke="#e4d3f2" stroke-width=4 />
 <path d="M-20 190 L320 190 M10 110 L290 110 M10 270 L290 270" stroke="#e4d3f2" stroke-width=4 />
 <rect x="80" y="150" width="140" height="80" rx="18" fill="#5ee0d0" />
 <text x="150" y="207" text-anchor="middle" font-size="44" fill="#1a0828">$৩৭৮</text>
</g>
<g transform="translate(60,80)">
 <rect x="0" y="0" width="210" height="210" rx="30" fill="#faf5ff" />
 <rect x="80" y="40" width="50" height="130" rx="8" fill="#e0457b" />
 <rect x="40" y="80" width="130" height="50" rx="8" fill="#e0457b" />
 <text x="105" y="270" text-anchor="middle" font-size="34" fill="#e4d3f2">২১৮ মিলিয়ন</text>
</g>
<g transform="translate(690,80)">
 <rect x="0" y="0" width="210" height="210" rx="30" fill="#faf5ff" />
 <circle cx="105" cy="150" r="14" fill="#6a2c91" />
 <g fill="none" stroke="#6a2c91" stroke-width=12 stroke-linecap="round">
  <path d="M70 115 A50 50 0 0 1 140 115" /><path d="M45 85 A85 85 0 0 1 165 85" />
 </g>
 <text x="105" y="270" text-anchor="middle" font-size="34" fill="#e4d3f2">১৬০ মিলিয়ন</text>
</g>
'''))

which = sys.argv[1:] or [c['fn'] for c in cards]
for c in cards:
    if c['fn'] not in which: continue
    c['date'] = DATE
    h = os.path.join(tmp, c['fn'] + '.html')
    open(h, 'w').write(TPL % c)
    subprocess.run(['python3', os.path.join(root, 'card.py'), h, os.path.join(out, c['fn'] + '.jpg')], check=True)
    print('ok', c['fn'])
