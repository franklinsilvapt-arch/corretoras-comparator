#!/usr/bin/env python3
"""Alterações de 2026-12-28, da revisão da viragem de ano pedida pelo Pedro.
Por aprovar pelo Franklin neste PR. Substituição com guarda: cada texto tem
de aparecer uma vez.

  Openbank         câmbio: 0,70% para 1% e sai a nota "Passa a 1% a 8/11/2026".
                   O preçário em vigor só tem 1% (openbank.pt, TarifasBroker-versaocompleta.pdf,
                   lido a 27/12/2026). A fórmula do CALC (1€ + 1%) vai neste mesmo PR.
  Banco Carregosa  link do preçário: o de outubro de 2026 dá 404 desde que o banco publicou
                   o de janeiro de 2027. Passa para o endereço sem data
                   (precario-de-produtos-financeiros.pdf, 200 a 28/12/2026).

Uso:  python3 verificacao/2026-12-28/aplicar.py [--dry-run]
"""
import sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
TROCAS = {
 "data/corretoras.json": [
  ('"v": "0,70%",\n     "s": "Passa a 1% a 8/11/2026. Aplicado sobre o fixing do Santander"',
   '"v": "1%",\n     "s": "Aplicado sobre o fixing do Santander"'),
  ("https://www.bancocarregosa.com/pt/repositorio/precarios/precario-de-produtos-financeiros-em-vigor-a-partir-de-1-de-outubro-de-2026.pdf",
   "https://www.bancocarregosa.com/pt/repositorio/precarios/precario-de-produtos-financeiros.pdf"),
 ],
}
novos, falhas = {}, []
for f, ts in TROCAS.items():
    s = (ROOT / f).read_text(encoding="utf-8")
    for a, b in ts:
        if s.count(a) != 1: falhas.append("%s: %r aparece %d vezes" % (f, a, s.count(a))); continue
        s = s.replace(a, b); print("ok  %s: %s" % (f, b.replace("\n", " ")))
    novos[f] = s
if falhas: print("NADA FOI GRAVADO", falhas); sys.exit(1)
if "--dry-run" in sys.argv: print("--dry-run: nada gravado."); sys.exit(0)
for f, s in novos.items(): (ROOT / f).write_text(s, encoding="utf-8")
print("gravado")
