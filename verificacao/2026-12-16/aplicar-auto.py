#!/usr/bin/env python3
"""Aplica as alterações de 2026-12-16 aos dois ficheiros de dados.

Substituição de texto com guarda: o texto antigo tem de aparecer exatamente uma
vez, senão pára e não grava nada. As datas "verificado" e "verified" ficam como
estão, porque nem todas as entradas foram confirmadas nesta execução.

  IBKR      2,047% -> 1,917%  interactivebrokers.ie/en/accounts/fees/
            pricing-interest-rates.php, "> 10,000 | 1.917% (BM - 0.5%)", IBKR Pro
  Scalable  2.60% mantém-se. A nota passa a dizer os 2.85% a partir de 1 de
            janeiro de 2027, publicados em de.scalable.capital/tagesgeld

Uso:  python3 verificacao/2026-12-16/aplicar-auto.py [--dry-run]
"""
import json, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
DRY = "--dry-run" in sys.argv
TROCAS = {
 "data/corretoras.json": [
  ('2,047% acima disso (taxa de referência menos 0,5 p.p.). Proporcional se o património for inferior a 100.000$. Taxa de 01/12/2026',
   '1,917% acima disso (taxa de referência menos 0,5 p.p.). Proporcional se o património for inferior a 100.000$. Taxa de 16/12/2026'),
  ('"2,047%"', '"1,917%"'),
 ],
 "eu/data/brokers.json": [
  ('then 2.047% above that (benchmark minus 0.5 pp). Pro-rated if your account is under $100,000. Rate as of 1 December 2026',
   'then 1.917% above that (benchmark minus 0.5 pp). Pro-rated if your account is under $100,000. Rate as of 16 December 2026'),
  ('"2.047%"', '"1.917%"'),
  ('On the separate Overnight account, no cap. Variable',
   'On the separate Overnight account, no cap. Rises to 2.85% on 1 January 2027. Variable'),
 ],
}
novos, falhas = {}, []
for rel, trocas in TROCAS.items():
    txt = (ROOT / rel).read_text(encoding="utf-8")
    for velho, novo in trocas:
        n = txt.count(velho)
        if n != 1:
            falhas.append("%s: %d ocorrências de %r, esperava 1" % (rel, n, velho[:60])); continue
        txt = txt.replace(velho, novo)
        print("  %s: %s -> %s" % (rel, velho[:50], novo[:50]))
    json.loads(txt)
    novos[rel] = txt
if falhas:
    print("\nNADA FOI GRAVADO."); print("\n".join(falhas)); sys.exit(1)
if DRY:
    print("\n--dry-run: nada gravado."); sys.exit(0)
for rel, txt in novos.items():
    (ROOT / rel).write_text(txt, encoding="utf-8"); print("gravado", rel)
