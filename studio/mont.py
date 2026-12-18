import sys,glob
from PIL import Image
fs=sorted(glob.glob(f'st/{sys.argv[1]}_*.jpg'));im0=Image.open(fs[0]);w,h=im0.size;s=float(sys.argv[3]) if len(sys.argv)>3 else .25
ims=[Image.open(f).resize((int(w*s),int(h*s))) for f in fs];cols=int(sys.argv[4]) if len(sys.argv)>4 else len(ims);rows=(len(ims)+cols-1)//cols
m=Image.new('RGB',(int(w*s)*cols,int(h*s)*rows));[m.paste(im,((i%cols)*int(w*s),(i//cols)*int(h*s))) for i,im in enumerate(ims)];m.save(sys.argv[2])
