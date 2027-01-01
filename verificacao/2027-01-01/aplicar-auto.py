#!/usr/bin/env python3
"""Alterações de 2027-01-01, pedidas pelo Franklin no mesmo dia. Substituição com
guarda: cada texto tem de aparecer uma vez. As datas de verificação não mudam.

  IBKR       juros em euros 2,190% para 2,564%, nos dois ficheiros
             (interactivebrokers.ie, pricing-interest-rates.php, lido a 2027-01-01)
  Lightyear  Savings em euros: Portugal 2,55% para 2,72% (lightyear.com/en-pt/vaults),
             Europa 2.54% para 2.75% (lightyear.com/en-eu/vaults)
  Scalable   Overnight 2.60% para 2.85% desde 1/1/2027, nos seis países. Na Alemanha,
             6% para novos clientes até 10.000€ até 1/3/2027
             (de.scalable.capital/zinsanpassung e sites AT, FR, IT, ES e NL)

Uso:  python3 verificacao/2027-01-01/aplicar-auto.py [--dry-run]
"""
import json, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
TROCAS = {
 "data/corretoras.json": [
  ('"v": "2,190%"', '"v": "2,564%"'),
  ("Nada nos primeiros 10.000€ e 2,190% acima disso", "Nada nos primeiros 10.000€ e 2,564% acima disso"),
  ("Taxa de 21/12/2026, verificada a 23/12/2026", "Taxa verificada a 1/1/2027"),
  ("rende 2,55% TAA em euros em Portugal", "rende 2,72% TAA em euros em Portugal"),
 ],
 "eu/data/brokers.json": [
  ('"v": "2.190%"', '"v": "2.564%"'),
  ("Nothing on the first €10,000, then 2.190% above that", "Nothing on the first €10,000, then 2.564% above that"),
  ("Rate as of 21 December 2026, checked on 23 December 2026", "Rate checked on 1 January 2027"),
  ("pays 2.54% APY in euros, net of fees (not in Belgium)", "pays 2.75% APY in euros (2.72% in Portugal), net of fees (not in Belgium)"),
  ('"v": "2.60%", "s": "On the separate Overnight account, no cap. Rises to 2.85% on 1 January 2027. Variable"',
   '"v": "2.85%", "s": "On the separate Overnight account, no cap. In Germany, new customers get 6% on up to €10,000 until 1 March 2027. Checked on 1 January 2027. Variable"'),
 ],
}
novos, falhas = {}, []
for f, ts in TROCAS.items():
    s = (ROOT / f).read_text(encoding="utf-8")
    for a, b in ts:
        if s.count(a) != 1: falhas.append("%s: %r aparece %d vezes" % (f, a, s.count(a))); continue
        s = s.replace(a, b); print("ok  %s: %s" % (f, b))
    json.loads(s); novos[f] = s
if falhas: print("NADA FOI GRAVADO", falhas); sys.exit(1)
if "--dry-run" in sys.argv: print("--dry-run: nada gravado."); sys.exit(0)
for f, s in novos.items(): (ROOT / f).write_text(s, encoding="utf-8")
print("gravado")
