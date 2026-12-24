# Calm music for tt_toon_*: composed here, nothing sampled. Warm pad + sparse soft bells/piano, no drums. Voice gets the pauses listed in INS (same list as the scene file).
# New video: copy this file, change NAME, D, INS, the chords `ch`, the melody `mel` and the seed.
import numpy as np
exec(open('snd.py').read().split('# fb:')[0])
from scipy.signal import fftconvolve
NAME='tt_toon_kanta';RAW='toon_kanta_raw.wav';D=62.4;rng=np.random.default_rng(41)
INS=[[6.96,.8],[9.43,1],[13.35,1.3],[15.35,1.5],[17.45,2],[23.3,3.5],[30.5,.7],[36.55,.6],[42.3,.8]]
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
ch=[(53,60,65,69),(50,57,62,65),(46,53,62,65),(48,55,60,67)] # F Dm Bb Csus-ish
mel=[(0,72),(1.7,77),(3.4,76),(5.1,72),(7,74),(8.8,69),(10.5,72),(12.3,65),(14,70),(15.7,74),(17.5,77),(19.6,74),(21,72),(23,67),(24.7,72),(26.3,74)]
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
for i in range(30): # small birds
    s=rng.random()*(D-2);f=3000+rng.random()*1500;q=rng.uniform(-.8,.8)
    for j in range(rng.integers(1,4)):
        tt=T(.12);put(b,np.sin(2*np.pi*(f*tt+900*rng.choice([-1,1])*tt*tt*4))*np.sin(np.pi*tt/.12)**2,s+j*.17,.010,q)
b[-int(2.5*SR):]*=np.linspace(1,0,int(2.5*SR))[:,None]**1.3
out(NAME,b,v,1)
