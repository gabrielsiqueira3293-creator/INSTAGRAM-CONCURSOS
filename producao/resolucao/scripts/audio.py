"""Trilha e efeitos originais; mistura narração local quando ela estiver disponível."""
from pathlib import Path
import json,subprocess,wave
import numpy as np

ROOT=Path(__file__).resolve().parents[1]
RATE=48000
audio=ROOT/'public/audio';audio.mkdir(parents=True,exist_ok=True)
score=json.loads((ROOT/'roteiro.json').read_text())

def write(path,x):
 with wave.open(str(path),'wb') as w:
  w.setnchannels(1);w.setsampwidth(2);w.setframerate(RATE)
  w.writeframes((np.clip(x,-.98,.98)*32767).astype('<i2').tobytes())

def add(target,x,start):
 at=int(start*RATE);end=min(len(target),at+len(x))
 if end>at:target[at:end]+=x[:end-at]

def note(freq,duration=.22,amp=.05):
 t=np.arange(int(RATE*duration))/RATE
 return amp*(np.sin(2*np.pi*freq*t)+.25*np.sin(4*np.pi*freq*t))*np.exp(-18*t)*(1-np.exp(-350*t))

def swipe():
 rng=np.random.default_rng(42);n=int(.3*RATE);t=np.arange(n)/RATE
 return rng.normal(0,.018,n)*np.sin(np.pi*t/.3)**2

duration=score['duracao_s']
base=np.zeros(RATE*duration)
# Trilha original discreta em ré, com timbre de marimba sintetizado.
scale=[293.665,369.994,440,587.33,440,369.994,329.628,440]
for k in range(duration*2):add(base,note(scale[k%len(scale)],.32,.013),k*.5)
for at in [s['inicio'] for s in score['cenas']]:
 add(base,swipe(),max(0,at-.12));add(base,note(587.33,.28,.055),at+.12)
# Pontos de construção dos objetos, relativos às cenas do roteiro.
cues={'plano':[1,2,3,6,6.4,6.8,7.2,7.6,8,8.4,8.8,9.2,9.6,10], 'chegada':[2.7,3,3.3,3.6,3.9,4.2,8.8,9.2,9.6,10,10.4], 'total':[1.2,2,2.8,3.6,4.4,5.2], 'divisao':[2,2.4,2.8,3.2,3.6,4,4.4,4.8,5.2,7.2,8.2,9.2], 'resposta':[.5,3,5.5,6.6], 'fecho':[.4,1.1]}
for scene in score['cenas']:
 for offset in cues.get(scene['id'],[]):add(base,note(880,.09,.025),scene['inicio']+offset)

voice_dir=ROOT/'.voice'
has_voice=all((voice_dir/(c['id']+'.wav')).exists() for c in score['cenas'])
captions={}
for variant in ['A','B','C']:
 captions[variant]={}
 mix=base.copy()
 if has_voice:
  for scene in score['cenas']:
   stem=('hook-'+variant) if scene['id']=='hook' else scene['id']
   inp=voice_dir/(stem+'.wav')
   if not inp.exists():inp=voice_dir/(scene['id']+'.wav')
   duration=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(inp)],text=True).strip())
   slot=scene['fim']-scene['inicio']-.2
   speed=max(1,duration/slot)
   # Alinhamento por fonema produzido pelo mesmo sintetizador da voz.
   alignment=json.loads((voice_dir/(stem+'-align.json')).read_text())
   groups=[];cursor=0;start=0;buffer=''
   for unit in alignment:
    ph=unit['phoneme'];n=unit['num_samples']
    if ph in [' ','^','$']:
     if buffer:groups.append((start/22050,cursor/22050));buffer=''
     start=cursor+n
    else:
     if not buffer:start=cursor
     buffer+=ph
    cursor+=n
   if buffer:groups.append((start/22050,cursor/22050))
   words=(score['ganchos'][variant] if scene['id']=='hook' else scene['fala']).split()
   # O espeak sintetiza "para que" como uma única unidade ligada (pˌaɾɐkˈi).
   # Preservamos as duas palavras escritas, destacadas juntas no intervalo real.
   if len(words)==len(groups)+1 and 'para que' in ' '.join(words):
    index=next(i for i in range(len(words)-1) if words[i:i+2]==['para','que'])
    words[index:index+2]=['para que']
   assert len(words)==len(groups),(stem,len(words),len(groups))
   captions[variant][scene['id']]=[{'text':word,'start':round(a/speed+.07,3),'end':round(b/speed+.07,3)} for word,(a,b) in zip(words,groups)]
   tmp=voice_dir/(stem+'-fit.wav')
   subprocess.run(['ffmpeg','-v','error','-y','-i',str(inp),'-af',f'atempo={speed},loudnorm=I=-18:TP=-2:LRA=7','-ar',str(RATE),'-ac','1',str(tmp)],check=True)
   with wave.open(str(tmp),'rb') as w:x=np.frombuffer(w.readframes(w.getnframes()),dtype='<i2').astype(float)/32768
   add(mix,x,scene['inicio']+.07)
 tmp=audio/(f'mix-{variant}-raw.wav');write(tmp,mix)
 final=audio/(f'mix-{variant}.wav')
 subprocess.run(['ffmpeg','-v','error','-y','-i',str(tmp),'-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ar',str(RATE),'-ac','1',str(final)],check=True)
 tmp.unlink()
 subprocess.run(['ffmpeg','-v','error','-y','-i',str(final),'-t',str(score['cenas'][0]['fim']),str(audio/f'hook-{variant}.wav')],check=True)
print('Áudio pronto. Narração local:',has_voice)
if has_voice:(ROOT/'src/captions.json').write_text(json.dumps(captions,ensure_ascii=False,indent=2)+'\n')
