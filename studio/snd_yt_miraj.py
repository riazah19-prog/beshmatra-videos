# YouTube long 2026-12-25 (Isra and Mi'raj): soft ambient pad + night breeze, composed here, no beat, no melody instruments, nothing sampled.
import numpy as np,json
exec(open('snd.py').read().split('# fb:')[0])
rng=np.random.default_rng(1225)
D=json.load(open('miraj_timing.json'))['DUR'];b=np.zeros((int(D*SR)+SR,2));A0=110.0
pr=[[1,3/2,2,12/5],[4/5,6/5,8/5,2],[2/3,1,4/3,5/3],[3/4,9/8,3/2,15/8]]
i=0
while i*12<D:put(b,pad([A0*x for x in pr[i%4]],14.5,500),i*12,.16,rng.uniform(-.2,.2));i+=1
t=T(D+1)
for c in(0,1):b[:,c]+=noise(D+1,180,1100)*(.55+.45*np.sin(2*np.pi*t/11+c*1.7))*.02
b=sosfilt(butter(2,3500,fs=SR,output='sos'),b,axis=0)
fi=np.minimum(1,t/3)[:,None];b*=fi
out('yt_miraj',b,load('miraj_voice.wav'),.55)
