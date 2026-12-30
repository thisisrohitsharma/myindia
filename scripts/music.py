"""Makes public/audio/desh.mp3: an original instrumental for the site, so no licence is needed.
The melody was written for this site in the mood of raga Desh. Needs numpy and ffmpeg. Run: python3 scripts/music.py"""
import numpy as np, subprocess, os, wave
SR=44100; BPM=80; B=60/BPM; BARS=32; SA=293.66; rng=np.random.default_rng(26)
N=int((BARS*4*B)*SR); L=np.zeros(N+SR*6); R=np.zeros(N+SR*6); WL=L.copy(); WR=R.copy()
hz=lambda s:SA*2**(s/12)
def put(x,t,pan=0,g=1.,wet=.3):
    i=int(t*SR); j=min(i+len(x),len(L)); x=x[:j-i]*g; a=(pan+1)*np.pi/4
    L[i:j]+=x*np.cos(a); R[i:j]+=x*np.sin(a); WL[i:j]+=x*np.cos(a)*wet; WR[i:j]+=x*np.sin(a)*wet
def smooth(x,k): return np.convolve(x,np.ones(k)/k,'same')
def flute(notes,t0,g=1.,octv=0):
    """One breath line: pitch glides between notes, like a bansuri."""
    d=sum(n[1] for n in notes)*B; n=int(d*SR); f=np.zeros(n); e=np.zeros(n); p=0; last=None
    for s,b in notes:
        a,z=int(p*B*SR),min(n,int((p+b)*B*SR)); p+=b
        if s is None: f[a:z]=hz(last or 0); continue
        f[a:z]=hz(s); m=z-a; q=np.linspace(0,1,m); e[a:z]=np.minimum(1,q*m/(SR*.07))*np.minimum(1,(1-q)*m/(SR*.05)+.55)*(.86+.14*np.sin(np.pi*q)); last=s
    f=smooth(np.pad(f,2000,'edge'),int(SR*.045))[2000:-2000]*2**octv; e=smooth(e,int(SR*.03)); t=np.arange(n)/SR
    vib=1+.0045*np.sin(2*np.pi*5.1*t)*smooth(e,int(SR*.25)); ph=2*np.pi*np.cumsum(f*vib)/SR
    br=rng.standard_normal(n); br=smooth(br,5)-smooth(br,40)
    x=e*(np.sin(ph)+.34*np.sin(2*ph+.4)+.13*np.sin(3*ph)+.04*np.sin(4*ph)+.10*br); put(x,t0,-.08,.17*g,.5)
def pluck(s,t,g=1.,dur=2.2,pan=.3,bright=.5):
    f=hz(s); n=int(dur*SR); k=np.arange(n)/SR; x=sum(np.sin(2*np.pi*f*h*(1+.00035*h*h)*k+h)*np.exp(-k*(1.7+h*1.15))*bright**(h-1) for h in range(1,8)); x*=np.minimum(1,k/.003); put(x,t,pan,.085*g,.45)
def tanpura(t,s,g):
    f=hz(s)/2; n=int(5*SR); k=np.arange(n)/SR; x=sum(np.sin(2*np.pi*f*h*k+h*h)*np.exp(-k*(.55+.05*h))*(1/h**.75)*(1+.5*np.sin(2*np.pi*(.22+.05*h)*k)) for h in range(1,15)); x*=np.minimum(1,k/.02); put(x,t,.0,.02*g,.35)
def strings(ch,t,d,g):
    n=int((d+.9)*SR); k=np.arange(n)/SR; e=np.minimum(1,k/.7)*np.minimum(1,np.maximum(0,(d+.9-k)/.9))
    for s in ch:
        for det,pan in((-.0025,-.6),(0,.1),(.003,.6)):
            f=hz(s-12)*(1+det); x=sum(np.sin(2*np.pi*f*h*k+h*1.7+pan)/h**1.7 for h in range(1,9)); put(x*e,t,pan,.0125*g,.5)
def drum(t,g,low=62,dec=9.):
    n=int(.7*SR); k=np.arange(n)/SR; x=np.sin(2*np.pi*(low*k+low*.55/18*(1-np.exp(-18*k))*1.6))*np.exp(-k*dec); put(x,t,-.05,.27*g,.18)
def snare(t,g):
    n=int(.16*SR); k=np.arange(n)/SR; x=smooth(rng.standard_normal(n),3)*np.exp(-k*32)+.5*np.sin(2*np.pi*196*k)*np.exp(-k*28); put(x,t,.22,.045*g,.3)
def bell(t,g):
    n=int(1.6*SR); k=np.arange(n)/SR; put(sum(np.sin(2*np.pi*f*k)*np.exp(-k*d) for f,d in((2350,3),(3540,4.5),(5190,7))),t,.5,.007*g,.6)
_=None
A=[[(2,1),(5,1),(7,1.5),(9,.5)],[(7,3),(_,1)],[(5,1),(7,1),(11,1.5),(12,.5)],[(12,3),(_,1)],[(14,1),(12,.5),(10,.5),(9,1),(7,1)],[(9,.5),(7,.5),(5,1),(4,1),(2,1)],[(4,1),(2,.5),(-1,.5),(0,2)],[(0,3),(_,1)]]
H=[[(7,1),(11,1),(12,1),(14,1)],[(16,.5),(14,.5),(12,2.5),(_,.5)],[(14,1),(17,.5),(16,.5),(14,1),(12,1)],[(11,1),(12,2.5),(_,.5)],[(14,1.5),(12,.5),(10,1),(9,1)],[(7,1.5),(9,.5),(5,1),(7,1)],[(9,.5),(7,.5),(5,.5),(4,.5),(2,1),(4,.5),(2,.5)],[(0,3.5),(_,.5)]]
I,IV,V=(0,4,7,12),(0,5,9,12),(-1,2,7,11)
CA=[V,I,V,I,IV,IV,V,I]; CH=[V,I,IV,I,IV,V,IV,I]
bar=4*B
for b in range(BARS): 
    for q,s in enumerate((-5,0,0,-12)): tanpura((b*4+q)*B,s,1)
def section(b0,M,C,fl,pl,st,dr):
    for b,(m,c) in enumerate(zip(M,C)):
        t=(b0+b)*bar
        if fl: flute(m,t,fl)
        if st: strings(c,t,bar,st)
        if pl:
            for i,x in enumerate((0,1,2,3,2,1,2,1)): pluck(c[x],t+i*B/2,pl*(1 if i%4==0 else .7),pan=.35-.1*i)
        if dr:
            drum(t,dr); drum(t+2.5*B,dr*.6,74,12); drum(t+2*B,dr*.8)
            for q,g in((1,1),(3,1),(3.5,.55),(3.75,.55)): snare(t+q*B,dr*g)
            if b%4==0: bell(t,dr)
section(0,A,CA,1,.55,.55,0); section(8,A,CA,1,.9,.9,.6); section(16,H,CH,1.05,1,1.2,1); section(24,A,CA,1,.8,1,.55)
ir=int(2.3*SR); k=np.arange(ir)/SR
def rev(x): 
    h=rng.standard_normal(ir)*np.exp(-k*2.9); h=smooth(h,6); h/=np.sqrt((h**2).sum()); n=1<<int(np.ceil(np.log2(len(x)+ir))); return np.fft.irfft(np.fft.rfft(x,n)*np.fft.rfft(h,n),n)[:len(x)]
L+=.5*rev(WL); R+=.5*rev(WR)
# Fold the tail back to the start so the loop has no gap.
for x in(L,R): x[:len(x)-N]+=x[N:]
S=np.stack([L[:N],R[:N]]); S/=np.abs(S).max(); S=np.tanh(S*1.5)/np.tanh(1.5)*.8
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')); os.makedirs('public/audio',exist_ok=True)
with wave.open('/tmp/desh.wav','wb') as w: w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((S.T*32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/desh.wav','-c:a','libmp3lame','-b:a','96k','public/audio/desh.mp3'],check=True)
