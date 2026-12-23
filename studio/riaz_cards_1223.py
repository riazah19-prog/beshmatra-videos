import subprocess, os, sys
root = os.path.dirname(os.path.abspath(__file__))
out = os.path.join(root, '..', 'riazah')
tmp = '/tmp/claude-0/cards'; os.makedirs(tmp, exist_ok=True)
DATE = '২৩ ডিসেম্বর ২০২৬'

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
# 1 spectrum
cards.append(dict(fn='2026-12-23_spectrum_auction', g1='#3a7bd5', g2='#0a1f45', acc='#ffcf4a', tagc='#0a1f45', soft='#cfe0fb', body='#f2f7ff', hs=80, bt=870,
 tag='টেলিকম', h1='রবি-বাংলালিংক কিনল ৪.৪', h2='মেগাহার্টজ, অর্ধেক অবিক্রীত',
 body_t='সোমবার বিটিআরসির নিলামে ৯০০ মেগাহার্টজ ব্যান্ডের ৮.৪ মেগাহার্টজ তোলা হয়। রবি নেয় ৩.৪ ও বাংলালিংক ১ মেগাহার্টজ, মোট দাম <em>প্রায় ২৫৬ কোটি টাকা</em>। বাকি ৪ মেগাহার্টজ বিক্রি হয়নি।',
 src='The Daily Star, bdnews24, The Financial Express',
 svg='''
<g transform="translate(90,20)">
 <rect x="110" y="120" width="20" height="280" fill="#cfe0fb" />
 <path d="M120 120 L40 400 M120 120 L200 400" stroke="#cfe0fb" stroke-width=10 fill="none" />
 <path d="M70 290 L170 290 M90 220 L150 220" stroke="#cfe0fb" stroke-width=8 />
 <circle cx="120" cy="110" r="22" fill="#ffcf4a" />
 <g fill="none" stroke="#ffcf4a" stroke-width=9 stroke-linecap="round">
  <path d="M70 60 A70 70 0 0 0 70 160" /><path d="M170 60 A70 70 0 0 1 170 160" />
  <path d="M35 25 A120 120 0 0 0 35 195" /><path d="M205 25 A120 120 0 0 1 205 195" />
 </g>
</g>
<g transform="translate(420,60)">
 <text x="0" y="40" font-size="34" fill="#cfe0fb">মোট ৮.৪ মেগাহার্টজ</text>
 <rect x="0" y="70" width="480" height="90" rx="20" fill="#0a1f45" stroke="#cfe0fb" stroke-width=4 />
 <rect x="8" y="78" width="243" height="74" rx="14" fill="#ffcf4a" />
 <text x="130" y="128" text-anchor="middle" font-size="38" fill="#0a1f45">বিক্রি ৪.৪</text>
 <text x="365" y="128" text-anchor="middle" font-size="38" fill="#cfe0fb">বাকি ৪</text>
 <g transform="translate(0,200)">
  <rect x="0" y="0" width="225" height="110" rx="20" fill="#f2f7ff" />
  <text x="112" y="48" text-anchor="middle" font-size="32" fill="#0a1f45">রবি</text>
  <text x="112" y="92" text-anchor="middle" font-size="34" fill="#3a7bd5">৩.৪</text>
  <rect x="255" y="0" width="225" height="110" rx="20" fill="#f2f7ff" />
  <text x="367" y="48" text-anchor="middle" font-size="32" fill="#0a1f45">বাংলালিংক</text>
  <text x="367" y="92" text-anchor="middle" font-size="34" fill="#3a7bd5">১</text>
 </g>
</g>
'''))

# 2 cyberattack
cards.append(dict(fn='2026-12-23_bank_cyber_loss', g1='#1f2a38', g2='#05080d', acc='#3ee6a8', tagc='#05080d', soft='#bcd0e0', body='#eef6fb', hs=78, bt=870,
 tag='ব্যাংক ও সাইবার', h1='সাইবার হামলায় তিন ব্যাংক', h2='থেকে খোয়া ৪৮ লাখ টাকা',
 body_t='মঙ্গলবার আইসিটি মন্ত্রী ফকির মাহবুব আনাম এ তথ্য দিয়ে বলেন, টাকা দেশেই আছে। ক্ষতি যাচাইয়ে <em>১২টি ব্যাংকে</em> দল পাঠিয়েছে বাংলাদেশ ব্যাংক। গ্রাহকদের পিন বা ওটিপি কাউকে না দিতে বলা হয়েছে।',
 src='The Business Standard, The Daily Star, Dhaka Tribune',
 svg='''
<g transform="translate(60,40)">
 <path d="M0 110 L180 20 L360 110 Z" fill="#bcd0e0" />
 <rect x="20" y="110" width="320" height="22" fill="#bcd0e0" />
 <g fill="#bcd0e0"><rect x="45" y="150" width="34" height="170" /><rect x="125" y="150" width="34" height="170" /><rect x="205" y="150" width="34" height="170" /><rect x="285" y="150" width="34" height="170" /></g>
 <rect x="10" y="330" width="340" height="30" fill="#bcd0e0" />
 <text x="180" y="96" text-anchor="middle" font-size="40" fill="#05080d">৳</text>
</g>
<g transform="translate(470,40)">
 <rect x="0" y="0" width="420" height="300" rx="22" fill="#0d1622" stroke="#3ee6a8" stroke-width=5 />
 <g font-size="30" fill="#3ee6a8" font-family="monospace">
  <text x="30" y="60">0101 1100 0110 1001</text>
 </g>
 <rect x="150" y="150" width="120" height="100" rx="14" fill="#3ee6a8" />
 <path d="M175 150 L175 120 C175 85 245 85 245 120 L245 150" stroke="#3ee6a8" stroke-width=14 fill="none" />
 <circle cx="210" cy="190" r="13" fill="#05080d" />
 <rect x="204" y="195" width="12" height="32" fill="#05080d" />
</g>
<g transform="translate(560,360)">
 <rect x="0" y="0" width="240" height="70" rx="35" fill="#3ee6a8" />
 <text x="120" y="48" text-anchor="middle" font-size="34" fill="#05080d">পিন গোপন রাখুন</text>
</g>
'''))

# 3 caretaker draft
cards.append(dict(fn='2026-12-23_caretaker_search_panel', g1='#7a4b16', g2='#24150a', acc='#ffd38a', tagc='#24150a', soft='#f1dcbf', body='#fff8ee', hs=76, bt=870,
 tag='সংবিধান সংশোধন', h1='তত্ত্বাবধায়ক সরকারপ্রধান বাছাই', h2='৭ সদস্যের কমিটির প্রস্তাব',
 body_t='সংবিধান সংশোধনে বিশেষ সংসদীয় কমিটির খসড়ায় স্পিকারের নেতৃত্বে সাত সদস্যের বাছাই কমিটির কথা বলা হয়েছে। <em>চূড়ান্ত সিদ্ধান্ত হয়নি</em>, এ মাসেই খসড়া চূড়ান্ত করার লক্ষ্য।',
 src='The Daily Star, Ajker Patrika',
 svg='''
<g transform="translate(320,40)">
 <path d="M0 360 L320 360 L320 330 L0 330 Z" fill="#f1dcbf" />
 <path d="M-20 120 L160 20 L340 120 Z" fill="#ffd38a" />
 <rect x="0" y="120" width="320" height="20" fill="#ffd38a" />
 <g fill="#f1dcbf"><rect x="25" y="155" width="30" height="165" /><rect x="95" y="155" width="30" height="165" /><rect x="195" y="155" width="30" height="165" /><rect x="265" y="155" width="30" height="165" /></g>
 <circle cx="160" cy="90" r="16" fill="#24150a" />
</g>
<g fill="#fff8ee">
 <g transform="translate(60,250)"><circle cx="30" cy="0" r="24" /><rect x="0" y="30" width="60" height="80" rx="24" /></g>
 <g transform="translate(160,200)"><circle cx="30" cy="0" r="24" /><rect x="0" y="30" width="60" height="80" rx="24" /></g>
 <g transform="translate(60,80)"><circle cx="30" cy="0" r="24" /><rect x="0" y="30" width="60" height="80" rx="24" /></g>
 <g transform="translate(700,200)"><circle cx="30" cy="0" r="24" /><rect x="0" y="30" width="60" height="80" rx="24" /></g>
 <g transform="translate(800,250)"><circle cx="30" cy="0" r="24" /><rect x="0" y="30" width="60" height="80" rx="24" /></g>
 <g transform="translate(800,80)"><circle cx="30" cy="0" r="24" /><rect x="0" y="30" width="60" height="80" rx="24" /></g>
</g>
<g transform="translate(430,190)">
 <circle cx="50" cy="50" r="58" fill="#24150a" stroke="#ffd38a" stroke-width=8 />
 <text x="50" y="76" text-anchor="middle" font-size="72" fill="#ffd38a">৭</text>
</g>
<text x="480" y="430" text-anchor="middle" font-size="32" fill="#ffd38a">খসড়া প্রস্তাব</text>
'''))

# 4 drone
cards.append(dict(fn='2026-12-23_darshana_drone', g1='#226b5a', g2='#071c17', acc='#ff8a5c', tagc='#071c17', soft='#c6e6dc', body='#f0fbf7', hs=80, bt=870,
 tag='সীমান্ত', h1='দর্শনা সীমান্তে ড্রোন দেখে', h2='তিন রাউন্ড গুলি বিজিবির',
 body_t='সোমবার রাতে চুয়াডাঙ্গার দর্শনা সীমান্তে বাংলাদেশের আকাশসীমায় একটি ড্রোন দেখা যায়। বিজিবি জানায়, গুলির পর ড্রোনটি ভারতের দিকে ফিরে যায়। সীমান্তে <em>টহল ও নজরদারি</em> বাড়ানো হয়েছে।',
 src='Prothom Alo, Dhaka Tribune, The Daily Star, TBS',
 svg='''
<circle cx="840" cy="70" r="46" fill="#f0fbf7" opacity=".9" />
<circle cx="858" cy="58" r="40" fill="#226b5a" />
<g fill="#f0fbf7" opacity=".6"><circle cx="120" cy="60" r="4" /><circle cx="300" cy="30" r="3" /><circle cx="650" cy="40" r="4" /><circle cx="560" cy="110" r="3" /></g>
<g transform="translate(330,60)">
 <rect x="80" y="50" width="140" height="56" rx="20" fill="#c6e6dc" />
 <circle cx="150" cy="78" r="14" fill="#ff8a5c" />
 <path d="M80 70 L10 40 M220 70 L290 40 M80 90 L10 120 M220 90 L290 120" stroke="#c6e6dc" stroke-width=10 stroke-linecap="round" />
 <g fill="#ff8a5c"><ellipse cx="10" cy="40" rx="48" ry="8" /><ellipse cx="290" cy="40" rx="48" ry="8" /><ellipse cx="10" cy="120" rx="48" ry="8" /><ellipse cx="290" cy="120" rx="48" ry="8" /></g>
</g>
<path d="M0 360 C200 330 300 380 480 350 C660 320 760 370 960 345 L960 440 L0 440 Z" fill="#0d2e26" />
<g stroke="#c6e6dc" stroke-width=6 stroke-dasharray="20 14"><path d="M480 250 L480 440" /></g>
<g transform="translate(455,215)"><rect x="0" y="0" width="50" height="40" rx="6" fill="#ff8a5c" /><text x="25" y="31" text-anchor="middle" font-size="24" fill="#071c17">৭৭</text></g>
<g fill="#c6e6dc">
 <path d="M80 360 L110 290 L140 360 Z" /><path d="M150 360 L185 270 L220 360 Z" /><path d="M740 360 L775 280 L810 360 Z" /><path d="M830 360 L860 300 L890 360 Z" />
</g>
<text x="250" y="420" text-anchor="middle" font-size="30" fill="#c6e6dc">বাংলাদেশ</text>
<text x="710" y="420" text-anchor="middle" font-size="30" fill="#c6e6dc">ভারত</text>
'''))

# 5 travel document
cards.append(dict(fn='2026-12-23_hasina_travel_document', g1='#5b3a8c', g2='#160c26', acc='#ffc857', tagc='#160c26', soft='#ddd0f2', body='#f8f4ff', hs=74, bt=870,
 tag='বাংলাদেশ-ভারত', h1='হাসিনাকে ট্রাভেল ডকুমেন্ট', h2='নিতে হবে বাংলাদেশ থেকে: ভারত',
 body_t='মঙ্গলবার দিল্লিতে ভারতের পররাষ্ট্র মন্ত্রণালয়ের মুখপাত্র রণধীর জয়সওয়াল এ কথা বলেন। প্রত্যর্পণ প্রসঙ্গে তিনি জানান, এটি <em>আইনি বিষয়</em>, ভারতের আগের অবস্থান বদলায়নি।',
 src='The Daily Star, The Business Standard, Daily Sun',
 svg='''
<g transform="translate(110,30) rotate(-6)">
 <rect x="0" y="0" width="260" height="360" rx="22" fill="#2b1a47" stroke="#ffc857" stroke-width=6 />
 <circle cx="130" cy="150" r="70" fill="none" stroke="#ffc857" stroke-width=6 />
 <ellipse cx="130" cy="150" rx="30" ry="70" fill="none" stroke="#ffc857" stroke-width=4 />
 <path d="M60 150 L200 150" stroke="#ffc857" stroke-width=4 />
 <text x="130" y="290" text-anchor="middle" font-size="34" fill="#ffc857">ট্রাভেল</text>
 <text x="130" y="330" text-anchor="middle" font-size="34" fill="#ffc857">ডকুমেন্ট</text>
</g>
<path d="M420 210 L560 210" stroke="#ddd0f2" stroke-width=8 stroke-dasharray="18 12" />
<path d="M560 190 L590 210 L560 230 Z" fill="#ddd0f2" />
<g transform="translate(620,40)">
 <rect x="0" y="0" width="280" height="340" rx="18" fill="#f8f4ff" />
 <rect x="0" y="0" width="280" height="64" rx="18" fill="#ffc857" /><rect x="0" y="44" width="280" height="20" fill="#ffc857" />
 <text x="140" y="44" text-anchor="middle" font-size="30" fill="#160c26">আবেদন</text>
 <g fill="#ddd0f2"><rect x="30" y="100" width="220" height="18" rx="9" /><rect x="30" y="145" width="170" height="18" rx="9" /><rect x="30" y="190" width="220" height="18" rx="9" /></g>
 <circle cx="190" cy="275" r="42" fill="none" stroke="#5b3a8c" stroke-width=7 />
 <path d="M172 275 L186 289 L210 262" stroke="#5b3a8c" stroke-width=8 fill="none" stroke-linecap="round" />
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
