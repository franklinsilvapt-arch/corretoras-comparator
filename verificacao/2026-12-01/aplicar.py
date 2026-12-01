#!/usr/bin/env python3
"""Aplica as alteracoes da verificacao de 2026-12-01 aos dois ficheiros de dados.

Aprovado pelo Franklin a 2026-12-01. Substituicao de texto com guarda: se o
texto antigo nao estiver la exatamente uma vez, o script para e nao grava nada.

Fontes e raciocinio em verificacao/2026-12-01/relatorio.md e adenda.md.

  Trading 212  4,20% promocional -> 2,80%   A promocao so valia para contas
                                   abertas ate 30 de novembro de 2026 e acabou.
                                   trading212.com/pt/interest-on-cash mostrava
                                   2,8% em EUR a 1 de dezembro de 2026, sobre
                                   saldos ate 100 000 EUR. O dominio recusa
                                   leitura automatica, o numero foi lido no ecra
                                   pelo Franklin.
  IBKR         1,985% / 1.985%   -> 2,047% / 2.047%   tabela de EUR da IBKR,
                                   tier acima de 10.000, "2.047% (BM - 0.5%)",
                                   IBKR Pro, interactivebrokers.ie
  XTB          taxa preferencial -> 2,60% e taxa padrao -> 1,10%. A tabela de
                                   xtb.com/pt/juros ficou legivel a 1 de
                                   dezembro de 2026: EUR com 4,50% de
                                   boas-vindas, 2,60% preferencial e 1,10%
                                   padrao, com a nota "Taxas de juro preferencial
                                   e padrao em vigor desde 30.11.2026". O
                                   ficheiro EU dizia 3,50% de preferencial e o
                                   PT dizia que a XTB nao imprime a taxa padrao,
                                   o que deixou de ser verdade.
  Lightyear    2,44% / 2.48%     -> 2,53% APY   lightyear.com/pt-pt/vaults a
                                   1 de dezembro de 2026. No mesmo dia a pagina
                                   en-eu mostrou 2.54% e a de precos 2.51%: o
                                   rendimento acompanha a taxa overnight do BCE
                                   e e calculado diariamente, por isso oscila.
                                   Fica o numero da pagina do produto.
  Trade Republic  /visit/trade-republic -> /visit/traderepublic no cta.href do
                                   eu/data/brokers.json. Decisao do Franklin a
                                   2026-12-01: uniformizar no slug sem hifen. O
                                   atalho ja existe no Webflow.

Nota sobre a Trading 212 Markets Ltd: decisao do Franklin a 2026-12-01 foi que
os 2,8% sao a pagina da EU GmbH e a entidade cipriota fica nos 2,50% do BCE. No
eu/data/brokers.json as duas entidades partilham a mesma entrada, por isso a
nota passa a dizer as duas taxas.

Nota sobre o data/corretoras.json: o link da Trade Republic no site portugues e
literaciafinanceira.pt/visita/trade-republic, que e outro site e outro atalho.
Nao foi tocado, porque a decisao era sobre os /visit/ do eupersonalfinance.eu.

Ficam de fora de proposito:
  Trade Republic  a taxa. O dominio recusa leitura automatica. O Franklin
               confirmou 4% sem data de fim a vista, mas o ficheiro diz
               "ate 1 de marco de 2027" e essa frase so se tira depois de
               alguem ver a pagina. So o link muda.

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

        ('"v": "4,50% nos primeiros 90 dias",\n     "s": "Até 20.000€, para contas abertas entre 14/10/2026 e 31/12/2026, com pelo menos uma ordem de ações ou ETFs por mês civil. Quem abriu conta antes de 14/10/2026 tem taxa preferencial até 100.000€ nos primeiros 90 dias. Depois aplica-se a taxa padrão, que a XTB não imprime no site. Taxas de 01/11/2026"',
         '"v": "4,50% nos primeiros 90 dias",\n     "s": "Até 20.000€, para contas abertas entre 14/10/2026 e 31/12/2026, com pelo menos uma ordem de ações ou ETFs por mês civil. Quem abriu conta antes de 14/10/2026 tem taxa preferencial de 2,60% até 100.000€ nos primeiros 90 dias. Depois aplica-se a taxa padrão de 1,10%. As taxas preferencial e padrão estão em vigor desde 30/11/2026. Taxas de 01/12/2026"'),

        ('rende 2,44% TAA em euros em Portugal',
         'rende 2,53% TAA em euros em Portugal'),

        ('"verificado": "16 de novembro de 2026"',
         '"verificado": "1 de dezembro de 2026"'),
    ],
    "eu/data/brokers.json": [
        ('"interest": {"v": "1.985%", "s": "Nothing on the first €10,000, then 1.985% above that (benchmark minus 0.5 pp). Pro-rated if your account is under $100,000. Rate as of 16 November 2026"}',
         '"interest": {"v": "2.047%", "s": "Nothing on the first €10,000, then 2.047% above that (benchmark minus 0.5 pp). Pro-rated if your account is under $100,000. Rate as of 1 December 2026"}'),

        ('"interest": {"v": "4.20%", "s": "Promotional rate in euros for new Trading 212 EU GmbH Invest clients who open an account by 30 Nov 2026, for 4 months from activation. The standard EU GmbH rate is 2.50%. Clients of Trading 212 Markets Ltd (Poland, Italy, Greece and other countries) are not eligible for the promotion and earn 2.50% on euros, in line with the ECB deposit rate. Paid daily, no minimum. EU GmbH pays EUR interest on balances up to €100,000. Rates are variable"}',
         '"interest": {"v": "2.80%", "s": "Trading 212 EU GmbH pays 2.80% on euros, on balances up to €100,000, paid daily with no minimum. The 4.20% promotional rate, which only applied to accounts opened by 30 Nov 2026, has ended. Clients of Trading 212 Markets Ltd (Poland, Italy, Greece and other countries) earn 2.50% on euros, in line with the ECB deposit rate. Checked on 1 December 2026 on trading212.com. Rates are variable"}'),

        ('Accounts opened before 14 Oct 2026 keep 3.50% on up to €100,000 for their first 90 days.',
         'Accounts opened before 14 Oct 2026 get the preferential rate of 2.60% on up to €100,000 for their first 90 days. The standard and preferential rates have been in force since 30 Nov 2026, as published on xtb.com.'),

        ('The Savings money market fund pays 2.48% APY in euros',
         'The Savings money market fund pays 2.53% APY in euros'),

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
