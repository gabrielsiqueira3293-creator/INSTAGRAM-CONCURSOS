"""Conferência técnica e folhas de quadros a partir do MP4 efetivamente exportado."""
from pathlib import Path
import json,subprocess,hashlib,sys
from PIL import Image,ImageDraw

root=Path(__file__).resolve().parents[1]
video=Path(sys.argv[1]) if len(sys.argv)>1 else root/'out/questao26-leitura-e-resolucao.mp4'
score=json.loads((root/'roteiro.json').read_text())
meta=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(video)],text=True))
v=next(s for s in meta['streams'] if s['codec_type']=='video');a=next(s for s in meta['streams'] if s['codec_type']=='audio')
assert (v['width'],v['height'],v['r_frame_rate'])==(1080,1920,'30/1')
assert abs(float(meta['format']['duration'])-score['duracao_s'])<.1
assert int(v['nb_frames'])==score['duracao_s']*30
assert abs(float(a['duration'])-score['duracao_s'])<.15
out=root/'out/conferencia-final';out.mkdir(parents=True,exist_ok=True)
scene_times=[round(t,3) for c in score['cenas'] for t in (c['inicio']+.25,(c['inicio']+c['fim'])/2,c['fim']-.4)]
transition_times=[round(c['inicio']+offset/30,4) for c in score['cenas'][1:] for offset in (-1,0,1)]
for name,times in [('cenas',scene_times),('transicoes',transition_times)]:
 for page in range((len(times)+11)//12):
  sheet=Image.new('RGB',(1160,1515),'#E3E6EA');draw=ImageDraw.Draw(sheet)
  for j,t in enumerate(times[page*12:(page+1)*12]):
   dest=out/f'{name}-{t:07.3f}.png'
   subprocess.run(['ffmpeg','-v','error','-y','-ss',str(t),'-i',str(video),'-frames:v','1','-vf','scale=270:480',str(dest)],check=True)
   with Image.open(dest) as im:sheet.paste(im,(10+j%4*290,10+j//4*505))
   draw.text((10+j%4*290,492+j//4*505),f'{t:.3f} s',fill='black')
  sheet.save(out/f'{name}-{page+1}.png')
report={'arquivo':video.name,'sha256':hashlib.sha256(video.read_bytes()).hexdigest(),'duracao_s':float(meta['format']['duration']),'largura':v['width'],'altura':v['height'],'fps':v['r_frame_rate'],'quadros':int(v['nb_frames']),'codec_video':v['codec_name'],'codec_audio':a['codec_name'],'audio_s':float(a['duration']),'quadros_cenas_s':scene_times,'quadros_transicoes_s':transition_times}
(out/'conferencia-tecnica.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({k:v for k,v in report.items() if not k.startswith('quadros_')},ensure_ascii=False))
