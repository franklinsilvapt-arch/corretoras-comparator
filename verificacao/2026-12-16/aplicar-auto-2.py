#!/usr/bin/env python3
"""Segundo conjunto de alterações de 2026-12-16, com as imagens enviadas pelo
Franklin. Substituição com guarda: cada texto tem de aparecer uma vez.

  Trade Republic  Alemanha com 5% para novos clientes até 20.000€ e até
                  01/02/2027 (traderepublic.com/en-de)
  XTB             2,60% e 1,10% confirmados, em vigor desde 14/12/2026. Aviso de
                  CFD no PT de 77% para 79% (xtb.com/pt/juros)
  Trading 212     2,80% reconfirmado (trading212.com/pt/interest-on-cash)

Uso:  python3 verificacao/2026-12-16/aplicar-auto-2.py [--dry-run]
"""
import json, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
TROCAS = {
 "data/corretoras.json": [
  ("77% das contas de investidores não profissionais perdem dinheiro quando negoceiam CFD", "79% das contas de investidores não profissionais perdem dinheiro quando negoceiam CFD"),
  ("estão em vigor desde 30/11/2026. Taxas de 01/12/2026", "estão em vigor desde 14/12/2026. Taxas de 16/12/2026"),
  ("Verificado a 01/12/2026 em trading212.com/pt/interest-on-cash", "Verificado a 16/12/2026 em trading212.com/pt/interest-on-cash"),
 ],
 "eu/data/brokers.json": [
  ("Germany and France: 2.50% with no cap and no new-client offer.", "Germany: 5% for new clients on up to €20,000 until 1 February 2027, and 2.50% above that. France: 2.50% with no cap and no new-client offer."),
  ("Rates checked on 13 November 2026", "Rates checked on 13 November 2026, Germany on 16 December 2026"),
  ("have been in force since 30 Nov 2026", "have been in force since 14 Dec 2026"),
  ("Checked on 1 December 2026 on trading212.com", "Checked on 16 December 2026 on trading212.com"),
 ],
}
novos, falhas = {}, []
for rel, tr in TROCAS.items():
    t = (ROOT / rel).read_text(encoding="utf-8")
    for a, b in tr:
        if t.count(a) != 1: falhas.append("%s: %d x %r" % (rel, t.count(a), a[:50])); continue
        t = t.replace(a, b); print(rel, "|", b[:70])
    json.loads(t); novos[rel] = t
if falhas: print("NADA FOI GRAVADO", falhas); sys.exit(1)
if "--dry-run" in sys.argv: print("--dry-run: nada gravado."); sys.exit(0)
for rel, t in novos.items(): (ROOT / rel).write_text(t, encoding="utf-8")
print("gravado")
