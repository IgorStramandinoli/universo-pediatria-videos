"""Mesma voz e mesmos parâmetros do gerar_voz.py, com conferência automática: o Whisper ouve cada frase e refaz a que saiu diferente do texto."""
import sys,os,re,glob,subprocess,unicodedata,difflib,json,numpy as np,soundfile as sf,torch
sys.path.insert(0,os.path.dirname(glob.glob('/root/.claude/skills/synced/*/producao-reels-universo-pediatria/voz/gerar_voz.py')[0]))
import gerar_voz as G
from faster_whisper import WhisperModel
import librosa
W=WhisperModel('small',device='cpu',compute_type='int8')
NUM={'10':'dez','6':'seis','9':'nove','2':'dois','3':'três','8':'oito','12':'doze','192':'cento e noventa e dois','90':'noventa','15':'três','190':'cento e noventa'}
def norm(s):
    s=re.sub(r'\d+',lambda m:NUM.get(m.group(),m.group()),s.lower());s=unicodedata.normalize('NFD',s);s=''.join(c for c in s if not unicodedata.combining(c));return re.sub(r'[^a-z ]','',s.replace('-',' ')).split()
FON={'xixis':'chichis','xixi':'chichi','engasgar':'engasgár'}
def ouvir(w,sr):
    a=librosa.resample(w.astype(np.float32),orig_sr=sr,target_sr=16000);s,_=W.transcribe(np.concatenate([np.zeros(4000,np.float32),a,np.zeros(4000,np.float32)]),language='pt');return ' '.join(x.text for x in s)
def nota(f,h):
    a,b=norm(f),norm(h);return .5*difflib.SequenceMatcher(None,a,b).ratio()+.5*difflib.SequenceMatcher(None,''.join(a),''.join(b)).ratio()
m=G.ChatterboxMultilingualTTS.from_pretrained(device='cpu');sr=m.sr
for k in sys.argv[1:]:
    fr=[l.strip() for l in open(f'/home/claude/voice_in/{k}.txt',encoding='utf-8') if l.strip()]
    d=f'/home/claude/voice_in/fr_{k}';os.makedirs(d,exist_ok=True);log=open(f'/home/claude/voice_in/log2_{k}.txt','a');partes=[]
    for i,f in enumerate(fr):
        p=f'{d}/{i}.wav'
        if not os.path.exists(p):
            best=(-1,None,'');esp=len(f)/14
            for t in range(6):
                torch.manual_seed(1000*i+t);txt=f
                if t%2==1:
                    for a,b in FON.items():txt=re.sub(a+r'\b',b,txt)
                w=G.aparar(m.generate(txt,language_id='pt',audio_prompt_path=G.REF,exaggeration=G.EXAG,cfg_weight=G.CFG).squeeze().numpy(),sr)
                du=len(w)/sr;h=ouvir(w,sr);n=nota(f,h)-(0 if .5*esp<=du<=1.8*esp+.8 else .5)
                if n>best[0]:best=(n,w,h)
                if n>=.93:break
            sf.write(p,best[1],sr);print(f'{i+1:02d} {best[0]:.2f} t{t} {len(best[1])/sr:.1f}s{" REVER" if best[0]<.9 else ""} | {f} | {best[2].strip()}',file=log,flush=True)
        w,_=sf.read(p,dtype='float32');partes+=[w,np.zeros(sr,dtype=np.float32)]
    sf.write(f'{d}/all.wav',np.concatenate(partes[:-1]),sr)
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f'{d}/all.wav','-ar','44100','-codec:a','libmp3lame','-b:a','192k',f'/home/claude/voice_in/lv_{k}.mp3'],check=True)
    print('ok',file=log,flush=True)
