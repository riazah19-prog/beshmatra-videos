import subprocess, os, sys
root = os.path.dirname(os.path.abspath(__file__))
out = os.path.join(root, '..', 'riazah')
tmp = '/tmp/claude-0/cards'; os.makedirs(tmp, exist_ok=True)
DATE = '২০ ডিসেম্বর ২০২৬'

TPL = """<!doctype html><html><head><meta charset="utf-8"><style>/*FONTS*/
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1350px;overflow:hidden;font-family:'Hind Siliguri','Baloo Da 2',sans-serif;font-weight:700;
background:radial-gradient(circle at 25%% 15%%,%(g1)s,%(g2)s 70%%);color:#fff;position:relative}
.top{position:absolute;top:60px;left:60px;right:60px;display:flex;justify-content:space-between;align-items:center}
.tag{background:%(acc)s;color:%(tagc)s;font-size:38px;padding:14px 32px 8px;border-radius:44px}
.date{font-size:34px;color:%(soft)s}
.art{position:absolute;top:180px;left:60px;width:960px;height:440px}
.h{position:absolute;top:640px;left:60px;right:50px;font-family:'Baloo Da 2','Hind Siliguri';font-size:%(hs)spx;line-height:1.12}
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

# 1 bus
cards.append(dict(fn='2026-12-20_dhaka_bus_routes', g1='#0f6e74', g2='#06303a', acc='#ffd23f', tagc='#10302f', soft='#bfe3df', body='#f1fbf9', hs=88, bt=880,
 tag='যানবাহন ও নগর', h1='ঢাকার আরও ২৩ রুটে', h2='এক রুট, এক কোম্পানি',
 body_t='১ জানুয়ারি থেকে নতুন ২৩টি রুটে কোম্পানিভিত্তিক বাস চলবে। বাস থামবে শুধু <em>নির্ধারিত স্টপে</em>, চালকেরা পাবেন <em>মাসিক বেতন</em>। ২০ ফেব্রুয়ারির মধ্যে বাসে নতুন রং ও স্বয়ংক্রিয় দরজা লাগাতে হবে।',
 src='bdnews24, The Business Standard, Dhaka Tribune',
 svg='''
<rect x="0" y="360" width="600" height="18" rx="9" fill="#0a4a50" />
<rect x="0" y="372" width="600" height="6" fill="#ffd23f" opacity=".5" />
<g transform="translate(40,120)">
 <rect x="0" y="0" width="500" height="230" rx="34" fill="#ffd23f" />
 <rect x="0" y="150" width="500" height="22" fill="#e63946" />
 <rect x="24" y="28" width="90" height="90" rx="12" fill="#bfe3df" />
 <rect x="130" y="28" width="90" height="90" rx="12" fill="#bfe3df" />
 <rect x="236" y="28" width="90" height="90" rx="12" fill="#bfe3df" />
 <rect x="342" y="28" width="60" height="90" rx="12" fill="#bfe3df" />
 <rect x="418" y="28" width="62" height="190" rx="10" fill="#0a4a50" />
 <line x1="449" y1="32" x2="449" y2="214" stroke="#ffd23f" stroke-width=4 />
 <circle cx="110" cy="236" r="40" fill="#10302f" /><circle cx="110" cy="236" r="16" fill="#bfe3df" />
 <circle cx="390" cy="236" r="40" fill="#10302f" /><circle cx="390" cy="236" r="16" fill="#bfe3df" />
</g>
<g transform="translate(640,20)">
 <rect x="0" y="0" width="300" height="300" rx="28" fill="#fff" />
 <rect x="0" y="0" width="300" height="80" rx="28" fill="#e63946" /><rect x="0" y="50" width="300" height="30" fill="#e63946" />
 <text x="150" y="58" text-anchor="middle" font-size="40" fill="#fff">জানুয়ারি</text>
 <text x="150" y="230" text-anchor="middle" font-size="150" fill="#10302f">১</text>
</g>
<g transform="translate(640,340)">
 <rect x="0" y="0" width="70" height="70" rx="12" fill="#e63946" /><rect x="77" y="0" width="70" height="70" rx="12" fill="#2a9d8f" />
 <rect x="154" y="0" width="70" height="70" rx="12" fill="#457b9d" /><rect x="231" y="0" width="70" height="70" rx="12" fill="#f4a261" />
</g>
<text x="560" y="425" text-anchor="end" font-size="30" fill="#bfe3df">৪ জোন, ৪ রং</text>
'''))

# 2 clash (no joke, no people)
cards.append(dict(fn='2026-12-20_gopalganj_madaripur_clash', g1='#3b2f4a', g2='#14111c', acc='#ff7b54', tagc='#1b1320', soft='#d6cde3', body='#f4f0fa', hs=84, bt=880,
 tag='আইনশৃঙ্খলা', h1='গোপালগঞ্জ-মাদারীপুরে', h2='সংঘর্ষে অন্তত ৫ জন নিহত',
 body_t='শেখ হাসিনার দেশে ফেরার ঘোষণা ঘিরে উত্তেজনার মধ্যে শনিবার আওয়ামী লীগ নেতা-কর্মীদের সঙ্গে নিরাপত্তা বাহিনীর সংঘর্ষ হয়। <em>আহত ৬০ জনের বেশি</em>। মহাসড়ক অবরোধে বহু যাত্রী আটকে পড়েন।',
 src='AP, The Business Standard',
 svg='''
<path d="M0 400 L380 170 L580 170 L960 400 Z" fill="#2a2235" />
<path d="M470 180 L470 400" stroke="#d6cde3" stroke-width=8 stroke-dasharray="30 26" />
<g transform="translate(250,250)">
 <rect x="0" y="0" width="440" height="56" rx="10" fill="#fff" />
 <path d="M30 0 L80 0 L50 56 L0 56 Z M130 0 L180 0 L150 56 L100 56 Z M230 0 L280 0 L250 56 L200 56 Z M330 0 L380 0 L350 56 L300 56 Z M430 0 L440 0 L440 20 L410 56 L400 56 Z" fill="#ff7b54" />
 <rect x="30" y="56" width="22" height="90" fill="#8d819c" /><rect x="388" y="56" width="22" height="90" fill="#8d819c" />
</g>
<g transform="translate(60,30)">
 <rect x="0" y="0" width="330" height="120" rx="14" fill="#1f7a4d" />
 <rect x="8" y="8" width="314" height="104" rx="10" fill="none" stroke="#fff" stroke-width=3 />
 <text x="165" y="52" text-anchor="middle" font-size="32" fill="#fff">ঢাকা–বরিশাল</text>
 <text x="165" y="94" text-anchor="middle" font-size="32" fill="#fff">মহাসড়ক</text>
</g>
<g transform="translate(760,20)">
 <path d="M80 0 C35 0 0 35 0 80 C0 140 80 210 80 210 C80 210 160 140 160 80 C160 35 125 0 80 0 Z" fill="#ff7b54" />
 <circle cx="80" cy="80" r="34" fill="#14111c" />
</g>
<g transform="translate(600,40)">
 <path d="M70 0 C30 0 0 30 0 70 C0 120 70 180 70 180 C70 180 140 120 140 70 C140 30 110 0 70 0 Z" fill="#d6cde3" opacity=".8" />
 <circle cx="70" cy="70" r="28" fill="#14111c" />
</g>
'''))

# 3 denim
cards.append(dict(fn='2026-12-20_eu_denim_top_spot', g1='#2b4c9b', g2='#0d1b3d', acc='#ffcc4d', tagc='#0d1b3d', soft='#c7d4f5', body='#eef3ff', hs=88, bt=880,
 tag='রপ্তানি ও অর্থনীতি', h1='ইউরোপের জিনস বাজারে', h2='এখনো এক নম্বর বাংলাদেশ',
 body_t='জানুয়ারি–অক্টোবরে ইইউর ডেনিম আমদানির <em>২৯.৭৮%</em> বাংলাদেশের। এ সময়ে রপ্তানি কমেছে ২.০২%, তবে শুধু অক্টোবরে বেড়েছে ২৪.৭১%। মিসর ও চীনের রপ্তানি দ্রুত বাড়ছে।',
 src='The Business Standard, The Daily Star (Eurostat তথ্য)',
 svg='''
<g transform="translate(60,10)">
 <path d="M20 0 L240 0 L250 60 L270 410 L160 410 L130 120 L100 410 L-10 410 L10 60 Z" fill="#3a6fd8" />
 <rect x="18" y="0" width="226" height="40" fill="#2856b0" />
 <circle cx="130" cy="20" r="8" fill="#ffcc4d" />
 <path d="M30 60 C60 90 90 90 110 60" stroke="#ffcc4d" stroke-width=4 fill="none" stroke-dasharray="8 6" />
 <path d="M150 60 C170 90 200 90 230 60" stroke="#ffcc4d" stroke-width=4 fill="none" stroke-dasharray="8 6" />
 <line x1="130" y1="40" x2="130" y2="120" stroke="#ffcc4d" stroke-width=4 stroke-dasharray="8 6" />
</g>
<g transform="translate(600,210)">
 <circle cx="0" cy="0" r="180" fill="#c7d4f5" opacity=".25" />
 <path d="M0 0 L0 -180 A180 180 0 0 1 172.1 52.6 Z" fill="#ffcc4d" />
 <circle cx="0" cy="0" r="100" fill="#0d1b3d" />
 <text x="0" y="12" text-anchor="middle" font-size="44" fill="#ffcc4d">২৯.৭৮%</text>
 <text x="0" y="56" text-anchor="middle" font-size="26" fill="#c7d4f5">বাজার অংশ</text>
</g>
<g transform="translate(880,70)" fill="#ffcc4d">
 <circle cx="0" cy="-50" r="9" /><circle cx="35" cy="-35" r="9" /><circle cx="50" cy="0" r="9" /><circle cx="35" cy="35" r="9" />
 <circle cx="0" cy="50" r="9" /><circle cx="-35" cy="35" r="9" /><circle cx="-50" cy="0" r="9" /><circle cx="-35" cy="-35" r="9" />
</g>
<text x="880" y="160" text-anchor="middle" font-size="30" fill="#c7d4f5">ইইউ</text>
'''))

# 4 padma bank
cards.append(dict(fn='2026-12-20_padma_bank_administrator', g1='#1d6b4f', g2='#0a2a20', acc="#9be564", tagc="#0a2a20", soft="#cdeedd", body="#f0fbf5", hs=70, bt=880,
 tag='ব্যাংক খাত', h1='পদ্মা ব্যাংকের পর্ষদ ভেঙে', h2='প্রশাসক বসাল বাংলাদেশ ব্যাংক',
 body_t='ব্যাংক রেজল্যুশন আইনে পর্ষদ বিলুপ্ত করে এমডি ও সিইওকে দায়িত্ব থেকে অব্যাহতি দেওয়া হয়েছে। প্রশাসক হয়েছেন বাংলাদেশ ব্যাংকের একজন নির্বাহী পরিচালক। লক্ষ্য <em>আমানতকারীদের স্বার্থ রক্ষা</em>।',
 src='The Daily Star, The Business Standard',
 svg='''
<g transform="translate(60,20)">
 <path d="M0 120 L260 10 L520 120 Z" fill="#cdeedd" />
 <rect x="0" y="120" width="520" height="30" fill="#9be564" />
 <rect x="40" y="160" width="50" height="200" fill="#cdeedd" /><rect x="145" y="160" width="50" height="200" fill="#cdeedd" />
 <rect x="325" y="160" width="50" height="200" fill="#cdeedd" /><rect x="430" y="160" width="50" height="200" fill="#cdeedd" />
 <rect x="215" y="220" width="90" height="140" rx="45" fill="#0a2a20" />
 <rect x="-20" y="360" width="560" height="40" rx="8" fill="#9be564" />
 <text x="260" y="105" text-anchor="middle" font-size="44" fill="#0a2a20">৳</text>
</g>
<g transform="translate(680,60)">
 <rect x="0" y="0" width="240" height="300" rx="20" fill="#fff" />
 <rect x="30" y="40" width="180" height="16" rx="8" fill="#cdeedd" /><rect x="30" y="76" width="140" height="16" rx="8" fill="#cdeedd" />
 <rect x="30" y="112" width="160" height="16" rx="8" fill="#cdeedd" />
 <line x1="30" y1="160" x2="210" y2="250" stroke="#e63946" stroke-width=12 stroke-linecap="round" />
 <line x1="210" y1="160" x2="30" y2="250" stroke="#e63946" stroke-width=12 stroke-linecap="round" />
 <text x="120" y="290" text-anchor="middle" font-size="26" fill="#0a2a20">পর্ষদ</text>
</g>
<g transform="translate(620,300)">
 <circle cx="60" cy="60" r="60" fill="#9be564" />
 <path d="M30 60 L52 82 L92 40" stroke="#0a2a20" stroke-width=12 fill="none" stroke-linecap="round" />
</g>
'''))

# 5 newspapers anniversary (no joke: arson)
cards.append(dict(fn='2026-12-20_newspaper_attack_one_year', g1='#5a3b1e', g2='#1e140b', acc='#ffb347', tagc='#1e140b', soft='#ead7c0', body='#fbf3ea', hs=76, bt=880,
 tag='গণমাধ্যম', h1='প্রথম আলো-ডেইলি স্টারে হামলা', h2='এক বছরেও কারও সাজা হয়নি',
 body_t='২০২৫ সালের ১৮ ডিসেম্বর রাতে দুই পত্রিকার কার্যালয়ে হামলা ও অগ্নিসংযোগ হয়। মামলায় <em>৪০ জন গ্রেপ্তার হলেও সবাই এখন জামিনে</em>, অভিযোগপত্রও এখনো জমা পড়েনি।',
 src='The Daily Star, Prothom Alo, IANS',
 svg='''
<g transform="translate(60,40)">
 <rect x="20" y="20" width="400" height="330" rx="10" fill="#c9b190" />
 <rect x="0" y="0" width="400" height="330" rx="10" fill="#fbf3ea" />
 <rect x="30" y="28" width="340" height="44" rx="6" fill="#1e140b" />
 <rect x="30" y="92" width="160" height="110" rx="6" fill="#ead7c0" />
 <rect x="210" y="92" width="160" height="14" rx="7" fill="#c9b190" /><rect x="210" y="122" width="140" height="14" rx="7" fill="#c9b190" />
 <rect x="210" y="152" width="160" height="14" rx="7" fill="#c9b190" /><rect x="210" y="182" width="120" height="14" rx="7" fill="#c9b190" />
 <rect x="30" y="226" width="340" height="14" rx="7" fill="#c9b190" /><rect x="30" y="256" width="300" height="14" rx="7" fill="#c9b190" />
 <rect x="30" y="286" width="320" height="14" rx="7" fill="#c9b190" />
</g>
<g transform="translate(540,30)">
 <rect x="0" y="0" width="170" height="190" rx="18" fill="#fff" />
 <rect x="0" y="0" width="170" height="54" rx="18" fill="#ffb347" /><rect x="0" y="30" width="170" height="24" fill="#ffb347" />
 <text x="85" y="42" text-anchor="middle" font-size="28" fill="#1e140b">ডিসেম্বর</text>
 <text x="85" y="140" text-anchor="middle" font-size="72" fill="#1e140b">১৮</text>
 <text x="85" y="178" text-anchor="middle" font-size="26" fill="#5a3b1e">২০২৫</text>
</g>
<path d="M725 120 L775 120" stroke="#ffb347" stroke-width=8 />
<path d="M770 102 L795 120 L770 138 Z" fill="#ffb347" />
<g transform="translate(800,30)">
 <rect x="0" y="0" width="150" height="190" rx="18" fill="#fff" />
 <rect x="0" y="0" width="150" height="54" rx="18" fill="#ffb347" /><rect x="0" y="30" width="150" height="24" fill="#ffb347" />
 <text x="75" y="42" text-anchor="middle" font-size="28" fill="#1e140b">ডিসেম্বর</text>
 <text x="75" y="140" text-anchor="middle" font-size="72" fill="#1e140b">২০</text>
 <text x="75" y="178" text-anchor="middle" font-size="26" fill="#5a3b1e">২০২৬</text>
</g>
<g transform="translate(560,260)">
 <rect x="0" y="0" width="300" height="130" rx="16" fill="#ead7c0" />
 <text x="150" y="58" text-anchor="middle" font-size="34" fill="#1e140b">গ্রেপ্তার ৪০</text>
 <text x="150" y="104" text-anchor="middle" font-size="34" fill="#a0522d">সবাই জামিনে</text>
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
