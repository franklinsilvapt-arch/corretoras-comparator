#!/usr/bin/env python3
"""Quarta passagem de 2027-01-01, no browser do computador do Franklin.
Com guarda: cada texto antigo tem de aparecer uma vez em data/corretoras.json.
A data de verificação não muda.

  XTB    custódia: a tabela de taxas e comissões passou a ser a de 30/12/2026
         (antes 30/09/2026). Valores iguais: 0,02% ao ano acima de 250.000€.
  XTB    transferência: 25€ por ISIN. A tabela de 30/12/2026 já não tem a regra
         dos títulos espanhóis (0,10%, mín. 100€), por isso a frase sai.
         Fonte: "Tabela de Taxas e Comissões" ligada em xtb.com/pt/conta-e-taxas,
         lida em texto integral a 2027-01-01.
  XTB    juros: taxa padrão de 1,30% em euros relida a 2027-01-01 em xtb.com/pt/juros.
  eToro  juros: 3,20% até 50.000$ e 4,00% acima, só em dólares, relidos a
         2027-01-01 em etoro.com/investing/interest-on-balance.

Uso:  python3 verificacao/2027-01-01/aplicar-auto-3.py [--dry-run]
"""
import json, sys
from pathlib import Path
F = Path(__file__).resolve().parents[2] / "data/corretoras.json"
TROCAS = [
 ('"s": "0,02% ao ano sobre o excedente (tabela de 30/09/2026)"',
  '"s": "0,02% ao ano sobre o excedente (tabela de 30/12/2026)"'),
 ('"s": "Títulos espanhóis: 0,10% (mín. 100€)"',
  '"s": "Por ISIN (tabela de 30/12/2026)"'),
 ('e 31/12/2026. Verificado a 31/12/2026',
  'e 31/12/2026. Verificado a 1/1/2027'),
 ('4,00% acima (verificado a 23/12/2026)',
  '4,00% acima (verificado a 1/1/2027)'),
]
s = F.read_text(encoding="utf-8")
for a, b in TROCAS:
    if s.count(a) != 1:
        print("NADA FOI GRAVADO: %r aparece %d vezes" % (a, s.count(a))); sys.exit(1)
    s = s.replace(a, b)
d = json.loads(s)
x = [c for c in d["corretoras"] if c["id"] == "xtb"][0]["t"]
e = [c for c in d["corretoras"] if c["id"] == "etoro"][0]["t"]
print("ok  xtb.custodyTxt:", x["custodyTxt"]); print("ok  xtb.transfer:", x["transfer"])
print("ok  xtb.interest:", x["interest"]["s"][-40:]); print("ok  etoro.interest:", e["interest"]["s"][:90])
print("verificado continua:", d["verificado"])
if "--dry-run" in sys.argv: print("--dry-run: nada gravado."); sys.exit(0)
F.write_text(s, encoding="utf-8"); print("gravado")
