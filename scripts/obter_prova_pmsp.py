"""Baixa a cópia pública usada na pesquisa, verifica integridade e a guarda fora do Git."""
import hashlib
import json
import urllib.request
from pathlib import Path

root=Path(__file__).resolve().parents[1]
row=json.loads((root/'questoes/pmsp-2023.json').read_text())[0]
url='https://raw.githubusercontent.com/joaopaulojpfds0-maker/pmsp-provas/main/provas/prova-2023-09.pdf'
request=urllib.request.Request(url,headers={'User-Agent':'InstagramConcursos-Fontes/1.0'})
with urllib.request.urlopen(request,timeout=30) as response:
    data=response.read(10_000_001)
if len(data)>10_000_000 or not data.startswith(b'%PDF'):raise ValueError('Resposta não é o PDF esperado')
if hashlib.sha256(data).hexdigest()!=row['sha256_pdf']:raise ValueError('O arquivo de origem mudou; revisar antes de usar')
destination=root/'.cache/provas/pmsp-2023-pmes2303-001.pdf'
destination.parent.mkdir(parents=True,exist_ok=True)
destination.write_bytes(data)
print(destination)
print('Cópia conferida pelo hash. Gabarito definitivo e condições de reprodução permanecem em revisão.')
