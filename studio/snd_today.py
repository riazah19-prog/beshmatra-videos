import numpy as np,sys
exec(open('snd.py').read().split('# fb:')[0])
which=sys.argv[1]
if which=='fb':
    D=41.8;b=np.zeros((int(D*SR),2));t=T(D);wind=np.clip((12-t)/4,0,1)*.85+.15
    for c in(0,1):
        b[:,c]+=noise(D,200,900)*(.6+.4*np.sin(2*np.pi*t/7+c*1.3))*.09*wind
        b[:,c]+=noise(D,1200,5000)*(.5+.5*np.sin(2*np.pi*t/3.1+c))*.05*np.clip((11-t)/3,0,1)
        b[:,c]+=noise(D,90,400)*(.7+.3*np.sin(2*np.pi*t/2.3+c*2))*.05
    for i in range(70):
        s=rng.random()*D;tt=T(.09);put(b,noise(.09,500,2500)*np.sin(np.pi*tt/.09)**2,s,.05,rng.uniform(-.8,.8))
    def plop():
        tt=T(.35);return np.sin(2*np.pi*(700*tt-600*tt*tt))*np.exp(-tt*16)
    for s in(17.5,19.25,24.3,26.2,29.6):put(b,plop(),s,.18,rng.uniform(-.4,.4))
    for i in range(30):
        s=27+rng.random()*13;tt=T(.14);f=3000+rng.random()*1600;put(b,np.sin(2*np.pi*(f*tt+900*rng.choice([-1,1])*tt*tt*4))*np.sin(np.pi*tt/.14)**2,s,.03,rng.uniform(-.7,.7))
    out('fb_dhikr',b,load('fb.wav'),1)
if which=='tt':
    D=84.4;b=np.zeros((int(D*SR),2));bt=60/112;ch=[[196,246.9,293.7],[164.8,196,246.9],[174.6,220,261.6],[146.8,185,220]]
    for i in range(int(D/bt)):
        c=ch[(i//8)%4]
        if i%2==0:put(b,kick(),i*bt,.42)
        else:put(b,noise(.12,1200,6000)*np.exp(-T(.12)*34),i*bt,.13)
        put(b,hat(),(i+.5)*bt,.09)
        if i%2==0:put(b,pluck(c[0]/2,.6),i*bt,.26)
        put(b,pluck(c[(i*3)%3]*2 if i%4 else c[1]*2,.45),i*bt+(bt/2 if i%3==1 else 0),.12,.35*(-1)**i)
    for s in(6.1,24.4,39.6,56.3,65.0,76.2):put(b,whoosh(),s-.25,.32)
    for s in(10.9,13.6,25.8,27.3,33.2,37.8,43,43.45,43.9,44.35,44.8,45.25,54.4,61.8,65,71.2,73.7,81.4):put(b,popS(),s,.42)
    out('tt_four',b,load('tt.wav'),.42)
if which=='yt':
    D=114.5;b=np.zeros((int(D*SR),2));A0=130.81;sc=[1,9/8,5/4,3/2,5/3,2,9/4]
    pr=[[1,5/4,3/2],[5/6,1,5/4],[3/4,15/16,9/8],[8/9,10/9,4/3]]
    for i in range(int(D/7)+1):put(b,pad([A0*x for x in pr[i%4]],8.2),i*7,.26)
    k=2
    for i in range(int(D/.6)):
        if rng.random()<.5:k=int(np.clip(k+rng.integers(-2,3),0,6));put(b,pluck(A0*2*sc[k],1.6),i*.6,.12,rng.uniform(-.5,.5))
    for i in range(int(D/1.2)):put(b,kick(),i*1.2,.12)
    for s in(7.6,13.2,16.4,28.3,29.9,42.4,49.9,51.1,84.4,90.3,105.8):put(b,whoosh(),s-.2,.2)
    for s in(5.6,7.7,9.05,10.45,17.5,23.2,52.8,58.8,66.4,73.7,86.9,96.2,108.7,110,110.6):put(b,popS(),s,.3)
    out('yt_fridge',b,load('yt.wav'),.5)
