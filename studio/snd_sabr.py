# Original calm music (composed here, nothing sampled): warm pad + sparse soft felt-piano, D major pentatonic, no drums. Plus rain -> birds.
import numpy as np
exec(open('snd.py').read().split('# fb:')[0])
from scipy.signal import fftconvolve
v=load('tt_sabr.wav')
g=lambda s:np.zeros(int(s*SR),np.float32)
a,b_=int(25.65*SR),int(42.92*SR);v=np.concatenate([v[:a],g(4),v[a:b_],g(2),v[b_:]])
D=62.5;n=int(D*SR);mus=np.zeros((n+SR*4,2));t=T(D)
def spad(fr,d):
    tt=T(d);o=np.zeros((len(tt),2))
    for f in fr:
        for c in(0,1):
            for det in(-.0022,.0018):
                for k,am in((1,1),(2,.28),(3,.09)):o[:,c]+=am*np.sin(2*np.pi*f*k*(1+det*(1 if c else -1))*tt+rng.random()*6.28)
    e=np.minimum(1,tt/2.6)*np.minimum(1,(d-tt)/2.8);e=e*e*(3-2*e);return o*e[:,None]/len(fr)
def felt(f,vel=1):
    tt=T(3.6);s=sum(am*np.sin(2*np.pi*f*k*(1+.0004*k*k)*tt)*np.exp(-tt*(.9+.75*k)) for k,am in((1,1),(2,.42),(3,.16),(4,.07)))
    return s*(1-np.exp(-tt/.009))*vel*np.minimum(1,(3.6-tt)/.4)
N=lambda m:440*2**((m-69)/12)
ch=[(50,57,62,66),(47,54,62,66),(43,50,59,66),(45,52,59,64)] # D  Bm  Gmaj7  Asus
L_=7.8
def add(o,s):
    i=int(s*SR);k=min(len(o),len(mus)-i)
    if k>0:mus[i:i+k]+=o[:k]
i=0
while i*L_<D-1:
    d=min(L_+2.8,D-i*L_+2);add(spad([N(x) for x in ch[i%4]],d)*.34,max(0,i*L_-1.2));i+=1
mel=[(0,78),(1.5,74),(3.1,76),(5.2,69), (7.8,74),(9.6,71),(11.2,73),(13.3,66), (15.6,71),(17.2,74),(19,78),(21.4,76), (23.4,73),(25.2,76),(27,81),(29,76)]
for r in range(2):
    for s,m_ in mel:
        s2=s+r*31.2+.35
        if s2<D-3:
            p=rng.uniform(-.35,.35);x=felt(N(m_),.20*rng.uniform(.8,1));add(np.stack([x*(1-max(0,p)),x*(1+min(0,p))],1),s2)
            if rng.random()<.45:x=felt(N(m_-12),.10);add(np.stack([x,x],1),s2+.03)
# hall reverb
ir=T(3.2);w=[]
for c in(0,1):
    h=sosfilt(butter(2,[180,4200],'band',fs=SR,output='sos'),rng.standard_normal(len(ir)))*np.exp(-ir*2.1);h/=np.sqrt((h**2).sum());w.append(fftconvolve(mus[:,c],h)[:n])
b=mus[:n]*.62+np.stack(w,1)*.34
b=sosfilt(butter(2,5200,fs=SR,output='sos'),b,axis=0);b*=.17/np.sqrt((b**2).mean())*.62
rn=np.clip((16.5-t)/5,0,1);mo=np.clip((t-46)/5,0,1)
for c in(0,1):
    b[:,c]+=noise(D,900,6500)*(.8+.2*np.sin(2*np.pi*t/3.7+c))*.045*rn+noise(D,150,700)*.03*rn
    b[:,c]+=noise(D,250,1100)*(.6+.4*np.sin(2*np.pi*t/7+c))*.012
for i in range(26):
    s=47.5+rng.random()*13;f=3000+rng.random()*1500;p=rng.uniform(-.8,.8)
    for j in range(rng.integers(1,4)):
        tt=T(.12);put(b,np.sin(2*np.pi*(f*tt+900*rng.choice([-1,1])*tt*tt*4))*np.sin(np.pi*tt/.12)**2,s+j*.17,.018,p)
b[-int(3*SR):]*=np.linspace(1,0,int(3*SR))[:,None]**1.3
out('tt_sabr',b,v,1)
