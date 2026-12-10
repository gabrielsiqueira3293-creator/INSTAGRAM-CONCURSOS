"""Narração em português com Piper; o modelo deve ser instalado fora do Git."""
from pathlib import Path
import json,wave,os,re
from dataclasses import asdict
import onnxruntime
onnxruntime.disable_telemetry_events()
from piper_tts import PiperVoice,SynthesisConfig

ROOT=Path(__file__).resolve().parents[1]
model=Path(os.environ['PIPER_MODEL'])
voice=PiperVoice.load(str(model),use_cuda=False,include_alignments=True)
score=json.loads((ROOT/'roteiro.json').read_text())
out=ROOT/'.voice';out.mkdir(exist_ok=True)
config=SynthesisConfig(length_scale=.96,noise_scale=.45,noise_w_scale=.65)
items={x['id']:x['fala'] for x in score['cenas']}
items.update({'hook-'+k:v for k,v in score['ganchos'].items()})
for key,text in items.items():
 with wave.open(str(out/(key+'.wav')),'wb') as wav:
  align=voice.synthesize_wav(text,wav,syn_config=config,include_alignments=True)
 (out/(key+'-align.json')).write_text(json.dumps([{'phoneme':a.phoneme,'num_samples':int(a.num_samples)} for a in align],ensure_ascii=False))
 print(key,flush=True)
