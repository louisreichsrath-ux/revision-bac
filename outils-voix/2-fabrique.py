import json,time,sys,re,os,difflib,unicodedata,subprocess,numpy as np,scipy.io.wavfile as w
sys.path.insert(0,'/tmp/ph')
from dire import dire,LET
from scipy.signal import resample_poly
from pocket_tts import TTSModel
from faster_whisper import WhisperModel
import torch
TH=int(sys.argv[1]);ids=sys.argv[2].split(',')
torch.set_num_threads(TH)
SORT='/mnt/project-files/podcasts';os.makedirs(SORT,exist_ok=True)
R={r[0]:r for r in json.load(open('/tmp/ph/textes.json'))}
m=TTSModel.load_model(language='french'); v=m.get_state_for_audio_prompt('estelle'); sr=m.sample_rate
asr=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=TH)
def ent(a):
  s,_=asr.transcribe(resample_poly(np.concatenate([np.zeros(4800,'float32'),a,np.zeros(4800,'float32')]),2,3).astype('float32'),language='fr',beam_size=1,condition_on_previous_text=False,without_timestamps=True); return ' '.join(x.text for x in s)
def nz(t):
  t=re.sub(r"\b[lL]'?(?=\s|$)",'l',t.replace('+',' plus ').replace('-',' ').replace('=',' égale '))
  t=dire(t).lower(); t=''.join(c for c in unicodedata.normalize('NFD',t) if not unicodedata.combining(c))
  t=re.sub(r'\bcoup\b|\bcu\b|\bcul\b|\bq\b','ku',t).replace('grand','').replace('egal a','egale')
  return re.sub(r'[^a-z]','',t.replace('enne','n').replace('elle','l').replace('emme','m'))
CP=('plus','moins','inferieur','superieur','infini')
def sc(a,b):
  a,b=nz(a),nz(b)
  return difflib.SequenceMatcher(None,a,b,autojunk=False).ratio()-.06*sum(abs(a.count(k)-b.count(k)) for k in CP)
Z=lambda s:np.zeros(int(sr*s),dtype='float32');cache={}
def phrase(ph,log):
  if ph in cache: return cache[ph]
  best=(-9,);court=len(ph)<16
  for k in range(3 if court else 5):
    torch.manual_seed(k+1); p=re.sub(r'\b[Kk]u\b',['Q','cu','ku'][k%3],ph)
    a=m.generate_audio(v,p).numpy().ravel(); e=ent(a); s=sc(ph,e)
    if s>best[0]: best=(s,a,e,k)
    if s>=(.8 if court else .92): break
  log.append([round(best[0],2),best[3]+1,ph]+([best[2]] if best[0]<.92 else []))
  if len(ph)<60: cache[ph]=best[1]
  return best[1]
# Un mot seul est souvent mal lu : il est dit avec la phrase qui suit
def groupe(t):
  r=[];t=re.sub(r'\?\s*\.','?',t)
  for p in re.findall(r'[^.?!]+[.?!]*',t):
    p=p.strip(' ,')
    if not re.search(r'\w',p): continue
    if r and len(r[-1])<18 and r[-1][-1] not in '?!': r[-1]=r[-1].rstrip('.')+', '+p
    else: r.append(p)
  return r
for K in ids:
  if os.path.exists(f'{SORT}/{K}.json') and json.load(open(f'{SORT}/{K}.json'))['h']==R[K][3]: continue
  t0=time.time();out=[];pos=0;deb=[];log=[]
  for l in R[K][2]:
    deb.append(round(pos/sr,2))
    for ph in groupe(dire(l,R[K][1]!='p')):
      ph=ph.strip(' ,')
      if not re.search(r'\w',ph): continue
      ph=ph[0].upper()+ph[1:]
      if ph[-1] not in '.?!': ph+='.'
      for x in (phrase(ph,log),Z(.25)): out.append(x);pos+=len(x)
    x=Z(.6 if l.startswith('Leçon') else .35);out.append(x);pos+=len(x)
  x=np.concatenate(out);f=f'/tmp/ph/{K}.wav';w.write(f,sr,(np.clip(x,-1,1)*32767).astype('int16'))
  subprocess.run(['ffmpeg','-v','error','-y','-i',f,'-af','loudnorm=I=-18:TP=-2','-ar','24000','-b:a','48k','-metadata','comment=Voix de synthèse : Pocket TTS (Kyutai)',f'/tmp/ph/{K}.mp3'],check=True)
  subprocess.run(['cp',f'/tmp/ph/{K}.mp3',SORT],check=True);os.remove(f)
  json.dump({'h':R[K][3],'n':round(len(x)/sr,1),'d':deb,'log':log},open(f'{SORT}/{K}.json','w'),ensure_ascii=False)
  print(K,'audio',round(len(x)/sr),'calcul',round(time.time()-t0),'phrases',len(log),'douteuses',sum(q[0]<.92 for q in log),flush=True)
