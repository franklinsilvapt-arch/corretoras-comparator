#!/usr/bin/env python3
"""Decisão do Franklin a 2027-01-01 (15:36): a data de verificação do
data/corretoras.json passa já para hoje, com o Banco Carregosa como exceção.

Lido hoje em fonte primária: ActivoBank, Banco Best, Banco Invest, BiG, DEGIRO,
eToro, IBKR, Lightyear, N26, Openbank, Revolut, Trade Republic, Trading 212 e XTB.
Fica por ler o Banco Carregosa (site em manutenção), que uma tarefa diária vai
ver até o site voltar. Duas notas não têm página pública: os 2,75% da Trade
Republic para clientes existentes e os 100$ de transferência da eToro.
O eu/data/brokers.json não muda.

Uso:  python3 verificacao/2027-01-01/aplicar-data.py [--dry-run]
"""
import json, sys
from pathlib import Path
F = Path(__file__).resolve().parents[2] / "data/corretoras.json"
A = '"verificado": "1 de dezembro de 2026"'
B = '"verificado": "1 de janeiro de 2027"'
s = F.read_text(encoding="utf-8")
if s.count(A) != 1: print("NADA FOI GRAVADO: o texto aparece %d vezes" % s.count(A)); sys.exit(1)
s = s.replace(A, B); print("ok  verificado:", json.loads(s)["verificado"])
if "--dry-run" in sys.argv: print("--dry-run: nada gravado."); sys.exit(0)
F.write_text(s, encoding="utf-8"); print("gravado")
