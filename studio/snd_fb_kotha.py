# FB 2026-12-24 kind words: nature only (meadow wind, birds by day, crickets at dusk). No music, no instruments.
import numpy as np
exec(open('snd.py').read().split('# fb:')[0])
v=load('fb_kotha.wav')
D=44.5;n=int(D*SR);b=np.zeros((n,2));t=T(D)
day=np.clip((32-t)/5,0,1);dusk=np.clip((t-31)/5,0,1)
for c in(0,1):
    # soft wind through grass and leaves (slowly swelling band noise)
    b[:,c]+=noise(D,200,900)*(.55+.45*np.sin(2*np.pi*t/7.1+c*1.3))*.06
    b[:,c]+=noise(D,1800,6000)*(.5+.5*np.sin(2*np.pi*t/5.3+c))*.012
for i in range(55):
    s=1+rng.random()*30;f=2600+rng.random()*2000;p=rng.uniform(-.8,.8);a=.03*np.interp(s,t,day)
    for j in range(rng.integers(1,4)):
        tt=T(.12);put(b,np.sin(2*np.pi*(f*tt+900*rng.choice([-1,1])*tt*tt*4))*np.sin(np.pi*tt/.12)**2,s+j*.16,a,p)
for c,(f,ph) in enumerate([(4200,0),(4550,.3)]):
    tone=np.sin(2*np.pi*f*t)*(np.sin(2*np.pi*27*t+ph)>0.2)*(np.sin(2*np.pi*.85*t+ph*5)>-.2)
    b[:,c]+=tone*dusk*.011
out('fb_kotha',b,v,1)
