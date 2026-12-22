import numpy as np,sys
exec(open('snd.py').read().split('# fb:')[0])
which=sys.argv[1]
def chirps(b,n,a,z,vol,lo=3000,hi=1600):
    for i in range(n):
        s=a+rng.random()*(z-a);f=lo+rng.random()*hi;p=rng.uniform(-.8,.8)
        for j in range(rng.integers(1,4)):
            tt=T(.12);put(b,np.sin(2*np.pi*(f*tt+900*rng.choice([-1,1])*tt*tt*4))*np.sin(np.pi*tt/.12)**2,s+j*.17,vol,p)
def drip(f=900):t=T(.18);return np.sin(2*np.pi*(f*t+1500*t*t))*np.exp(-t*26)
if which=='fb':
    # nature only: rain on tea hills easing off, drips, birds after the rain, soft breeze. No instruments.
    D=46;b=np.zeros((int(D*SR),2));t=T(D)
    rn=1-np.clip((t-8)/12,0,1)**2*(3-2*np.clip((t-8)/12,0,1)) if False else 1-np.clip((t-8)/12,0,1)
    for c in(0,1):
        b[:,c]+=noise(D,800,6000)*(.75+.25*np.sin(2*np.pi*t/3.7+c))*.07*rn
        b[:,c]+=noise(D,150,700)*(.6+.4*np.sin(2*np.pi*t/6.1+c*1.4))*.05*(.4+.6*rn)
        b[:,c]+=noise(D,300,1500)*(.6+.4*np.sin(2*np.pi*t/7.3+c))*.025*(1-rn)
    for i in range(70):
        s=8+rng.random()*16;put(b,drip(600+rng.random()*900),s,.05,rng.uniform(-.7,.7))
    chirps(b,30,18,D-1.5,.028);out('fb_kshoma',b,load('fb.wav'),1)
if which=='tt':
    # nature only: rain on the lie path, breeze and birds on the truth path, crickets at night. No music, no beat.
    D=67.4;b=np.zeros((int(D*SR),2));t=T(D)
    def seg(a,z,f=.4):return np.clip((t-a)/f,0,1)*np.clip((z-t)/f,0,1)
    rain=np.maximum(seg(-1,5.7)*.6,seg(18.7,29.9));day=np.maximum.reduce([seg(5.6,18.8),seg(29.8,45.8),seg(52.4,68.5)]);night=seg(45.6,52.5)
    for c in(0,1):
        b[:,c]+=noise(D,800,6000)*(.75+.25*np.sin(2*np.pi*t/3.1+c))*.075*rain
        b[:,c]+=noise(D,120,600)*(.6+.4*np.sin(2*np.pi*t/5.9+c*1.3))*.06*rain
        b[:,c]+=noise(D,200,1200)*(.6+.4*np.sin(2*np.pi*t/6.7+c))*.035*day
        b[:,c]+=noise(D,3800,4600)*(.5+.5*np.sign(np.sin(2*np.pi*t*18)))*(.5+.5*np.sin(2*np.pi*t*.7+c))*.03*night
    chirps(b,22,5.8,18.5,.03);chirps(b,14,30,45.5,.025);chirps(b,22,52.6,66,.03)
    out('tt_sotto',b,load('tt.wav'),1)
