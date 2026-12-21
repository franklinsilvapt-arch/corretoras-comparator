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

---

# Segunda passagem, com o Franklin presente (10:00 a 10:25 UTC)

## Aplicado

`aplicar-auto.py`. [Dry run](https://github.com/franklinsilvapt-arch/corretoras-comparator/actions/runs/49772620089) e [aplicação](https://github.com/franklinsilvapt-arch/corretoras-comparator/actions/runs/49772656025), ambos com success.

- Interactive Brokers, nos dois ficheiros: 2,047% para 1,917% (https://www.interactivebrokers.ie/en/accounts/fees/pricing-interest-rates.php).
- Scalable Capital, no EU: 2.60% mantém-se. A nota passa a dizer que sobe para 2.85% a 1 de janeiro de 2027 (https://de.scalable.capital/tagesgeld).
- Traduções NL e PL da IBKR e da Scalable atualizadas. Em polaco, o złoty na IBKR passa a 1,519%.
- Webflow: resumo da IBKR atualizado nos 22 países, mais NL e PL. Só no staging.

As datas dos ficheiros não mudam.

## Confirmado

DEGIRO (comissões), eToro (ETF e inatividade), Lightyear (comissões e câmbio) e as listas de países da Trading 212.

## Não consegui confirmar

- Trade Republic: a página de juros falhou e a de apoio não tem taxas. A página da Alemanha no nosso site, editada a 15/12, fala em 5% até 20.000€ até 1/02/2027, mas o `brokers.json` diz que a Alemanha não tem oferta para novos clientes.
- Trading 212 e XTB: as páginas abriram, mas sem as taxas.
- Lightyear Savings: 2.52% em en-eu e 2.54% em en-pt. Temos 2.53%.
- As restantes comissões e fontes não foram abertas.

---

# Terceira passagem, com o que o Franklin enviou e aprovou

`aplicar-auto-2.py`. [Dry run](https://github.com/franklinsilvapt-arch/corretoras-comparator/actions/runs/49776419743) e [aplicação](https://github.com/franklinsilvapt-arch/corretoras-comparator/actions/runs/49776479366), ambos com success.

- Trade Republic, EU: 5% na Alemanha para novos clientes, até €20,000 e até 1 February 2027.
- XTB: 4,50%, 2,60% e 1,10% confirmados, em vigor desde 14/12/2026. Aviso de CFD no PT de 77% para 79%.
- Trading 212: 2,80% confirmado a 16/12/2026.
- Traduções NL e PL atualizadas. A holandesa ainda dizia 3,50% na taxa preferencial da XTB e passou a 2,60%.
- Webflow, só staging: resumo de corretoras da Alemanha.

---

# 21 de dezembro, aprovado pelo Franklin

`aplicar-auto-3.py`: Lightyear Savings passa de 2,53% para 2,55% no lf.pt (lightyear.com/en-pt/vaults, fundo da J.P. Morgan) e para 2,54% no EUPF (lightyear.com/en-eu/vaults, fundo da BlackRock). As duas páginas da Lightyear mostram fundos diferentes.
