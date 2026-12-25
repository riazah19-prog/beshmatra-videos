import subprocess, os, sys
root = os.path.dirname(os.path.abspath(__file__))
out = os.path.join(root, '..', 'riazah')
tmp = '/tmp/claude-0/cards'; os.makedirs(tmp, exist_ok=True)
DATE = '২৫ ডিসেম্বর ২০২৬'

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
# 1 textbooks
cards.append(dict(fn='2026-12-25_textbook_31crore', g1='#1e7fc2', g2='#071e33', acc='#ffd23f', tagc='#071e33', soft='#cfe6f7', body='#f3f9ff', hs=80, bt=870,
 tag='শিক্ষা', h1='নতুন বছরের আগেই হাতে', h2='৩১ কোটি পাঠ্যবই',
 body_t='বৃহস্পতিবার ঢাকার বনানী বিদ্যানিকেতনে ২০২৭ শিক্ষাবর্ষের বিনামূল্যের পাঠ্যবই বিতরণ উদ্বোধন করেন প্রধানমন্ত্রী তারেক রহমান। সারা দেশে একযোগে প্রায় <em>৩১ কোটি</em> বই বিতরণ শুরু হয়েছে।',
 src='The Business Standard, bdnews24, Dhaka Tribune',
 svg='''
<g transform="translate(80,60)">
 <rect x="0" y="250" width="380" height="60" rx="10" fill="#ffd23f" />
 <rect x="20" y="190" width="340" height="60" rx="10" fill="#ff7a59" />
 <rect x="0" y="130" width="360" height="60" rx="10" fill="#5ed0a0" />
 <rect x="30" y="70" width="320" height="60" rx="10" fill="#cfe6f7" />
 <g fill="#071e33" opacity="0.35"><rect x="20" y="268" width="300" height="8" /><rect x="40" y="208" width="280" height="8" /><rect x="20" y="148" width="290" height="8" /><rect x="50" y="88" width="250" height="8" /></g>
</g>
<g transform="translate(560,40)">
 <path d="M10 90 L190 50 L370 90 L370 330 L190 370 L10 330 Z" fill="#f3f9ff" />
 <path d="M190 50 L190 370" stroke="#1e7fc2" stroke-width=6 />
 <g stroke="#1e7fc2" stroke-width=6 stroke-linecap="round" opacity="0.6">
  <path d="M50 140 L150 120" /><path d="M50 190 L150 170" /><path d="M50 240 L150 220" />
  <path d="M230 120 L330 140" /><path d="M230 170 L330 190" /><path d="M230 220 L330 240" />
 </g>
 <circle cx="290" cy="300" r="48" fill="#ffd23f" />
 <text x="290" y="318" text-anchor="middle" font-size="46" fill="#071e33">২০২৭</text>
</g>
'''))

# 2 earthquake
cards.append(dict(fn='2026-12-25_netrokona_earthquake', g1='#8a5a2b', g2='#1f1206', acc='#ffcf70', tagc='#1f1206', soft='#f1dfc8', body='#fffaf3', hs=80, bt=870,
 tag='ভূমিকম্প', h1='৫.১ মাত্রার ভূমিকম্পে', h2='কেঁপে উঠল ঢাকাসহ দেশ',
 body_t='বৃহস্পতিবার সকাল ১১টা ২৩ মিনিটের ভূমিকম্পের উৎপত্তিস্থল নেত্রকোনার পূর্বধলা, জানিয়েছে আবহাওয়া অধিদপ্তর। যুক্তরাষ্ট্রের ইউএসজিএস মাত্রা বলেছে ৪.৮। ময়মনসিংহে আদালত ভবনে <em>ফাটল</em> দেখা দিয়েছে।',
 src='The Daily Star, Prothom Alo, The Business Standard',
 svg='''
<path d="M0 380 L120 380 L150 330 L190 430 L230 300 L270 440 L310 340 L340 380 L960 380" stroke="#ffcf70" stroke-width=8 fill="none" stroke-linejoin="round" />
<g transform="translate(420,40)">
 <rect x="0" y="60" width="200" height="300" fill="#f1dfc8" />
 <g fill="#8a5a2b"><rect x="25" y="90" width="50" height="45" /><rect x="125" y="90" width="50" height="45" /><rect x="25" y="165" width="50" height="45" /><rect x="125" y="165" width="50" height="45" /><rect x="25" y="240" width="50" height="45" /><rect x="125" y="240" width="50" height="45" /></g>
 <path d="M100 60 L85 120 L110 170 L90 230 L105 290" stroke="#1f1206" stroke-width=6 fill="none" />
 <path d="M-30 120 C-50 160 -50 220 -30 260" stroke="#ffcf70" stroke-width=6 fill="none" />
 <path d="M230 120 C250 160 250 220 230 260" stroke="#ffcf70" stroke-width=6 fill="none" />
</g>
<g transform="translate(700,40)">
 <circle cx="110" cy="130" r="110" fill="#ffcf70" />
 <text x="110" y="160" text-anchor="middle" font-size="90" fill="#1f1206">৫.১</text>
 <text x="110" y="290" text-anchor="middle" font-size="36" fill="#f1dfc8">পূর্বধলা</text>
</g>
<g transform="translate(70,60)">
 <rect x="0" y="0" width="250" height="150" rx="24" fill="#1f1206" stroke="#f1dfc8" stroke-width=5 />
 <text x="125" y="70" text-anchor="middle" font-size="44" fill="#ffcf70">১১:২৩</text>
 <text x="125" y="120" text-anchor="middle" font-size="32" fill="#f1dfc8">সকাল</text>
</g>
'''))

# 3 J-10CE
cards.append(dict(fn='2026-12-25_j10ce_deal', g1='#2a6f97', g2='#08202e', acc='#9ef0ff', tagc='#08202e', soft='#d2ecf7', body='#f2fbff', hs=78, bt=870,
 tag='প্রতিরক্ষা', h1='২০টি যুদ্ধবিমান কিনতে', h2='চীনের সঙ্গে চুক্তি সই',
 body_t='বৃহস্পতিবার ঢাকা সেনানিবাসে বিমানবাহিনী সদর দপ্তরে চীনের রাষ্ট্রায়ত্ত প্রতিষ্ঠান ক্যাটিকের সঙ্গে জে-১০সিই যুদ্ধবিমান কেনার সরকার-টু-সরকার চুক্তি সই হয়। চুক্তির মূল্য ও সরবরাহের সময়সূচি <em>আনুষ্ঠানিকভাবে জানানো হয়নি</em>।',
 src='The Daily Star, The Express Tribune, TRT World',
 svg='''
<g transform="translate(60,30)">
 <circle cx="0" cy="0" r="0" />
 <path d="M60 230 L480 200 L560 215 L480 235 L60 250 Z" fill="#d2ecf7" />
 <path d="M260 210 L170 90 L220 90 L360 205 Z" fill="#9ef0ff" />
 <path d="M260 240 L170 360 L220 360 L360 245 Z" fill="#9ef0ff" />
 <path d="M70 230 L30 160 L70 160 L120 225 Z" fill="#9ef0ff" />
 <path d="M440 205 L500 205 L520 214 L440 220 Z" fill="#2a6f97" />
 <circle cx="40" cy="240" r="14" fill="#ffb347" />
</g>
<g transform="translate(680,70)">
 <rect x="0" y="0" width="230" height="290" rx="20" fill="#f2fbff" />
 <g stroke="#2a6f97" stroke-width=6 stroke-linecap="round"><path d="M35 60 L195 60" /><path d="M35 105 L195 105" /><path d="M35 150 L160 150" /></g>
 <path d="M40 230 C70 190 90 260 120 220 C140 195 160 240 190 215" stroke="#08202e" stroke-width=6 fill="none" />
 <circle cx="180" cy="40" r="0" />
</g>
<g transform="translate(600,300)">
 <circle cx="0" cy="0" r="70" fill="#9ef0ff" />
 <text x="0" y="26" text-anchor="middle" font-size="76" fill="#08202e">২০</text>
</g>
'''))

# 4 BTV
cards.append(dict(fn='2026-12-25_btv_anniversary', g1='#b8336a', g2='#2b0a19', acc='#ffe066', tagc='#2b0a19', soft='#f6d3e2', body='#fff5fa', hs=76, bt=870,
 tag='গণমাধ্যম', h1='জনগণের কাছে জবাবদিহি', h2='করবে বিটিভি: প্রধানমন্ত্রী',
 body_t='বিটিভির ৬২তম প্রতিষ্ঠাবার্ষিকীতে রামপুরায় প্রধানমন্ত্রী বলেন, জনগণের টাকায় চলা বিটিভি কোনো ব্যক্তি বা গোষ্ঠীর কাছে নয়, জবাবদিহি করবে জনগণের কাছে। তিনি টিভিতে <em>মানুষের সমস্যা ও সম্ভাবনা</em> গুরুত্ব দিয়ে তুলে ধরার আহ্বান জানান।',
 src='The Daily Star, The Business Standard, Dhaka Tribune',
 svg='''
<g transform="translate(300,20)">
 <path d="M130 60 L60 0 M230 60 L300 0" stroke="#f6d3e2" stroke-width=8 stroke-linecap="round" />
 <rect x="0" y="60" width="360" height="270" rx="30" fill="#2b0a19" stroke="#f6d3e2" stroke-width=10 />
 <rect x="30" y="90" width="300" height="210" rx="16" fill="#ffe066" />
 <g fill="#2b0a19">
  <circle cx="110" cy="170" r="26" /><path d="M70 260 C70 215 150 215 150 260 Z" />
  <circle cx="180" cy="160" r="26" /><path d="M140 250 C140 205 220 205 220 250 Z" />
  <circle cx="250" cy="170" r="26" /><path d="M210 260 C210 215 290 215 290 260 Z" />
 </g>
 <rect x="130" y="330" width="100" height="40" fill="#f6d3e2" />
 <rect x="80" y="368" width="200" height="16" rx="8" fill="#f6d3e2" />
</g>
<g transform="translate(60,100)">
 <rect x="0" y="0" width="190" height="190" rx="95" fill="#ffe066" />
 <text x="95" y="115" text-anchor="middle" font-size="80" fill="#2b0a19">৬২</text>
 <text x="95" y="240" text-anchor="middle" font-size="34" fill="#f6d3e2">বছর</text>
</g>
<g transform="translate(740,110)">
 <rect x="40" y="0" width="70" height="120" rx="35" fill="#f6d3e2" />
 <path d="M20 90 C20 160 130 160 130 90" stroke="#f6d3e2" stroke-width=10 fill="none" />
 <path d="M75 155 L75 210 M40 210 L110 210" stroke="#f6d3e2" stroke-width=10 stroke-linecap="round" />
</g>
'''))

# 5 Vitamin A
cards.append(dict(fn='2026-12-25_vitamin_a_campaign', g1='#2f9e44', g2='#0a2610', acc='#ff6b6b', tagc='#ffffff', soft='#d6f5dc', body='#f4fff6', hs=80, bt=870,
 tag='জনস্বাস্থ্য', h1='২৯ ডিসেম্বর শিশুদের', h2='ভিটামিন এ প্লাস ক্যাম্পেইন',
 body_t='সারা দেশে ৬ থেকে ৫৯ মাস বয়সী প্রায় <em>২ কোটি ২৭ লাখ</em> শিশুকে ভিটামিন এ ক্যাপসুল খাওয়ানো হবে। সকাল ৮টা থেকে বিকেল ৪টা পর্যন্ত ১ লাখ ২০ হাজার স্থায়ী কেন্দ্র ও ৫০০ ভ্রাম্যমাণ কেন্দ্রে চলবে কার্যক্রম।',
 src='Dhaka Tribune, The Financial Express (BSS)',
 svg='''
<g transform="translate(70,40)">
 <rect x="0" y="0" width="280" height="300" rx="24" fill="#f4fff6" />
 <rect x="0" y="0" width="280" height="70" rx="24" fill="#ff6b6b" /><rect x="0" y="45" width="280" height="25" fill="#ff6b6b" />
 <text x="140" y="50" text-anchor="middle" font-size="34" fill="#ffffff">ডিসেম্বর</text>
 <text x="140" y="210" text-anchor="middle" font-size="130" fill="#0a2610">২৯</text>
</g>
<g transform="translate(430,80) rotate(-25 100 60)">
 <rect x="0" y="20" width="220" height="100" rx="50" fill="#ff6b6b" />
 <rect x="110" y="20" width="110" height="100" fill="#ffffff" opacity="0.25" />
 <ellipse cx="60" cy="50" rx="30" ry="10" fill="#ffffff" opacity="0.5" />
</g>
<g transform="translate(470,250) rotate(15 80 40)">
 <rect x="0" y="0" width="160" height="76" rx="38" fill="#4dabf7" />
 <ellipse cx="45" cy="22" rx="22" ry="8" fill="#ffffff" opacity="0.5" />
</g>
<g transform="translate(730,60)" fill="#d6f5dc">
 <circle cx="90" cy="60" r="50" />
 <path d="M20 250 C20 150 160 150 160 250 Z" />
 <circle cx="90" cy="60" r="50" fill="none" stroke="#0a2610" stroke-width=0 />
 <text x="90" y="310" text-anchor="middle" font-size="34" fill="#d6f5dc">৮টা–৪টা</text>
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
