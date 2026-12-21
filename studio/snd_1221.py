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
    # nature only: river water, breeze through rice, morning birds
    D=39.4;b=np.zeros((int(D*SR),2));t=T(D)
    for c in(0,1):
        b[:,c]+=noise(D,300,1400)*(.6+.4*np.sin(2*np.pi*t/5.3+c*1.7))*.05
        b[:,c]+=noise(D,2500,7000)*(.5+.5*np.sin(2*np.pi*t/7.7+c))*.012
        b[:,c]+=noise(D,120,500)*(.6+.4*np.sin(2*np.pi*t/8.5+c*2))*.05
    chirps(b,34,.3,D-1.5,.03);out('fb_shukr',b,load('fb.wav'),1)
if which=='tt':
    # nature only: dry wind, well drips and water, birds on the roof. No music, no beat.
    D=77.4;b=np.zeros((int(D*SR),2));t=T(D)
    def seg(a,z,f=.5):return np.clip((t-a)/f,0,1)*np.clip((z-t)/f,0,1)
    wind=np.maximum.reduce([seg(-1,16.2),seg(18.6,30.4),seg(37,54.6)])
    well=np.maximum(seg(16,18.9),seg(30.1,37.3));city=seg(54.2,78.5)
    for c in(0,1):
        b[:,c]+=noise(D,130,650)*(.55+.45*np.sin(2*np.pi*t/6+c*1.5))*.09*wind
        b[:,c]+=noise(D,400,2200)*(.6+.4*np.sin(2*np.pi*t/1.3+c))*.05*well
        b[:,c]+=noise(D,200,900)*(.6+.4*np.sin(2*np.pi*t/7+c))*.05*city
        b[:,c]+=noise(D,500,2600)*(.5+.5*np.sin(2*np.pi*t*3.1))*.05*seg(37.6,39.3,.2)
    for a,z in((16.4,18.6),(30.6,37)):
        for i in range(int((z-a)*2.6)):put(b,drip(700+rng.random()*700),a+rng.random()*(z-a),.09,rng.uniform(-.6,.6))
    for s in(33,33.4,33.8,38,38.4,38.8,58.9,59.2):put(b,drip(600),s,.12)
    chirps(b,8,39.6,53.5,.02);chirps(b,42,54.6,75.8,.032);out('tt_dog',b,load('tt.wav'),1)
if which=='yt':
    D=138.2;b=np.zeros((int(D*SR),2));A0=155.56;sc=[1,9/8,5/4,3/2,5/3,2,9/4]
    pr=[[1,5/4,3/2],[5/6,1,5/4],[2/3,5/6,1],[3/4,15/16,9/8]]
    for i in range(int(D/6.4)+1):put(b,pad([A0*x for x in pr[i%4]],7.6),i*6.4,.25)
    k=3
    for i in range(int(D/.64)):
        if rng.random()<.5:k=int(np.clip(k+rng.integers(-2,3),0,6));put(b,pluck(A0*2*sc[k],1.5),i*.64,.1,rng.uniform(-.5,.5))
    for i in range(int(D/1.28)):put(b,kick(),i*1.28,.1)
    for s in(9.7,14.8,17.8,29.3,33.4,38.3,41.7,46.4,57.7,64.3,73.1,77,84.45,90.05,93.1,98.05,103.05,110.35,116.3,118.4,127.1):put(b,whoosh(),s-.2,.2)
    for s in(5.5,12.45,13.15,13.9,19.5,22.7,25.6,27.5,31.55,32.45,37.6,47,49.6,54.6,56.2,60.7,60.85,61,61.15,68.3,82.9,84.5,91.9,92.1,93.3,100.8,108.4,110.4,114.4,116.4,125.2,130,133.6,135.05):put(b,popS(),s,.3)
    out('yt_compass',b,load('yt.wav'),.5)
