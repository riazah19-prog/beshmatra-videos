# YouTube 2026-12-24 (why the sea is salty): original calm bed composed here (pad + sparse plucks + soft surf), no drums, nothing sampled.
import numpy as np
exec(open('snd.py').read().split('# fb:')[0])
rng=np.random.default_rng(1224)
D=125.6;b=np.zeros((int(D*SR),2));A0=146.83  # D
pr=[[1,5/4,3/2,15/8],[2/3,5/6,1,5/4],[3/4,15/16,9/8,3/2],[5/6,1,5/4,3/2]]  # Dmaj7 Gmaj7 A Bm7
for i in range(int(D/7)+1):put(b,pad([A0*x for x in pr[i%4]],8.4),i*7,.24)
sc=[1,9/8,5/4,3/2,5/3,2,9/4,5/2];k=3
for i in range(int(D/.9)):
    if rng.random()<.4:
        k=int(np.clip(k+rng.integers(-2,3),0,7));put(b,pluck(A0*2*sc[k],2.4)*.8,i*.9,.12,rng.uniform(-.6,.6))
t=T(D)
for c in(0,1):b[:,c]+=noise(D,150,900)*(.5+.5*np.sin(2*np.pi*t/8+c))*.025
for s in(11.91,29.42,63.74,90.24,108.13):put(b,whoosh(),s-.25,.12)
b=sosfilt(butter(2,6000,fs=SR,output='sos'),b,axis=0)
out('yt_sagor',b,load('yt_sagor.wav'),.6)
