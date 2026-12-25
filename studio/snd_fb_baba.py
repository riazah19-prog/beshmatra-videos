# FB 2026-12-25 parents: nature only (winter dawn field: soft wind, distant cockerel-free birdsong, doves). No music, no instruments.
import numpy as np
exec(open('snd.py').read().split('# fb:')[0])
rng=np.random.default_rng(1724)
v=load('fb_baba.wav')
D=45.2;n=int(D*SR);b=np.zeros((n,2));t=T(D)
day=np.clip((t-8)/14,0,1)
for c in(0,1):
    b[:,c]+=noise(D,180,800)*(.5+.5*np.sin(2*np.pi*t/8.3+c*1.1))*.05
    b[:,c]+=noise(D,1500,5000)*(.5+.5*np.sin(2*np.pi*t/6.1+c))*.010
for i in range(70): # small birds, more as the sun rises
    s=1+rng.random()*42;f=2800+rng.random()*2200;p=rng.uniform(-.8,.8);a=.028*(.3+.7*np.interp(s,t,day))
    for j in range(rng.integers(1,5)):
        tt=T(.11);put(b,np.sin(2*np.pi*(f*tt+800*rng.choice([-1,1])*tt*tt*4))*np.sin(np.pi*tt/.11)**2,s+j*.15,a,p)
for s in(6,19,31,40): # soft dove coo (two low hoots)
    for j,(f,d) in enumerate([(420,.35),(380,.55)]):
        tt=T(d);x=np.sin(2*np.pi*f*tt+3*np.sin(2*np.pi*5*tt))*np.sin(np.pi*tt/d)**1.5;put(b,x,s+j*.5,.02,.5)
out('fb_baba',b,v,1)
