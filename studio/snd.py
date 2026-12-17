import numpy as np,wave,subprocess
from scipy.signal import butter,sosfilt,sosfiltfilt
SR=48000;rng=np.random.default_rng(3)
def load(f):
    r=subprocess.run(['ffmpeg','-v','error','-i',f,'-af','highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=2,loudnorm=I=-15:TP=-2','-ar','48000','-ac','1','-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(r,np.float32)
def put(b,s,t,a=1,pan=0):
    i=int(t*SR);n=min(len(s),b.shape[0]-i)
    if n>0:b[i:i+n,0]+=s[:n]*a*(1-max(0,pan));b[i:i+n,1]+=s[:n]*a*(1+min(0,pan))
T=lambda d:np.arange(int(d*SR))/SR
def pad(fr,d,br=700):
    t=T(d);x=sum(np.sin(2*np.pi*f*k*t+rng.random()*6+.3*np.sin(2*np.pi*.2*t))/k**2 for f in fr for k in(1,2,3) for f in(f*.998,f*1.003))
    e=np.minimum(1,t/1.2)*np.minimum(1,(d-t)/1.2);return x*e/len(fr)/3
def pluck(f,d=2):
    t=T(d);return sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(1.6+k*1.3))/k for k in range(1,7))*np.minimum(1,t/.004)*.4
def noise(d,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),rng.standard_normal(int(d*SR)))
def whoosh():
    t=T(.5);return noise(.5,500,3500)*np.sin(np.pi*t/.5)**3
def kick():
    t=T(.25);return np.sin(2*np.pi*(45*t+6*(1-np.exp(-t*30))))*np.exp(-t*14)
def hat():t=T(.06);return noise(.06,6000,14000)*np.exp(-t*70)
def popS():t=T(.12);return np.sin(2*np.pi*(500*t+1800*t*t))*np.exp(-t*28)
def boom():t=T(1.6);return noise(1.6,35,260)*np.exp(-t*2.6)*3+noise(1.6,800,6000)*np.exp(-t*16)
def out(n,b,v,mu):
    env=sosfiltfilt(butter(1,3,fs=SR,output='sos'),np.abs(np.pad(v,(0,max(0,len(b)-len(v))))[:len(b)]));duck=1-.45*np.clip(env/.06,0,1)
    m=b*mu*duck[:,None];k=min(len(v),len(b));m[:k]+=v[:k,None]*.9
    f=int(1*SR);m[-f:]*=np.linspace(1,0,f)[:,None];pk=np.abs(m).max();m*=min(1,.93/pk)
    w=wave.open(n+'_mix.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((m*32767).astype('<i2').tobytes());w.close()
# fb: nature only, no instruments
D=52;b=np.zeros((D*SR,2));t=T(D)
for c in(0,1):
    b[:,c]+=noise(D,150,600)*(.6+.4*np.sin(2*np.pi*t/9+c))*.10
    b[:,c]+=noise(D,1500,7000)*np.clip((8.5-t)/3,0,1)*.07
for i in range(34):
    s=38.2+rng.random()*12;tt=T(.13);f=3100+rng.random()*1500;put(b,np.sin(2*np.pi*(f*tt+(900*rng.choice([-1,1]))*tt*tt*4))*np.sin(np.pi*tt/.13)**2,s,.035,rng.uniform(-.7,.7))
out('fb',b,load('fb.wav'),1)
# tt
D=44.6;b=np.zeros((int(D*SR),2));bt=60/104;ch=[[220,261.6,329.6],[174.6,220,261.6],[196,246.9,293.7],[164.8,196,246.9]]
n=int(D/bt)
for i in range(n):
    c=ch[(i//4)%4];put(b,kick(),i*bt,.5) if i%2==0 else put(b,noise(.14,900,5000)*np.exp(-T(.14)*30),i*bt,.16)
    put(b,hat(),(i+.5)*bt,.12)
    put(b,pluck(c[0]/2,.5),i*bt,.3)
    for j in(0,1):put(b,pluck(c[(i*2+j)%3]*2,.5),(i+j/2)*bt,.16,.4*(-1)**j)
for s in(5.25,15.35,22.95,27.3,34.4,37.55):put(b,whoosh(),s-.25,.35)
for s in(8.38,8.55,8.72,11.26,13.8,21,36.4,40.5,42.6):put(b,popS(),s,.5)
for s in(16.4,17.35,18.2):put(b,boom(),s,.45)
out('tt',b,load('tt.wav'),.5)
# yt
D=113.5;b=np.zeros((int(D*SR),2));A=146.83;sc=[1,9/8,5/4,3/2,5/3,2,9/4]
pr=[[1,3/2,2],[5/6,5/4,5/3],[2/3,1,4/3],[3/4,9/8,3/2]]
for i in range(int(D/6)+1):put(b,pad([A*x for x in pr[i%4]],7.2),i*6,.3)
k=0
for i in range(int(D/.75)):
    if rng.random()<.62:k=int(np.clip(k+rng.integers(-2,3),0,6));put(b,pluck(A*2*sc[k],2),i*.75,.17,rng.uniform(-.5,.5))
for i in range(int(D/1.5)):put(b,kick(),i*1.5,.16)
for s in(8.3,14.85,17.5,23.9,31.6,39.2,42.9,47.5,53.5,57,62.8,70.6,75.7,78.9,83.8,86.9,90.3,95.7,101.7,104.1):put(b,whoosh(),s-.2,.2)
for s in(8.47,9.87,11.16,30.2,41.4,90.5,107.06,109.2,110.3):put(b,popS(),s,.35)
out('yt',b,load('yt.wav'),.55)
