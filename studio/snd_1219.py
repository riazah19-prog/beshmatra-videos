import numpy as np,sys
exec(open('snd.py').read().split('# fb:')[0])
which=sys.argv[1]
if which=='fb':
    # nature only: night crickets, breeze, a small stream, dawn birds. No instruments.
    D=55.0;b=np.zeros((int(D*SR),2));t=T(D)
    night=np.clip((14-t)/5,0,1);day=np.clip((t-20)/6,0,1)
    for c in(0,1):
        b[:,c]+=noise(D,180,800)*(.6+.4*np.sin(2*np.pi*t/8+c*1.7))*.07
        b[:,c]+=noise(D,900,4000)*(.55+.45*np.sin(2*np.pi*t/1.3+c*2.1))*.03
    for i in range(int(D*4)):
        s=i/4+rng.random()*.1
        if s>D-1:break
        a=float(np.interp(s,t[::480],night[::480]))
        if a<=0.01:continue
        tt=T(.18);put(b,np.sin(2*np.pi*4300*tt)*(np.sin(2*np.pi*30*tt)>0)*np.sin(np.pi*tt/.18),s,.03*a,rng.uniform(-.8,.8))
    for i in range(46):
        s=20+rng.random()*(D-22);tt=T(.16);f=2900+rng.random()*1800;a=.03 if s<30 else .04
        put(b,np.sin(2*np.pi*(f*tt+900*rng.choice([-1,1])*tt*tt*4))*np.sin(np.pi*tt/.16)**2,s,a,rng.uniform(-.8,.8))
    for i in range(6):
        s=26+i*4.3+rng.random();tt=T(.5);f=1800+rng.random()*500
        put(b,np.sin(2*np.pi*(f*tt-300*tt*tt))*np.sin(np.pi*tt/.5)**2*(np.sin(2*np.pi*9*tt)>-.2),s,.025,rng.uniform(-.5,.5))
    out('fb_tawakkul',b,load('fb.wav'),1)
if which=='tt':
    D=84.7;b=np.zeros((int(D*SR),2));bt=60/100;ch=[[261.6,329.6,392],[220,261.6,329.6],[174.6,220,261.6],[196,246.9,293.7]]
    for i in range(int(D/bt)):
        c=ch[(i//8)%4]
        if i%2==0:put(b,kick(),i*bt,.4)
        else:put(b,noise(.12,1200,6000)*np.exp(-T(.12)*34),i*bt,.12)
        put(b,hat(),(i+.5)*bt,.08)
        if i%2==0:put(b,pluck(c[0]/2,.6),i*bt,.25)
        put(b,pluck(c[i%3]*2,.45),i*bt+(bt/2 if i%4==3 else 0),.11,.35*(-1)**i)
    for s in(7.1,16.2,33.6,44.8,54,57.7,64.6,75.1):put(b,whoosh(),s-.25,.32)
    for s in(4.5,12.7,12.95,13.2,13.45,17.9,20.8,24.6,32.3,35.8,40.5,42.9,43.1,43.3,47.2,51.6,59.7,60.15,60.6,62.1,70.4,71.5,72.8,79.1,81.9):put(b,popS(),s,.4)
    out('tt_penicillin',b,load('tt.wav'),.42)
if which=='yt':
    D=137.2;b=np.zeros((int(D*SR),2));A0=146.83;sc=[1,9/8,5/4,3/2,5/3,2,9/4]
    pr=[[1,5/4,3/2],[2/3,5/6,1],[3/4,15/16,9/8],[8/9,10/9,4/3]]
    for i in range(int(D/7)+1):put(b,pad([A0*x for x in pr[i%4]],8.2),i*7,.26)
    k=3
    for i in range(int(D/.65)):
        if rng.random()<.5:k=int(np.clip(k+rng.integers(-2,3),0,6));put(b,pluck(A0*2*sc[k],1.6),i*.65,.11,rng.uniform(-.5,.5))
    for i in range(int(D/1.3)):put(b,kick(),i*1.3,.1)
    for s in(8.8,13.8,15.2,29.1,34.9,36.4,63.4,79.6,80.9,94.6,99.5,122.5):put(b,whoosh(),s-.2,.2)
    for s in(4.8,11.3,11.9,12.8,56.6,61.4,65.6,67.8,72,75.5,94.8,95.3,95.8,101.6,131.4,132.6,133.6):put(b,popS(),s,.3)
    out('yt_sky',b,load('yt.wav'),.5)
