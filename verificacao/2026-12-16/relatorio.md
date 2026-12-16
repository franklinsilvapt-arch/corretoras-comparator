# Verificação automática de 16 de dezembro de 2026: corretoras

Nada foi aplicado em `data/corretoras.json` nem em `eu/data/brokers.json`. As datas ficam em 1 de dezembro de 2026. Não houve dispatch.

## Porque é que esta ronda ficou curta

- 79 páginas oficiais (todas as fontes guardadas nos dados) foram bloqueadas antes de o pedido chegar aos sites. O erro foi `PROVENANCE_REQUIRED`: "The user did not answer an earlier permission request in time". A ferramenta de leitura pediu uma autorização e não havia ninguém para a dar. Não foi falha dos sites.
- Só abriram páginas devolvidas pela pesquisa. Com isso esgotou-se o limite de 100 chamadas à web por execução: 91 leituras pedidas (79 bloqueadas) e 9 pesquisas.
- BCE: facilidade de depósito a 2,50% desde 16/09/2026 (https://www.ecb.europa.eu/mopo/implement/sf/html/index.en.html, cópia de 3/11/2026). Próxima decisão a 17/12/2026, amanhã. Se mexer, as taxas variáveis mudam antes da ronda de 1 de janeiro.

## Lido

- Lightyear Savings. Temos 2,53%. https://lightyear.com/en-pt/vaults mostra hoje 2.54% APY e o título indexado de en-eu diz 2.49%. Os números não coincidem, por isso não mudei.
- XTB. https://pt.xtb.com/juros-sobre-fundos-nao-investidos redireciona para outro endereço e já não havia chamadas para o abrir.

Produção e staging do broker comparator EU continuam iguais, byte a byte (JS e CSS).

## Afiliados e ofertas (artigos lidos no CMS do Webflow)

- Trading 212 (IITW), Lightyear (INVESTINGINTHEWEB), eToro e Revolut batem certo com os artigos.
- XTB. O artigo (11/12/2026) diz que as campanhas da Alemanha, Itália e França acabaram a 30/11. Portugal tem uma até 31/12/2026, limitada a 2.500 participantes e quase esgotada, e não precisa de código. O texto da oferta continua verdadeiro, mas cada vez com menos países.
- DEGIRO. Continua sem objeto `offer`. O artigo degiro-bonus (4/12/2026) já não dá data de fim. A 1/12 o site dizia 31/12/2026. Não consegui reler.
- Os links de afiliado não foram testados nesta execução.

## Datas a acabar a 31/12/2026

- XTB: 4,50% para contas abertas até 31/12/2026, nos dois ficheiros.
- Carregosa: 7€ por ordem até 31/12/2026 em `data/corretoras.json`.
- Revolut: ofertas de Espanha e Portugal no artigo.

## Não consegui confirmar

Nenhuma corretora ficou confirmada. Bloqueiam a data todas as entradas dos dois ficheiros, incluindo os juros da IBKR, Trading 212, Trade Republic, XTB, Scalable e BUX, as comissões e as listas `countries`.
