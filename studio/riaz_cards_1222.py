import subprocess, os, sys
root = os.path.dirname(os.path.abspath(__file__))
out = os.path.join(root, '..', 'riazah')
tmp = '/tmp/claude-0/cards'; os.makedirs(tmp, exist_ok=True)
DATE = '২২ ডিসেম্বর ২০২৬'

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

# 1 monorail
cards.append(dict(fn='2026-12-22_dhaka_monorail', g1='#0f8a6c', g2='#04261e', acc='#ffd23f', tagc='#04261e', soft='#c3eadf', body='#effcf7', hs=84, bt=870,
 tag='যোগাযোগ', h1='ঢাকায় ১৮ রুটে মনোরেলের', h2='পরিকল্পনা, আগে ৩টি',
 body_t='সোমবার সড়ক পরিবহন মন্ত্রণালয়ের সঙ্গে বৈঠকে প্রধানমন্ত্রী প্রথম ধাপে তিন রুটে কাজ এগিয়ে নিতে বলেন: <em>কমলাপুর-মাদারটেক, ফার্মগেট-আটিবাজার ও আগারগাঁও-ভাকুর্তা</em>। খরচ ও সময়সীমা এখনো জানানো হয়নি।',
 src='The Daily Star, The Business Standard',
 svg='''
<g fill="#c3eadf" opacity=".25">
 <rect x="20" y="150" width="90" height="250" /><rect x="125" y="90" width="70" height="310" /><rect x="770" y="120" width="80" height="280" /><rect x="865" y="60" width="80" height="340" />
</g>
<rect x="0" y="250" width="960" height="26" rx="6" fill="#ffd23f" />
<g fill="#ffd23f"><rect x="200" y="276" width="34" height="150" /><rect x="720" y="276" width="34" height="150" /></g>
<g transform="translate(250,110)">
 <rect x="0" y="0" width="460" height="132" rx="60" fill="#effcf7" />
 <rect x="0" y="96" width="460" height="18" fill="#0f8a6c" />
 <g fill="#04261e"><rect x="60" y="26" width="70" height="52" rx="12" /><rect x="150" y="26" width="70" height="52" rx="12" /><rect x="240" y="26" width="70" height="52" rx="12" /><rect x="330" y="26" width="70" height="52" rx="12" /></g>
 <rect x="200" y="132" width="60" height="18" fill="#04261e" />
</g>
<g transform="translate(20,20)">
 <rect x="0" y="0" width="190" height="96" rx="20" fill="#ffd23f" />
 <text x="95" y="68" text-anchor="middle" font-size="54" fill="#04261e">১৮ রুট</text>
</g>
<g transform="translate(750,10)">
 <circle cx="95" cy="60" r="56" fill="#effcf7" />
 <text x="95" y="82" text-anchor="middle" font-size="60" fill="#0f8a6c">৩</text>
 <text x="95" y="150" text-anchor="middle" font-size="28" fill="#c3eadf">প্রথম ধাপ</text>
</g>
'''))

# 2 foreign ministry rule
cards.append(dict(fn='2026-12-22_foreign_ministry_rule', g1='#1d3f8f', g2='#081430', acc='#ff9f6b', tagc='#081430', soft='#c9d6f7', body='#f1f5ff', hs=80, bt=870,
 tag='কূটনীতি', h1='কূটনৈতিক বিষয়ে কথা বলার', h2='আগে পররাষ্ট্রের পরামর্শ',
 body_t='সোমবার মন্ত্রিসভা বৈঠকে প্রধানমন্ত্রী এ নির্দেশ দেন। <em>প্রধানমন্ত্রী ও পররাষ্ট্রমন্ত্রী</em> ছাড়া অন্যদের পররাষ্ট্র মন্ত্রণালয়ের সঙ্গে আগে পরামর্শ করতে হবে। বিদেশি কূটনীতিকদের সঙ্গে বৈঠকও হবে মন্ত্রণালয়ের মাধ্যমে।',
 src='The Daily Star, bdnews24, PTI',
 svg='''
<g transform="translate(60,30)">
 <circle cx="180" cy="190" r="170" fill="#2c56b8" />
 <g fill="none" stroke="#c9d6f7" stroke-width=6 opacity=".7">
  <ellipse cx="180" cy="190" rx="70" ry="170" /><ellipse cx="180" cy="190" rx="140" ry="170" />
  <path d="M10 190 L350 190" /><path d="M30 105 L330 105" /><path d="M30 275 L330 275" />
 </g>
 <circle cx="180" cy="190" r="170" fill="none" stroke="#ff9f6b" stroke-width=10 />
</g>
<g transform="translate(470,40)">
 <path d="M0 40 C0 18 18 0 40 0 L380 0 C402 0 420 18 420 40 L420 220 C420 242 402 260 380 260 L140 260 L70 330 L80 260 L40 260 C18 260 0 242 0 220 Z" fill="#f1f5ff" />
 <g fill="#c9d6f7"><rect x="50" y="60" width="260" height="22" rx="11" /><rect x="50" y="115" width="320" height="22" rx="11" /><rect x="50" y="170" width="200" height="22" rx="11" /></g>
 <circle cx="370" cy="60" r="42" fill="#ff9f6b" />
 <path d="M352 60 L366 74 L390 46" stroke="#081430" stroke-width=9 fill="none" stroke-linecap="round" stroke-linejoin="round" />
</g>
<text x="680" y="420" text-anchor="middle" font-size="34" fill="#ff9f6b">এক কণ্ঠে কথা</text>
'''))

# 3 BGB magistracy
cards.append(dict(fn='2026-12-22_bgb_magistracy_powers', g1='#4f5d2f', g2='#161c0b', acc='#f2c94c', tagc='#161c0b', soft='#dfe5c8', body='#f8faf0', hs=78, bt=870,
 tag='আইনশৃঙ্খলা', h1='বিজিবির সেনা কর্মকর্তারা', h2='পেলেন ম্যাজিস্ট্রেসি ক্ষমতা',
 body_t='জনপ্রশাসন মন্ত্রণালয়ের প্রজ্ঞাপন অনুযায়ী ক্যাপ্টেন ও তদূর্ধ্ব কর্মকর্তারা নিজ এলাকায় বিশেষ নির্বাহী ম্যাজিস্ট্রেটের ক্ষমতা পাবেন, মেয়াদ <em>২০ ডিসেম্বর ২০২৬ থেকে ১৯ জুন ২০২৭</em>।',
 src='Reuters, The Business Standard, Prothom Alo',
 svg='''
<g transform="translate(80,10)">
 <path d="M150 0 L300 50 L300 180 C300 290 230 360 150 395 C70 360 0 290 0 180 L0 50 Z" fill="#f2c94c" />
 <path d="M150 30 L272 70 L272 180 C272 270 216 330 150 362 C84 330 28 270 28 180 L28 70 Z" fill="#4f5d2f" />
 <g fill="#f2c94c"><path d="M150 110 L168 160 L220 160 L178 190 L194 240 L150 210 L106 240 L122 190 L80 160 L132 160 Z" /></g>
</g>
<g transform="translate(500,40)">
 <rect x="0" y="0" width="300" height="370" rx="14" fill="#f8faf0" />
 <rect x="0" y="0" width="300" height="70" rx="14" fill="#f2c94c" />
 <rect x="0" y="50" width="300" height="20" fill="#f2c94c" />
 <text x="150" y="50" text-anchor="middle" font-size="34" fill="#161c0b">প্রজ্ঞাপন</text>
 <g fill="#dfe5c8"><rect x="34" y="104" width="232" height="18" rx="9" /><rect x="34" y="146" width="190" height="18" rx="9" /><rect x="34" y="188" width="232" height="18" rx="9" /><rect x="34" y="230" width="150" height="18" rx="9" /></g>
 <circle cx="220" cy="310" r="40" fill="none" stroke="#4f5d2f" stroke-width=8 />
 <circle cx="220" cy="310" r="24" fill="#4f5d2f" opacity=".5" />
</g>
<g transform="translate(830,120)">
 <rect x="0" y="0" width="110" height="200" rx="16" fill="#dfe5c8" opacity=".9" />
 <text x="55" y="70" text-anchor="middle" font-size="44" fill="#161c0b">৬</text>
 <text x="55" y="120" text-anchor="middle" font-size="30" fill="#161c0b">মাস</text>
</g>
'''))

# 4 India visit
cards.append(dict(fn='2026-12-22_india_visit_preparation', g1='#9a3d8a', g2='#2a0c26', acc='#7ee0c3', tagc='#2a0c26', soft='#efcde8', body='#fff3fc', hs=80, bt=870,
 tag='বাংলাদেশ-ভারত', h1='প্রধানমন্ত্রীর দিল্লি সফর:', h2='অনুকূল পরিবেশ তৈরিতে কাজ',
 body_t='সোমবার পররাষ্ট্র প্রতিমন্ত্রী শামা ওবায়েদ বলেন, দুই দেশ এ নিয়ে কাজ করছে, <em>আলোচনা চলছে</em>। সফরের তারিখ এখনো ঠিক হয়নি। মেয়াদ শেষ হওয়া গঙ্গা চুক্তি নিয়েও আশাবাদ জানান তিনি।',
 src='The Daily Star, PTI',
 svg='''
<path d="M120 280 C300 70 660 70 840 280" stroke="#efcde8" stroke-width=6 stroke-dasharray="16 14" fill="none" />
<g transform="translate(40,200)">
 <circle cx="80" cy="80" r="80" fill="#006a4e" /><circle cx="72" cy="80" r="38" fill="#f42a41" />
 <text x="80" y="200" text-anchor="middle" font-size="36" fill="#fff3fc">ঢাকা</text>
</g>
<g transform="translate(760,200)">
 <clipPath id="ci"><circle cx="80" cy="80" r="80" /></clipPath>
 <g clip-path="url(#ci)"><rect x="0" y="0" width="160" height="54" fill="#ff9933" /><rect x="0" y="54" width="160" height="53" fill="#ffffff" /><rect x="0" y="107" width="160" height="53" fill="#138808" /></g>
 <circle cx="80" cy="80" r="18" fill="none" stroke="#1a3a8a" stroke-width=5 />
 <text x="80" y="200" text-anchor="middle" font-size="36" fill="#fff3fc">দিল্লি</text>
</g>
<g transform="translate(420,40) rotate(12)">
 <path d="M0 40 L120 30 L150 0 L175 0 L160 32 L210 28 C225 28 225 52 210 52 L160 48 L175 80 L150 80 L120 50 L0 40 Z" fill="#7ee0c3" />
</g>
<g transform="translate(380,220)">
 <rect x="0" y="0" width="200" height="140" rx="18" fill="#fff3fc" />
 <rect x="0" y="0" width="200" height="40" rx="18" fill="#7ee0c3" /><rect x="0" y="22" width="200" height="18" fill="#7ee0c3" />
 <text x="100" y="112" text-anchor="middle" font-size="64" fill="#9a3d8a">?</text>
</g>
'''))

# 5 Christmas New Year security
cards.append(dict(fn='2026-12-22_christmas_newyear_security', g1='#b3262e', g2='#36070b', acc='#9be38a', tagc='#36070b', soft='#f6cfd1', body='#fff4f4', hs=80, bt=870,
 tag='উৎসব ও নিরাপত্তা', h1='বড়দিন ও থার্টি ফার্স্টে', h2='নিরাপত্তায় প্রস্তুত পুলিশ',
 body_t='আইজিপি মো. আলী হোসেন ফকির জানান, গির্জাগুলোতে নিরাপত্তা জোরদার হবে, গুজব ঠেকাতে বাড়বে <em>সাইবার নজরদারি</em>। জরুরি প্রয়োজনে ৯৯৯ নম্বরে ফোন করতে বলেছে পুলিশ।',
 src='Dhaka Tribune, The Business Standard, The Daily Star',
 svg='''
<g transform="translate(70,20)">
 <path d="M150 0 L240 130 L195 130 L280 250 L220 250 L300 370 L0 370 L80 250 L20 250 L105 130 L60 130 Z" fill="#9be38a" />
 <rect x="125" y="370" width="50" height="40" fill="#6b3b1f" />
 <g fill="#ffd23f"><circle cx="150" cy="0" r="18" /><circle cx="120" cy="190" r="12" /><circle cx="190" cy="230" r="12" /><circle cx="100" cy="300" r="12" /><circle cx="210" cy="320" r="12" /></g>
</g>
<g fill="#ffd23f">
 <circle cx="470" cy="80" r="10" /><circle cx="520" cy="40" r="7" /><circle cx="560" cy="110" r="9" />
</g>
<g transform="translate(470,140)">
 <rect x="0" y="0" width="260" height="260" rx="24" fill="#fff4f4" />
 <rect x="0" y="0" width="260" height="70" rx="24" fill="#9be38a" /><rect x="0" y="46" width="260" height="24" fill="#9be38a" />
 <text x="130" y="52" text-anchor="middle" font-size="36" fill="#36070b">ডিসেম্বর</text>
 <text x="75" y="180" text-anchor="middle" font-size="84" fill="#b3262e">২৫</text>
 <text x="190" y="180" text-anchor="middle" font-size="84" fill="#b3262e">৩১</text>
 <rect x="128" y="100" width="4" height="120" fill="#f6cfd1" />
</g>
<g transform="translate(770,120)">
 <circle cx="80" cy="80" r="80" fill="#36070b" stroke="#9be38a" stroke-width=8 />
 <text x="80" y="104" text-anchor="middle" font-size="62" fill="#9be38a">৯৯৯</text>
 <text x="80" y="210" text-anchor="middle" font-size="30" fill="#f6cfd1">জরুরি সেবা</text>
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
