"""Confere rastreabilidade e os resultados locais do primeiro lote; compara o catálogo ao registro do documento oficial consultado."""
import json
from fractions import Fraction
from math import lcm
from pathlib import Path

root=Path(__file__).resolve().parents[1]
rows=json.loads((root/'questoes/pmsp-2023.json').read_text())
required={'id','banca','orgao','cargo','escolaridade','ano','concurso','caderno','numero','pagina_pdf','fonte_pdf','fonte_organizadora','sha256_pdf','situacao_gabarito','resolucao_nossa','status'}
official=json.loads((root/'questoes/fontes/pmsp-2023-gabarito-definitivo.json').read_text())
ids=set()
for row in rows:
    if required-set(row):raise ValueError(f"Campos faltando: {row.get('id')}")
    if row['id'] in ids:raise ValueError('ID duplicado')
    ids.add(row['id'])
    if row['origem']!='questão real identificada em cópia pública do caderno':raise ValueError('Origem inesperada')
    if row['gabarito_oficial'] is None and row['status']=='liberada':raise ValueError('Questão sem gabarito oficial liberada')
    if len(row['sha256_pdf'])!=64:raise ValueError('Hash inválido')
    assert row['gabarito_oficial']==official['respostas_conferidas'][str(row['numero'])]
    assert row['gabarito_oficial']==row['resposta_resolucao_independente']
    assert row['sha256_gabarito']==official['sha256']

# Resoluções independentes, separadas da conferência documental do gabarito.
assert lcm(25,15)==75 and 9*60+25+5*75==15*60+40
assert Fraction(72240,Fraction(72240,645)+128)==301
p=Fraction(19*100,217)
assert min([Fraction(90,10),Fraction(79,10),Fraction(84,10),Fraction(93,10),Fraction(80,10)],key=lambda x:abs(x-p))==9
assert 70+156+88==314 and 156==2*70+16 and 88==156/2+10 and 70+88-156==2
assert Fraction(18*12,24)==9
assert 3*45+7*30+4*15+9*20==9*60+45
pending=sum(r['gabarito_oficial'] is None for r in rows)
print(f'{len(rows)} referências de questões reais; cálculos locais conferidos; {pending} gabaritos oficiais pendentes.')
