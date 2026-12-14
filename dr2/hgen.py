import numpy as np
from PIL import Image
from scipy import ndimage as nd
M=np.load('masks.npy'); N=512; S=1250.0
def rs(m): return np.asarray(Image.fromarray((m*255).astype(np.uint8)).resize((N,N),Image.BILINEAR)).astype(np.float32)/255
land,inl,reef=rs(M[0]),rs(M[1]),rs(M[2]); px=S/N
dist=nd.distance_transform_edt(land>.5)*px
yy,xx=np.mgrid[0:N,0:N]/N; rng=np.random.default_rng(3)
def fbm(o=5,sc=6):
    t=np.zeros((N,N))
    for i in range(o):
        f=sc*2**i; z=rng.standard_normal((int(f)+2,int(f)+2)); t+=np.asarray(Image.fromarray(z.astype(np.float32)).resize((N,N),Image.BICUBIC))/(1.8**i)
    return t
n=fbm()
def bump(cx,cy,r,ht,plat=0):
    d=np.hypot(xx-cx,yy-cy)/r; v=np.cos(np.clip(d,0,1)*np.pi)*.5+.5
    if plat: v=np.minimum(v/plat,1)
    return v*ht
dmask=nd.gaussian_filter(((xx>.5)&(yy>.34)&(yy<.62)).astype(float),12)
h=1.2+6*(1-np.exp(-dist/70))+n*1.6*np.clip(dist/40,0,1)*(1-.5*dmask)
h+=bump(.424,.362,.12,30,plat=.55)+bump(.647,.115,.11,78)+bump(.6,.1,.06,30)+bump(.761,.27,.085,62)+bump(.6,.25,.17,14)+bump(.55,.33,.1,8)
h+=bump(.25,.2,.12,6)+bump(.3,.75,.13,5)+bump(.12,.45,.08,5)
h=np.where(land>.5,h,np.where(reef>.4,-1.3+n*.3,-12))
riv=np.clip(nd.gaussian_filter(inl,1.2)*1.6,0,1); h=h*(1-riv)-3.2*riv
h=nd.gaussian_filter(h,.8); np.save('h_new.npy',h.astype(np.float32)); print(h.min(),h.max())
q=np.clip((h+20)*500,0,65535).astype(np.uint16); Image.fromarray(np.stack([q>>8,q&255,np.zeros_like(q)],-1).astype(np.uint8)).save('dr2_height.png')
gy,gx=np.gradient(h,px); ls=np.clip((-gx*.6-gy*.6+1)/np.sqrt(1+gx**2+gy**2)*.75,0,1); g=(.45+.5*ls)
img=np.where(h[...,None]>0,np.stack([g,g,g],-1)*255,np.array([70,95,120])*np.clip(1+h[...,None]/40,.6,1))
Image.fromarray(img.astype(np.uint8)).resize((768,768)).save('preview.jpg',quality=85)
