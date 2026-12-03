# Alinha um MP3 do ElevenLabs às frases do roteiro (escolhe as pausas que são quebras de frase) e grava um WAV limpo:
# frases separadas por 1,0 s de silêncio e pausas internas encurtadas para 0,35 s. Uso: align_voice.py in.mp3 roteiro.txt out.wav
import sys,numpy as np,subprocess,math
SR=44100
src,txt,out=sys.argv[1:4]
B=' <break time="1s"/> '
L=open(txt).read().split(B);n=len(L)
raw=subprocess.run(["ffmpeg","-loglevel","error","-i",src,"-ac","1","-ar",str(SR),"-f","s16le","-"],capture_output=True,check=True).stdout
a=np.frombuffer(raw,np.int16).astype(np.float32)/32768
win=int(.02*SR);fr=np.sqrt(np.convolve(a*a,np.ones(win)/win,mode="same"))[::win];v=fr>0.012
idx=np.where(v)[0];first,last=idx[0],idx[-1]
gaps=[];i=first
while i<last:
    if not v[i]:
        j=i
        while j<last and not v[j]:j+=1
        if (j-i)*.02>=0.45:gaps.append((i,j))
        i=j
    else:i+=1
G=len(gaps);c=np.array([len(x) for x in L],float)
starts=[first]+[g[1] for g in gaps];ends=[g[0] for g in gaps]+[last]
def voiced(si,ei): # voiced length from start of piece si to end of piece ei
    return (ends[ei]-starts[si])*.02
r=voiced(0,G)/c.sum()
INF=1e18;dp=[[INF]*(G+1) for _ in range(n)];bk=[[None]*(G+1) for _ in range(n)]
for e in range(G+1):
    d=voiced(0,e);dp[0][e]=math.log(d/(c[0]*r))**2
for k in range(1,n):
    for e in range(k,G+1):
        best=INF;arg=None
        for s in range(k,e+1):
            prev=dp[k-1][s-1]
            if prev>=INF:continue
            d=voiced(s,e);cost=prev+math.log(d/(c[k]*r))**2
            if cost<best:best=cost;arg=s
        dp[k][e]=best;bk[k][e]=arg
segs=[];e=G
for k in range(n-1,-1,-1):
    s=bk[k][e] if k>0 else 0;segs.append((s,e));e=s-1
segs=segs[::-1]
sil=np.zeros(int(1.0*SR),np.float32);short=np.zeros(int(.35*SR),np.float32);pad=int(.04*SR)
outp=[np.zeros(int(.3*SR),np.float32)]
for k,(s,e) in enumerate(segs):
    for p in range(s,e+1):
        a0=max(0,starts[p]*win-pad);a1=min(len(a),(ends[p]+1)*win+int(.08*SR))
        outp.append(a[a0:a1])
        if p<e:outp.append(short)
    outp.append(sil)
y=np.concatenate(outp)
subprocess.run(["ffmpeg","-loglevel","error","-y","-f","f32le","-ar",str(SR),"-ac","1","-i","-",out],input=y.tobytes(),check=True)
ds=[voiced(s,e) for s,e in segs]
print(out,n,'frases; custo %.3f'%dp[n-1][G])
for d,x in zip(ds,L):print('  %.2fs %.3f %s'%(d,d/len(x),x[:55]))
