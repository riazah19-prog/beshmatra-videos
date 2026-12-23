# YouTube 2026-12-23 (moon phases): original soft space bed composed here (pad + sparse bell-pluck), no drums, nothing sampled.
import numpy as np
exec(open('snd.py').read().split('# fb:')[0])
rng=np.random.default_rng(1223)
D=135.8;b=np.zeros((int(D*SR),2));A0=130.81  # C
pr=[[1,5/4,3/2,15/8],[5/6,1,5/4,3/2],[2/3,5/6,1,5/4],[3/4,15/16,9/8,3/2]]  # Cmaj7 Am7 Fmaj7 G
for i in range(int(D/7)+1):put(b,pad([A0*x for x in pr[i%4]],8.4),i*7,.26)
sc=[1,9/8,5/4,3/2,5/3,2,9/4,5/2];k=3
for i in range(int(D/.9)):
    if rng.random()<.42:
        k=int(np.clip(k+rng.integers(-2,3),0,7));put(b,pluck(A0*2*sc[k],2.4)*.8,i*.9,.13,rng.uniform(-.6,.6))
for s in(14.75,16.15,29.55,30.85,43.55,44.95,73.15,92.95,109.15,124.65):put(b,whoosh(),s-.25,.12)
b=sosfilt(butter(2,6000,fs=SR,output='sos'),b,axis=0)
out('yt_chand',b,load('yt_chand.wav'),.6)
