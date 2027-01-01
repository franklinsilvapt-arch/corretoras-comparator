# Verificação automática de 1 de janeiro de 2027: corretoras (LF e EUPF)

Nada foi aplicado. Sem `aplicar-auto.py`, sem dispatch, sem mudanças nas traduções nem no Webflow. As datas ficam como estão: `verificado` "1 de dezembro de 2026" em data/corretoras.json e `verified` "1 December 2026" em eu/data/brokers.json.

## Porque é que a ronda ficou curta

As fontes guardadas nos dados (campo `src`) não abriram nesta sessão: todas deram PROVENANCE_REQUIRED antes de o pedido chegar aos sites. Só abriram páginas devolvidas por pesquisa, quase sempre cópias guardadas de 31/12/2026. Nenhuma taxa de juro foi lida hoje numa fonte primária com número, por isso nenhuma entrada ficou confirmada e nenhuma data pôde mudar.

BCE: facilidade de depósito a 2,75% desde 23/12/2026 (subida de 0,25 p.p. decidida a 17/12/2026).

## O que se leu (não chega para aplicar)

- XTB Portugal, https://www.xtb.com/pt/juros (cópia de 31/12/2026): "A promoção aplica-se a novos clientes que abrirem uma conta entre 14.10.2026 e 31.12.2026." A campanha de 4,50% acabou ontem. O nosso texto já o diz nos dois ficheiros, mas em tempo presente ("só abrange contas abertas entre..."). A tabela de taxas veio vazia, por isso os 1,30% não ficam reconfirmados.
- Trading 212, centro de ajuda (cópia de 31/12/2026): confirma o limite de 100.000€ por conta em euros desde 3/12/2026. Não publica a taxa em número.
- Trade Republic, https://traderepublic.com/en-be/interest: cópia antiga que ainda diz 2% até 50.000€. Não serve.
- Scalable Capital: várias notícias de 18/12/2026 (p. ex. infranken.de) dizem que desde hoje a conta Tagesgeld paga 2,85% a todos e 6% a novos clientes até 10.000€, de 1/01 a 1/03/2027. O eu/data/brokers.json diz "2.60% ... Rises to 2.85% on 1 January 2027". Falta ler a página da Scalable.

## Afiliados e ofertas

- Trading 212 (IITW) e Lightyear (INVESTINGINTHEWEB): os artigos do EUPF (datados de 23/12/2026) batem certo com o texto e o código das ofertas.
- XTB: o artigo (31/12/2026) diz que nenhum dos oito países verificados tem ação gratuita para novos clientes agora. A oferta diz "Free share when XTB runs a campaign in your country", o que continua certo. O código IITW bate certo.
- DEGIRO: não há objeto `offer` no eu/data/brokers.json. O artigo degiro-bonus (4/12/2026) descreve o reembolso de comissões até 100€ sem data de fim e sem dizer se a campanha está ativa. Não consegui ler a página do DEGIRO.
- Os links de afiliado e os /visit/ não foram testados: deram PROVENANCE_REQUIRED.

## Build EU

eu/broker-comparator.js e .css são iguais aos pares de staging.


---

# Segunda passagem, com o Franklin presente (11:00 a 11:25 UTC)

As páginas que de manhã davam PROVENANCE_REQUIRED abriram. Muitas são cópias guardadas: a data vai indicada quando conta.

## Aplicado

`aplicar-auto.py`: [dry run](https://github.com/franklinsilvapt-arch/corretoras-comparator/actions/runs/53130460462) e [aplicação](https://github.com/franklinsilvapt-arch/corretoras-comparator/actions/runs/53130479529), ambos com success.

- IBKR, nos dois ficheiros: 2,190% para 2,564% (https://www.interactivebrokers.ie/en/accounts/fees/pricing-interest-rates.php).
- Lightyear Savings: Portugal 2,55% para 2,72%, Europa 2,54% para 2,75% (https://lightyear.com/en-pt/vaults e /en-eu/vaults).
- Scalable: 2,60% para 2,85%. Na Alemanha, 6% para novos clientes até 10.000€ até 1/03/2027.

Traduções NL e PL atualizadas. Webflow, só staging: resumos dos 22 países, mais NL e PL.

## Ofertas e links

- DEGIRO: há campanha ativa em degiro.ie, até 100€ em comissões, válida até 31/01/2027 e só para contas irlandesas. Em degiro.pt não aparece nenhuma.
- eToro: a oferta bate certo com o artigo.
- XTB e IBKR: os links de afiliado levam ao sítio certo. Os restantes recusam leitura automática e têm de ser abertos à mão.

## Continua por confirmar, bloqueia a data

Trade Republic, Trading 212, XTB (a tabela de taxas vem vazia), eToro (cópia de 11/12/2026) e as comissões, que não foram revistas uma a uma.


---

# Terceira passagem: decisão do Franklin

`aplicar-auto-2.py`: [dry run](https://github.com/franklinsilvapt-arch/corretoras-comparator/actions/runs/53131817380) e [aplicação](https://github.com/franklinsilvapt-arch/corretoras-comparator/actions/runs/53131838036), ambos com success.

- DEGIRO: oferta nova no eu/data/brokers.json, com o texto a dizer que é só para a Irlanda e até 31/01/2027. Aparece em todos os países, porque o comparador não filtra ofertas por país. Tirar a 1/02/2027.
