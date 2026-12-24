# median pitch of a voice file: about 85-155 Hz = male, 165-255 Hz = female
import sys,subprocess,numpy as np
for f in sys.argv[1:]:
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ar','16000','-ac','1','-f','f32le','-'],capture_output=True).stdout,np.float32);o=[]
    for i in range(0,len(x)-1024,400):
        w=x[i:i+1024]
        if np.sqrt((w**2).mean())<.03:continue
        w=(w-w.mean())*np.hanning(1024);a=np.fft.irfft(np.abs(np.fft.rfft(w,4096))**2)[:400];a/=a[0];k=45+a[45:260].argmax()
        if a[k]>.45:o.append(16000/k)
    print(f,round(float(np.median(o))),'Hz',np.percentile(o,[10,90]).round())
