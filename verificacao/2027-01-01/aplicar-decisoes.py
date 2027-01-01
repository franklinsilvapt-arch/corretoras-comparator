#!/usr/bin/env python3
"""Decisões do Franklin a 2027-01-01 (15:25). Com guarda: cada texto antigo tem
de aparecer uma vez em data/corretoras.json. A data de verificação não muda.

  Trading 212  juros: o Franklin confirmou 2,80% nas contas da Trading 212 EU GmbH
               (Alemanha), que é a entidade de Portugal, e 2,75% nas do Chipre.
               O valor fica. Só muda a data e a origem da verificação, porque a
               página pública já mostra a taxa do Chipre.
  Carregosa    a campanha de 7€ por ordem da GoBulling Investor acabou a 31/12/2026.
               Passam a valer os preços normais que o nosso texto já dizia:
               Euronext 0,08% (mín. 10€), Lisboa 7,50€ (ordens abaixo de 50.000€),
               EUA 0,05$ por ação (mín. 12,50$). O site do banco está em manutenção,
               por isso estes valores vêm da leitura anterior do preçário e ficam
               por reconfirmar quando o site voltar.

As funções de custo do Carregosa em comparador-corretoras.js e
comparador-corretoras-staging.js mudam no mesmo commit deste script.

Uso:  python3 verificacao/2027-01-01/aplicar-decisoes.py [--dry-run]
"""
import json, sys
from pathlib import Path
F = Path(__file__).resolve().parents[2] / "data/corretoras.json"
TROCAS = [
 ('Verificado a 16/12/2026 em trading212.com/pt/interest-on-cash. Taxas variáveis',
  'Verificado a 1/1/2027 na app, para contas na Trading 212 EU GmbH. Taxas variáveis'),
 ('"v": "7€ até 31/12/2026",\n     "s": "GoBulling Investor, ordens < 20.000€ na Euronext. Depois: 0,08% (mín. 10€). Acresce selo"',
  '"v": "0,08% (mín. 10€)",\n     "s": "GoBulling Investor, na Euronext. Acresce 4% de selo"'),
 ('"v": "7€ até 31/12/2026",\n     "s": "Depois: 7,50€ (ordens < 50.000€)"',
  '"v": "7,50€",\n     "s": "Ordens abaixo de 50.000€. Acresce selo"'),
 ('"v": "7€ até 31/12/2026",\n     "s": "Ordens até 20.000$. Depois: 0,05$/ação (mín. 12,50$). Acresce selo"',
  '"v": "0,05$ por ação (mín. 12,50$)",\n     "s": "Acresce selo"'),
]
s = F.read_text(encoding="utf-8")
for a, b in TROCAS:
    if s.count(a) != 1:
        print("NADA FOI GRAVADO: %r aparece %d vezes" % (a[:60], s.count(a))); sys.exit(1)
    s = s.replace(a, b)
d = json.loads(s)
c = [x for x in d["corretoras"] if x["id"] == "carregosa"][0]["t"]
t = [x for x in d["corretoras"] if x["id"] == "trading212"][0]["t"]
for k in ("etfFee", "pt", "usFee"): print("ok  carregosa.%s:" % k, c[k])
print("ok  trading212.interest:", t["interest"])
assert "31/12/2026" not in json.dumps(c, ensure_ascii=False)
print("verificado continua:", d["verificado"])
if "--dry-run" in sys.argv: print("--dry-run: nada gravado."); sys.exit(0)
F.write_text(s, encoding="utf-8"); print("gravado")
