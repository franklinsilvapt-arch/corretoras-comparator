#!/usr/bin/env python3
"""Terceiro conjunto de alterações da ronda de 2026-12-16, aprovado pelo
Franklin a 2026-12-21. Substituição com guarda: cada texto tem de aparecer uma vez.

  Lightyear Savings  lf.pt: 2,53% para 2,55% (lightyear.com/en-pt/vaults, "2,55%" APY)
                     EUPF: 2.53% para 2.54% (lightyear.com/en-eu/vaults, "2.54% APY")

Uso:  python3 verificacao/2026-12-16/aplicar-auto-3.py [--dry-run]
"""
import sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
TROCAS = {
 "data/corretoras.json": [("rende 2,53% TAA em euros em Portugal", "rende 2,55% TAA em euros em Portugal")],
 "eu/data/brokers.json": [("Savings money market fund pays 2.53% APY in euros", "Savings money market fund pays 2.54% APY in euros")],
}
novos, falhas = {}, []
for f, ts in TROCAS.items():
    s = (ROOT / f).read_text(encoding="utf-8")
    for a, b in ts:
        if s.count(a) != 1: falhas.append("%s: %r aparece %d vezes" % (f, a, s.count(a))); continue
        s = s.replace(a, b); print("ok  %s: %s" % (f, b))
    novos[f] = s
if falhas: print("NADA FOI GRAVADO", falhas); sys.exit(1)
if "--dry-run" in sys.argv: print("--dry-run: nada gravado."); sys.exit(0)
for f, s in novos.items(): (ROOT / f).write_text(s, encoding="utf-8")
print("gravado")
