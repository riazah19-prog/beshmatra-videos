import numpy as np,sys
exec(open('snd.py').read().split('# fb:')[0])
which=sys.argv[1]
if which=='fb':
    # nature only: desert night wind, crickets, soft water, dawn birds. No instruments.
    D=38.2;b=np.zeros((int(D*SR),2));t=T(D)
    night=np.clip((27-t)/5,0,1)
    for c in(0,1):
        b[:,c]+=noise(D,140,700)*(.6+.4*np.sin(2*np.pi*t/7+c*1.3))*.08
        b[:,c]+=noise(D,1200,3500)*(.5+.5*np.sin(2*np.pi*t/2.1+c*2.4))*.018
    for i in range(int(D*3.5)):
        s=i/3.5+rng.random()*.1
        if s>D-1:break
        a=float(np.interp(s,t[::480],night[::480]))
        if a<=0.01:continue
        tt=T(.2);put(b,np.sin(2*np.pi*4100*tt)*(np.sin(2*np.pi*28*tt)>0)*np.sin(np.pi*tt/.2),s,.028*a,rng.uniform(-.8,.8))
    for i in range(30):
        s=27+rng.random()*(D-28.5);tt=T(.15);f=3000+rng.random()*1600
        put(b,np.sin(2*np.pi*(f*tt+800*rng.choice([-1,1])*tt*tt*4))*np.sin(np.pi*tt/.15)**2,s,.035,rng.uniform(-.8,.8))
    out('fb_dua',b,load('fb.wav'),1)
if which=='tt':
    D=86.0;b=np.zeros((int(D*SR),2));bt=60/102;ch=[[196,246.9,293.7],[164.8,196,246.9],[174.6,220,261.6],[196,246.9,293.7]]
    for i in range(int(D/bt)):
        c=ch[(i//8)%4]
        if i%2==0:put(b,kick(),i*bt,.4)
        else:put(b,noise(.12,1200,6000)*np.exp(-T(.12)*34),i*bt,.12)
        put(b,hat(),(i+.5)*bt,.08)
        if i%2==0:put(b,pluck(c[0]/2,.6),i*bt,.25)
        put(b,pluck(c[i%3]*2,.45),i*bt+(bt/2 if i%4==1 else 0),.1,.35*(-1)**i)
    for s in(7.15,18.75,25.1,30.95,35.55,42.3,46.55,50,54,57.95,66,70.25,73.55,77.9):put(b,whoosh(),s-.25,.32)
    for s in(4.15,9.5,13.1,15.7,15.95,16.2,16.45,16.7,22.6,26.45,33.15,40.4,40.6,40.8,41.0,50.1,56.2,61.7,63.6,68.1,73.6,75.6,80.35,83.25):put(b,popS(),s,.4)
    put(b,boom(),45.5,.35)
    out('tt_microwave',b,load('tt.wav'),.42)
if which=='yt':
    D=143.4;b=np.zeros((int(D*SR),2));A0=164.81;sc=[1,9/8,5/4,3/2,5/3,2,9/4]
    pr=[[1,5/4,3/2],[3/4,15/16,9/8],[5/6,1,5/4],[8/9,10/9,4/3]]
    for i in range(int(D/7)+1):put(b,pad([A0*x for x in pr[i%4]],8.2),i*7,.25)
    k=2
    for i in range(int(D/.7)):
        if rng.random()<.5:k=int(np.clip(k+rng.integers(-2,3),0,6));put(b,pluck(A0*2*sc[k],1.6),i*.7,.1,rng.uniform(-.5,.5))
    for i in range(int(D/1.4)):put(b,kick(),i*1.4,.1)
    for s in(14.95,17.6,34.15,38.95,51.55,54.6,57.2,63.55,73.4,84.05,88.3,94.05,100.55,115.2,124.2,134.75):put(b,whoosh(),s-.2,.2)
    for s in(4.15,5.8,12.45,12.85,13.25,23.55,28.65,37.65,43.7,57.35,67.8,68.15,68.5,68.85,72.2,77.1,87.4,89.1,102.95,106.3,110.35,107.25,112.5,115.2,121.55,127.9,129.2,133.15,133.4,137.8,139.1,140.6):put(b,popS(),s,.3)
    out('yt_leap',b,load('yt.wav'),.5)
