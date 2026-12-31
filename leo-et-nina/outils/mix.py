"""Assemble voix + musique + bruitages, ecrit timing.json et le .srt. usage: mix.py <wavs> <projet_remotion> <sortie_srt>"""
import sys,json,re,numpy as np,soundfile as sf
from script import S
W,P,SRT=sys.argv[1:4]; SR=24000; FPS=30; rng=np.random.default_rng(3)
GAP=.38; LEAD=.35; TAIL=.55; CARD=2.4
tl=[];sub=[];ev=[];clips=[];t=0;chn=0
for sid,ch,ls in S:
    start=t
    if ch: chn+=1; tl.append(dict(id='card',n=chn,ch=ch,start=round(t*FPS),beats=[0])); ev.append((t,'whoosh')); t+=CARD; start=t
    ev.append((t,'whoosh')); t+=LEAD; beats=[]
    for i,x in enumerate(ls):
        a,_=sf.read(f'{W}/{sid}_{i}.wav'); 
        nz=np.where(np.abs(a)>.01)[0]; a=a[max(0,nz[0]-600):nz[-1]+1800]
        beats.append(round((t-start)*FPS)); ev.append((t,'pop')); clips.append((t,a)); d=len(a)/SR; sub.append((t,t+d,x)); t+=d+GAP
    t+=TAIL-GAP; tl.append(dict(id=sid,start=round(start*FPS),beats=beats))
t+=11.5 # ecran de fin
tot=round(t*FPS)
for i,s in enumerate(tl): s['dur']=(tl[i+1]['start'] if i+1<len(tl) else tot)-s['start']
json.dump(dict(total=tot,scenes=tl),open(P+'/src/timing.json','w'),ensure_ascii=False,indent=1)
N=int((tot/FPS)*SR); V=np.zeros(N); F=np.zeros(N); M=np.zeros(N)
def add(b,t,a):
    i=int(t*SR); a=a[:max(0,N-i)]; b[i:i+len(a)]+=a
for x,a in clips: add(V,x,a)
def env(n,at,k): q=np.arange(n)/SR; return np.minimum(1,q/at)*np.exp(-q*k)
def pop(): n=int(.12*SR); q=np.arange(n)/SR; return np.sin(2*np.pi*(420*q+1500*q*q))*env(n,.003,38)
def whoosh():
    n=int(.4*SR); x=np.convolve(rng.normal(size=n),np.ones(14)/14,'same'); return x*np.sin(np.pi*np.arange(n)/n)**2
for x,k in ev: add(F,x,pop()*.16 if k=='pop' else whoosh()*.22)
# musique : Fmaj7 - Em7 - Dm7 - Cmaj7, plucks + basse
B=60/84; prog=[(41,[65,69,72,76]),(40,[64,67,71,74]),(38,[62,65,69,72]),(36,[60,64,67,71])]
hz=lambda m:440*2**((m-69)/12)
def tone(m,d,k,h): n=int(d*SR); q=np.arange(n)/SR; return sum(a*np.sin(2*np.pi*hz(m)*(j+1)*q) for j,a in enumerate(h))*env(n,.008,k)
hat=np.diff(rng.normal(size=1201))*env(1200,.001,110)
bt=0
while bt*B<t:
    c=prog[(bt//4)%4]; q=bt%4; x=bt*B
    if q in(0,2): add(M,x,tone(c[0],1.6,2.2,[.5,.2,.05]))
    if q==0:
        for m in c[1]: add(M,x,tone(m-12,3.2,.9,[.09,.03]))
    for h in(0,.5): add(M,x+h*B,tone(c[1][int(q*2+h*2+(bt//16))%4],.9,5,[.16,.05,.02]))
    if q%2: add(M,x+.02,hat*.05)
    bt+=1
M/=abs(M).max(); f=int(3*SR); M[-f:]*=np.linspace(1,0,f); 
e=np.convolve((abs(V)>.02).astype(float),np.ones(6000)/6000,'same'); duck=1-.55*np.clip(e*3,0,1)
V*=.8/abs(V).max(); mix=V+F+M*.17*duck; mix=np.tanh(mix*1.15)
sf.write(P+'/public/mix.wav',mix,SR)
# sous-titres, avec nombres en chiffres
R=[("mille neuf cent cinquante-cinq","1955"),("quinze mille euros","15 000 €"),("deux cent quatre-vingt-dix","290"),("dix-sept mille quatre cents","17 400"),("Deux mille quatre cents","2 400"),("deux mille trois cents","2 300"),("cent soixante-trois mille","163 000"),("quatre-vingt-un mille","81 000"),("vingt-quatre mille","24 000"),("deux cents euros","200 €"),("six pour cent","6 %"),("deux pour cent","2 %"),("Vingt euros","20 €"),("cent vingt-neuf mille","129 000"),("trente et un mille six cents","31 600"),("vingt-sept mille","27 000"),("quarante mille","40 000"),("trente mille","30 000"),("neuf mille","9 000"),("Neuf mille","9 000"),("trente pour cent","30 %"),("vingt euros par sortie","20 € par sortie"),("deux cents fois","200 fois"),("quarante euros","40 €"),("deux mille huit cents","2 800"),("mille huit cents","1 800"),("mille sept cents","1 700"),("cinq mille","5 000"),("deux mille","2 000"),("mille euros","1 000 €"),("cent quatre-vingts","180"),("quatre-vingt-quatre","84"),("cent cinquante","150"),("cinq cents","500"),("Soixante-quinze","75"),("cent vingt","120"),("cinquante","50"),("Cinquante","50"),("cinq pour cent","5 %"),("zéro pour cent","0 %"),("cent euros","100 €"),("vingt du mois","20 du mois"),("quinze euros","15 €"),("douze","12")]
ts=lambda x:f"{int(x//3600):02}:{int(x//60%60):02}:{int(x%60):02},{int(x%1*1000):03}"
with open(SRT,'w') as o:
    for i,(a,b,x) in enumerate(sub,1):
        for u,v in R: x=x.replace(u,v)
        x=re.sub(r'(\d) euros',r'\1 €',x); o.write(f"{i}\n{ts(a)} --> {ts(b)}\n{x}\n\n")
c=0
for s in tl:
    if s['id']=='card': print(ts(s['start']/FPS)[3:8],s['ch'])
print('durée',t, 'frames',tot)
