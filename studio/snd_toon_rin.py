# Calm music for tt_toon_*: composed here, nothing sampled. Warm pad + sparse soft bells/piano, no drums. Voice gets the pauses listed in INS (same list as the scene file).
# New video: copy this file, change NAME, D, INS, the chords `ch`, the melody `mel` and the seed.
import numpy as np
exec(open('snd.py').read().split('# fb:')[0])
from scipy.signal import fftconvolve
NAME='tt_toon_rin';RAW='toon_rin_raw.wav';D=84.0;rng=np.random.default_rng(2291)
INS=[[9.0,.5],[42.9,.8],[54.3,.7],[63.0,.5]]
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
ch=[(50,57,62,65),(46,53,58,62),(43,55,58,62),(45,52,57,61)] # Dm Bb Gm A: the debt and the sea
ch2=[(41,53,57,60),(48,52,55,64),(46,53,58,62),(41,53,57,65)] # F C Bb F: trust kept, hope
mel=[(0,74),(1.8,77),(3.6,76),(5.2,74),(7,69),(9,72),(10.6,74),(12.4,70),(14.5,69),(16.2,65),(18,67),(20,69),(22.2,74),(24.5,73)]
i=0
while i*7<D:add(spad([N(x) for x in (ch if i*7<52 else ch2)[i%4]],min(9.6,D-i*7+3))*.34,max(0,i*7-1.1));i+=1
for r in range(4):
    for s0,mm in mel:
        s2=s0+r*26.5+.4
        if s2<D-3:
            if s2>52:mm=mm-1 if mm in(73,61) else mm
            q=rng.uniform(-.35,.35);x=bell(N(mm))*.16*rng.uniform(.8,1);add(np.stack([x*(1-max(0,q)),x*(1+min(0,q))],1),s2)
ir=T(2.8);w=[]
for c in(0,1):
    h=sosfilt(butter(2,[180,4200],'band',fs=SR,output='sos'),rng.standard_normal(len(ir)))*np.exp(-ir*2.3);h/=np.sqrt((h**2).sum());w.append(fftconvolve(mus[:,c],h)[:n])
b=mus[:n]*.62+np.stack(w,1)*.34;b=sosfilt(butter(2,5200,fs=SR,output='sos'),b,axis=0);b*=.10/np.sqrt((b**2).mean())
for c in(0,1):b[:,c]+=noise(D,250,1100)[:n]*(.6+.4*np.sin(2*np.pi*t/7+c))*.008
m_=lambda x:x+sum(d for a_,d in INS if x>a_)
sea_=np.zeros(n)
for c in(0,1):
    w_=noise(D,150,1400)*(.55+.45*np.sin(2*np.pi*t/6.5+c*1.7))**2*.03
    w_*=np.interp(t,[0,m_(54.3),m_(54.5),m_(63.1),m_(63.3),m_(72.6),m_(72.8),D],[1,1,0,0,1,1,0,0])
    b[:,c]+=w_[:n]
tt=T(1.2);put(b,noise(1.2,300,5000)*np.exp(-tt*4.5)*1.2,m_(41.0)+1.55,.05,-.2) # splash
for k_ in range(9): # saw strokes
    tt=T(.2);put(b,noise(.2,1500,7000)*np.sin(np.pi*tt/.2)**2,m_(50.43)+k_*.15,.02,.1)
for k_ in range(26): # coins
    tt=T(.25);f_=2600+rng.random()*2400;put(b,np.sin(2*np.pi*f_*tt)*np.exp(-tt*22),m_(51.45)+rng.random()*.9,.025,rng.uniform(-.6,.6))
for k_ in range(3): # phone buzz
    tt=T(.5);put(b,np.sin(2*np.pi*180*tt)*(np.sin(2*np.pi*30*tt)>0)*np.sin(np.pi*tt/.5),m_(72.8)+k_*.62,.02,0)
b[-int(2.5*SR):]*=np.linspace(1,0,int(2.5*SR))[:,None]**1.3
out(NAME,b,v,1)
