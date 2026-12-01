# Adenda de 1 de dezembro de 2026

Escrita depois do `relatorio.md`, com o que o Franklin decidiu nesse mesmo dia e com a segunda ronda de confirmações.

## Decisões do Franklin

- Trading 212. A promoção acabou. A página trading212.com/pt/interest-on-cash mostrava 2,8% em euros, sobre saldos até 100 000 EUR, juros pagos diariamente, sem promoção nenhuma anunciada. O Franklin leu no ecrã, o domínio recusa leitura automática. A página mostra ainda USD 3,3%, GBP 3,55%, HUF 3%, PLN 2,25%, CZK 3%, RON 3,5%, DKK 0,25% e NOK 0,25%.
- Trading 212 Markets Ltd. Fica nos 2,50%. A página lida é a portuguesa, ou seja a EU GmbH. No `eu/data/brokers.json` as duas entidades partilham a mesma entrada, por isso a nota passa a dizer as duas taxas.

## O que o patch faz

`verificacao/2026-12-01/aplicar.py`, seis trocas de texto com guarda. As três do `data/corretoras.json` foram testadas contra o ficheiro real e passam todas. As três do `eu/data/brokers.json` são verificadas pelo `dry_run` do workflow.

| ficheiro | entrada | de | para |
|---|---|---|---|
| data/corretoras.json | IBKR | 1,985%, taxa de 16/11/2026 | 2,047%, taxa de 01/12/2026 |
| data/corretoras.json | Trading 212 | 4,20% promocional | 2,80% |
| data/corretoras.json | verificado | 16 de novembro de 2026 | 1 de dezembro de 2026 |
| eu/data/brokers.json | ibkr | 1.985%, as of 16 November | 2.047%, as of 1 December |
| eu/data/brokers.json | trading212 | 4.20% | 2.80%, com Markets Ltd a 2.50% |
| eu/data/brokers.json | verified | 16 November 2026 | 1 December 2026 |

Corre primeiro com `dry_run` ligado.

## Confirmado na segunda ronda

- Lightyear. Relido. A página dos Vaults diz 2.54% APY no título, na navegação e no meta, e a de preços diz "Up to 2.51% APY on your Euros". Duas páginas primárias com dois números. A lista de países continua dentro de um FAQ que não abre, por isso a exclusão da Bélgica também não foi reconfirmada. Não entra no patch.
- XTB. A taxa padrão de 1,10% continua sem estar impressa em lado nenhum. A página pt/juros confirma a campanha de 4,5% para contas abertas entre 14.10.2026 e 31.12.2026, até 20.000€, nos primeiros 90 dias, com pelo menos uma ordem por mês civil. O PDF dos termos devolve erro. A tabela de taxas da página vem vazia na leitura. Nada muda.
- Trade Republic. Tentei traderepublic.com/pt-pt/juros, traderepublic.com/pt-pt e support.traderepublic.com/pt-pt/1533. Todos falharam. A promoção dos 4% até 1 de março de 2027 continua por confirmar.

## Links de afiliado, o que se passa afinal

Dois problemas diferentes, que no relatório apareciam misturados:

**1. O domínio recusa leitura automática.** Não diz nada sobre o link estar bom ou mau. É o caso de `revolut.ngih.net`, `n26-eu.c2nwa3.net`, `partner.scalable-capital.de` e dos `/visit/lightyear` e `/visit/wise`, todos travados pelo robots.txt, e dos domínios `trading212.com`, `traderepublic.com` e `lp.freedom24.com`, que devolvem erro a qualquer pedido automático. A prova de que é bloqueio e não link partido está na própria página que o Franklin mandou: `trading212.com/pt/interest-on-cash` abre perfeitamente no browser dele e devolve erro a todas as minhas tentativas. Portanto o `trading212.com/join/IITW` e o link da Freedom24 estão provavelmente bons.

**2. O eupersonalfinance.eu responde, mas estes atalhos não existem.** Este é o achado a sério. O site não bloqueia nada, responde bem:

- `/visit/degiro` devolve 302 para `degiro.com/?tap_a=56340-8d2ff5&tap_s=636409-a2bfc8`
- `/visit/etoro` devolve 302 para `go.etoro.com/en/deposit/tiered-bonus?utm_serial=HelpMeChoose`

E no mesmo domínio, ao mesmo tempo, estes quatro devolvem erro 4xx do próprio site:

- `/visit/trade-republic`
- `/visit/traderepublic`
- `/visit/trading212`
- `/visit/trading-212`

Testei as quatro grafias de propósito, para separar "o atalho mudou de nome" de "o atalho desapareceu". Nenhuma responde. Como dois atalhos do mesmo tipo e do mesmo domínio funcionam, a explicação que sobra é que os atalhos da Trade Republic e da Trading 212 não existem. A ferramenta não me dá o código exato, por isso não posso dizer se é 404 ou outra coisa. Um `curl -I` a partir do teu computador resolve isso num segundo.

Isto importa porque o `/visit/trade-republic` é o `cta.href` da Trade Republic no `eu/data/brokers.json` e está também no mapa AFF do savings-comparator, e o `/visit/trading212` é o afiliado das duas entradas da Trading 212 no savings-comparator. Se estiverem mesmo partidos, há cliques a cair no vazio nos dois sites.

Não mexi em nenhum link.
