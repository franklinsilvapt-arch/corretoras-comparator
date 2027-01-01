#!/usr/bin/env python3
"""Decisão do Franklin a 2027-01-01. Com guarda: o texto antigo tem de aparecer
uma vez. A data de verificação não muda.

  DEGIRO  nova oferta no eu/data/brokers.json: reembolso das primeiras comissões
          até 100€, só para contas irlandesas, ativadas até 31/01/2027
          (degiro.ie, lido a 2027-01-01). Tirar depois dessa data.

Uso:  python3 verificacao/2027-01-01/aplicar-auto-2.py [--dry-run]
"""
import json, sys
from pathlib import Path
F = Path(__file__).resolve().parents[2] / "eu/data/brokers.json"
A = '"src": "https://www.degiro.ie/fees", "t": {'
B = '"src": "https://www.degiro.ie/fees", "offer": {"t": "Ireland only: your first transaction fees refunded, up to €100, if you activate the account by 31 January 2027", "a": "https://www.eupersonalfinance.eu/articles/degiro-bonus"}, "t": {'
s = F.read_text(encoding="utf-8")
if s.count(A) != 1: print("NADA FOI GRAVADO: o texto aparece %d vezes" % s.count(A)); sys.exit(1)
s = s.replace(A, B)
b = [x for x in json.loads(s)["brokers"] if x["id"] == "degiro"][0]; print("ok  degiro.offer:", b["offer"])
if "--dry-run" in sys.argv: print("--dry-run: nada gravado."); sys.exit(0)
F.write_text(s, encoding="utf-8"); print("gravado")
