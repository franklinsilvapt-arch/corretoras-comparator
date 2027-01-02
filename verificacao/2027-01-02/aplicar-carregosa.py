#!/usr/bin/env python3
"""Decisão do Franklin a 2027-01-02: repor a campanha de 7€ da GoBulling Investor
do Banco Carregosa, agora com a data nova. Com guarda: cada texto antigo tem de
aparecer uma vez em data/corretoras.json. A data de verificação não muda.

Fonte: preçário de produtos financeiros do Banco Carregosa, em vigor desde
03/12/2026, secção 3.1, pág. 21, "Campanha Promocional - Válido até 30 de junho
de 2027". Lido a 2027-01-02. 7€ em ordens abaixo de 20.000€ em Lisboa, Paris,
Amesterdão e Bruxelas e abaixo de 20.000$ nos EUA.

As funções de custo do Carregosa em comparador-corretoras.js e
comparador-corretoras-staging.js mudam no mesmo commit deste script. O código
do site está fixo a um commit: as contas só mudam no site quando o hash for
trocado no Webflow. Correr este script a sério só nessa altura.

Uso:  python3 verificacao/2027-01-02/aplicar-carregosa.py [--dry-run]
"""
import json, sys
from pathlib import Path
F = Path(__file__).resolve().parents[2] / "data/corretoras.json"
TROCAS = [
 ('"v": "0,08% (mín. 10€)",\n     "s": "GoBulling Investor, na Euronext. Acresce 4% de selo"',
  '"v": "7€ até 30/06/2027",\n     "s": "GoBulling Investor, ordens < 20.000€ na Euronext. Depois: 0,08% (mín. 10€). Acresce selo"'),
 ('"v": "7,50€",\n     "s": "Ordens abaixo de 50.000€. Acresce selo"',
  '"v": "7€ até 30/06/2027",\n     "s": "Depois: 7,50€ (ordens < 50.000€)"'),
 ('"v": "0,05$ por ação (mín. 12,50$)",\n     "s": "Acresce selo"',
  '"v": "7€ até 30/06/2027",\n     "s": "Ordens até 20.000$. Depois: 0,05$/ação (mín. 12,50$). Acresce selo"'),
]
s = F.read_text(encoding="utf-8")
for a, b in TROCAS:
    if s.count(a) != 1:
        print("ERRO: esperava 1 ocorrência, encontrei %d: %r" % (s.count(a), a)); sys.exit(1)
    s = s.replace(a, b)
d = json.loads(s)
c = [x for x in d["corretoras"] if x["id"] == "carregosa"][0]["t"]
for k in ("etfFee", "pt", "usFee"):
    assert c[k]["v"] == "7€ até 30/06/2027", k
    print("ok  carregosa.%s:" % k, c[k])
print("verificado continua:", d["verificado"])
if "--dry-run" in sys.argv: print("--dry-run: nada gravado."); sys.exit(0)
F.write_text(s, encoding="utf-8"); print("gravado")
