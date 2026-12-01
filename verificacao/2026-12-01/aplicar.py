#!/usr/bin/env python3
"""Aplica as alteracoes da verificacao de 2026-12-01 aos dois ficheiros de dados.

Aprovado pelo Franklin a 2026-12-01. Substituicao de texto com guarda: se o
texto antigo nao estiver la exatamente uma vez, o script para e nao grava nada.

Fontes e raciocinio em verificacao/2026-12-01/relatorio.md e adenda.md.

  Trading 212  4,20% promocional -> 2,80%   A promocao so valia para contas
                                   abertas ate 30 de novembro de 2026 e acabou.
                                   A pagina trading212.com/pt/interest-on-cash
                                   mostrava 2,8% em EUR a 1 de dezembro de 2026,
                                   sobre saldos ate 100 000 EUR. O dominio recusa
                                   leitura automatica, o numero foi lido no ecra
                                   pelo Franklin.
  IBKR         1,985% / 1.985%   -> 2,047% / 2.047%   tabela de EUR da IBKR,
                                   tier acima de 10.000, "2.047% (BM - 0.5%)",
                                   IBKR Pro, interactivebrokers.ie
  Trade Republic  /visit/trade-republic -> /visit/traderepublic no cta.href do
                                   eu/data/brokers.json. Decisao do Franklin a
                                   2026-12-01: uniformizar no slug sem hifen.
                                   ATENCAO: so funciona depois de o atalho
                                   /visit/traderepublic existir no
                                   eupersonalfinance.eu. Ate la os cliques da
                                   Trade Republic no comparador EU nao vao dar
                                   a lado nenhum.

Nota sobre a Trading 212 Markets Ltd: decisao do Franklin a 2026-12-01 foi que
os 2,8% sao a pagina da EU GmbH e a entidade cipriota fica nos 2,50% do BCE. No
eu/data/brokers.json as duas entidades partilham a mesma entrada, por isso a
nota passa a dizer as duas taxas.

Nota sobre o data/corretoras.json: o link da Trade Republic no site portugues e
literaciafinanceira.pt/visita/trade-republic, que e outro site e outro atalho.
Nao foi tocado, porque a decisao era sobre os /visit/ do eupersonalfinance.eu.

Ficam de fora de proposito:
  Lightyear    a pagina dos Vaults diz 2.54% APY e a de precos diz "Up to
               2.51%". Duas paginas primarias, dois numeros, por isso nada mexe
               ate uma delas ficar decidida.
  XTB          a taxa padrao de 1,10% nao esta impressa em lado nenhum. A
               campanha de 4,5% ate 31.12.2026 esta confirmada e nao mexe.
  Trade Republic  o dominio recusa leitura automatica e a promocao de 4% ate
               1 de marco de 2027 nao foi confirmada nesta ronda. So o link
               muda, a taxa fica.

Uso:  python3 verificacao/2026-12-01/aplicar.py
      python3 verificacao/2026-12-01/aplicar.py --dry-run
"""
import json, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DRY = "--dry-run" in sys.argv

TROCAS = {
    "data/corretoras.json": [
        ('"v": "1,985%",\n     "s": "Nada nos primeiros 10.000€ e 1,985% acima disso (taxa de referência menos 0,5 p.p.). Proporcional se o património for inferior a 100.000$. Taxa de 16/11/2026"',
         '"v": "2,047%",\n     "s": "Nada nos primeiros 10.000€ e 2,047% acima disso (taxa de referência menos 0,5 p.p.). Proporcional se o património for inferior a 100.000$. Taxa de 01/12/2026"'),

        ('"v": "4,20% promocional",\n     "s": "Taxa promocional em euros para novos clientes Invest, durante 4 meses a partir da ativação. Para contas abertas até 30 de novembro de 2026. Paga diariamente, sem mínimo e até um saldo de 100.000€. A Trading 212 não publica no site a taxa que se aplica depois: só a mostra na app. Taxas variáveis"',
         '"v": "2,80%",\n     "s": "Taxa em euros, paga diariamente, sem mínimo e até um saldo de 100.000€. A promoção de 4,20%, que só valia para contas abertas até 30 de novembro de 2026, acabou. Verificado a 01/12/2026 em trading212.com/pt/interest-on-cash. Taxas variáveis"'),

        ('"verificado": "16 de novembro de 2026"',
         '"verificado": "1 de dezembro de 2026"'),
    ],
    "eu/data/brokers.json": [
        ('"interest": {"v": "1.985%", "s": "Nothing on the first €10,000, then 1.985% above that (benchmark minus 0.5 pp). Pro-rated if your account is under $100,000. Rate as of 16 November 2026"}',
         '"interest": {"v": "2.047%", "s": "Nothing on the first €10,000, then 2.047% above that (benchmark minus 0.5 pp). Pro-rated if your account is under $100,000. Rate as of 1 December 2026"}'),

        ('"interest": {"v": "4.20%", "s": "Promotional rate in euros for new Trading 212 EU GmbH Invest clients who open an account by 30 Nov 2026, for 4 months from activation. The standard EU GmbH rate is 2.50%. Clients of Trading 212 Markets Ltd (Poland, Italy, Greece and other countries) are not eligible for the promotion and earn 2.50% on euros, in line with the ECB deposit rate. Paid daily, no minimum. EU GmbH pays EUR interest on balances up to €100,000. Rates are variable"}',
         '"interest": {"v": "2.80%", "s": "Trading 212 EU GmbH pays 2.80% on euros, on balances up to €100,000, paid daily with no minimum. The 4.20% promotional rate, which only applied to accounts opened by 30 Nov 2026, has ended. Clients of Trading 212 Markets Ltd (Poland, Italy, Greece and other countries) earn 2.50% on euros, in line with the ECB deposit rate. Checked on 1 December 2026 on trading212.com. Rates are variable"}'),

        ('"href": "https://www.eupersonalfinance.eu/visit/trade-republic"',
         '"href": "https://www.eupersonalfinance.eu/visit/traderepublic"'),

        ('"verified": "16 November 2026"',
         '"verified": "1 December 2026"'),
    ],
}

falhas, feito, novos = [], [], {}

for rel, pares in TROCAS.items():
    p = ROOT / rel
    txt = p.read_text(encoding="utf-8")
    for antigo, novo in pares:
        n = txt.count(antigo)
        if n != 1:
            falhas.append("%s: encontrei %d ocorrencias de %r, esperava 1" % (rel, n, antigo[:70]))
            continue
        txt = txt.replace(antigo, novo)
        feito.append("%-22s %s" % (rel, novo.replace("\n", " ")[:80]))
    novos[p] = txt

for f in feito:
    print("  ", f)
print("\n%d trocas." % len(feito))

if falhas:
    print("\nNADA FOI GRAVADO. %d problemas:" % len(falhas))
    for f in falhas:
        print("  ", f)
    sys.exit(1)

if DRY:
    print("\n--dry-run: nada gravado.")
    sys.exit(0)

for p, txt in novos.items():
    json.loads(txt)          # nao gravar JSON partido
    p.write_text(txt, encoding="utf-8")
    print("gravado:", p.relative_to(ROOT))
