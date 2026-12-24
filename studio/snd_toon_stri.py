# Calm music for tt_toon_*: composed here, nothing sampled. Warm pad + sparse soft bells/piano, no drums. Voice gets the pauses listed in INS (same list as the scene file).
# New video: copy this file, change NAME, D, INS, the chords `ch`, the melody `mel` and the seed.
import numpy as np
exec(open('snd.py').read().split('# fb:')[0])
from scipy.signal import fftconvolve
NAME='tt_toon_stri';RAW='toon_stri_raw.wav';D=73;rng=np.random.default_rng(77)
INS=[[5.6,.4],[13.6,.5],[15.35,.6],[17.75,1.4],[21.95,.8],[25.5,1.2],[43.6,.8],[47.0,.6],[54.7,1.5],[59.2,.6]]
v0=load(RAW);p=[];a=0
for s,d in INS:p+=[v0[a:int(s*SR)],np.zeros(int(d*SR),np.float32)];a=int(s*SR)
v=np.concatenate(p+[v0[a:]]);n=int(D*SR);t=np.arange(n)/SR;mus=np.zeros((n+SR*5,2))
N=lambda m:440*2**((m-69)/12)
def add(o,s):
    i=int(s*SR);k=min(len(o),len(mus)-i)
    if k>0:mus[i:i+k]+=o[:k]
def spad(fr,d):
    tt=T(d);o=np.zeros((len(tt),2))
    for f in fr:
        for c in(0,1):
            for det in(-.002,.0017):
                for k,am in((1,1),(2,.24),(3,.07)):o[:,c]+=am*np.sin(2*np.pi*f*k*(1+det*(1 if c else -1))*tt+rng.random()*6.28)
    e=np.minimum(1,tt/2.4)*np.minimum(1,(d-tt)/2.6);return o*(e*e*(3-2*e))[:,None]/len(fr)
def bell(f):
    tt=T(3.4);return sum(am*np.sin(2*np.pi*f*k*tt)*np.exp(-tt*(1.1+.8*k)) for k,am in((1,1),(2,.34),(3,.13)))*(1-np.exp(-tt/.012))*np.minimum(1,(3.4-tt)/.4)
ch=[(45,52,57,60),(41,53,57,60),(48,52,55,64),(43,50,55,59)] # Am F C G, sad then hopeful
mel=[(0,76),(2.1,72),(4,71),(6.2,69),(7.4,72),(9.3,69),(11.2,65),(14,67),(16,72),(18.2,76),(21,74),(23,71),(25.2,67)]
i=0
while i*7<D:add(spad([N(x) for x in ch[i%4]],min(9.6,D-i*7+3))*.34,max(0,i*7-1.1));i+=1
for r in range(3):
    for s,m in mel:
        s2=s+r*28+.3
        if s2<D-3:
            q=rng.uniform(-.35,.35);x=bell(N(m))*.17*rng.uniform(.8,1);add(np.stack([x*(1-max(0,q)),x*(1+min(0,q))],1),s2)
ir=T(2.8);w=[]
for c in(0,1):
    h=sosfilt(butter(2,[180,4200],'band',fs=SR,output='sos'),rng.standard_normal(len(ir)))*np.exp(-ir*2.3);h/=np.sqrt((h**2).sum());w.append(fftconvolve(mus[:,c],h)[:n])
b=mus[:n]*.62+np.stack(w,1)*.34;b=sosfilt(butter(2,5200,fs=SR,output='sos'),b,axis=0);b*=.10/np.sqrt((b**2).mean())
for c in(0,1):b[:,c]+=noise(D,250,1100)[:n]*(.6+.4*np.sin(2*np.pi*t/7+c))*.008
# falling plate, soft
for k_,(f_,d_) in enumerate([(2100,0),(2750,.03),(3400,.06),(1850,.13),(3050,.2)]):
    tt=T(.5);put(b,np.sin(2*np.pi*f_*tt)*np.exp(-tt*16)+noise(.5,2500,9000)*np.exp(-tt*40)*.5,19.35+d_,.07,.2)
for i in range(16): # morning birds
    s=57+rng.random()*(D-60);f=3000+rng.random()*1500;q=rng.uniform(-.8,.8)
    for j in range(rng.integers(1,4)):
        tt=T(.12);put(b,np.sin(2*np.pi*(f*tt+900*rng.choice([-1,1])*tt*tt*4))*np.sin(np.pi*tt/.12)**2,s+j*.17,.010,q)
b[-int(2.5*SR):]*=np.linspace(1,0,int(2.5*SR))[:,None]**1.3
out(NAME,b,v,1)
