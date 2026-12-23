# FB 2026-12-23 namaz: nature only (river water, birds by day, crickets at night). No music, no instruments.
import numpy as np
exec(open('snd.py').read().split('# fb:')[0])
v=load('fb_namaz.wav')
D=52.3;n=int(D*SR);b=np.zeros((n,2));t=T(D)
day=np.clip(np.minimum((t-3)/4,(37-t)/4),0,1);night=np.clip((t-37)/4,0,1)+np.clip((4-t)/3,0,1)*.6
for c in(0,1):
    # river: low rush + babble (modulated band noise)
    b[:,c]+=noise(D,120,500)*(.75+.25*np.sin(2*np.pi*t/6.3+c*1.7))*.08
    bab=noise(D,700,2600);m=sosfiltfilt(butter(1,6,fs=SR,output='sos'),np.abs(rng.standard_normal(n)))
    b[:,c]+=bab*np.clip(m/1.2,0,1.4)*.05
    b[:,c]+=noise(D,3000,8000)*.006
# birds in the day
for i in range(70):
    s=3+rng.random()*33;f=2800+rng.random()*1800;p=rng.uniform(-.8,.8);a=.03*np.interp(s,t,day)
    for j in range(rng.integers(1,4)):
        tt=T(.12);put(b,np.sin(2*np.pi*(f*tt+900*rng.choice([-1,1])*tt*tt*4))*np.sin(np.pi*tt/.12)**2,s+j*.16,a,p)
# crickets at night (pulsed high tone)
for c,(f,ph) in enumerate([(4300,0),(4650,.3)]):
    tone=np.sin(2*np.pi*f*t)*(np.sin(2*np.pi*28*t+ph)>0.2)*(np.sin(2*np.pi*.9*t+ph*5)>-.2)
    b[:,c]+=tone*night*.012
out('fb_namaz',b,v,1)
