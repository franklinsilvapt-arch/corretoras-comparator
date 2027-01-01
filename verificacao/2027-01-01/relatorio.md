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


---

# Quarta passagem, no browser do computador do Franklin

Pedido do Franklin: confirmar o que bloqueava a data do `data/corretoras.json`. Só o ficheiro do LF foi revisto. O `eu/data/brokers.json` não foi tocado.

## Aplicado

`aplicar-auto-3.py`, só em `data/corretoras.json`:

- XTB: a "Tabela de Taxas e Comissões" é agora a de 30 de dezembro de 2026. Custódia igual (0,02% ao ano acima de 250.000€). A transferência continua a 25€ por ISIN, mas a tabela já não tem a regra dos títulos espanhóis (0,10%, mín. 100€), por isso a frase saiu.
- XTB e eToro: data dos juros passa para 1/1/2027 (taxas iguais).

## Confirmado hoje em fonte primária, sem diferenças

- ActivoBank (preçário de títulos): 1.ª ordem do mês grátis, seguintes 5€ e 5$, serviço de bolsa 3€ por mês, transferência 0,60% (mín. 48,50€).
- Banco Invest (preçário de valores mobiliários, em vigor a 16/07/2026): Lisboa 6,75€, Amesterdão, Paris e Bruxelas 0,10% (mín. 9,50€), Frankfurt 0,15% (mín. 12,50€), EUA 0,02$ por ação (mín. 12,50$), câmbio 0,20%, custódia isenta, dividendos 2% (mín. 2,50€), transferência 0,20% (mín. 20€, máx. 100€).
- BiG (big.pt/Precario/PrecarioBolsa e /Precario): Lisboa 6,95€, Paris e Amesterdão 11,95€, EUA 14,95$, ETPs da Alemanha 14,95€, custódia 6€ por trimestre e isenta na BiGlobal Trade.
- DEGIRO (página e preçário de 29/10/2026): 1€ + 1€, ETFs 2€ + 1€, seleção popular 0€ + 1€, câmbio 0,25% (manual 10€ + 0,25%), conetividade 2,50€ por ano e por bolsa, transferência 20€ por posição.
- eToro: ações 1$ ou 2$, ETFs 0%, custódia e inatividade grátis, conversão 0,75%, juros só em dólares (3,20% e 4,00%).
- IBKR: Tiered 0,05% (mín. 1,25€, máx. 29€), Fixed 0,05% (mín. 3€), Portugal Fixed 0,15% (mín. 6€), 0,75€ por execução em ETFs na Euronext, EUA 0,005$ e 0,0035$ por ação, câmbio automático 0,03%.
- Lightyear: ETFs grátis, ações em euros 1€, EUA 0,1% (máx. 1$), câmbio 0,35%.
- Revolut: 1€ por ordem fora das ordens grátis do plano (Premium 5, Metal e Ultra 10), custódia 0€, transferência 35$ por posição.
- Trade Republic: 4% até 20.000€ para novos clientes até 01/03/2027, liquidação 1€, Preço Direto 2€, planos grátis.
- Trading 212 (trading212.com/terms/invest): comissão e custódia grátis, câmbio 0,15%.
- XTB: 0% até 100.000€ por mês (depois 0,2%, mín. 10€), câmbio 0,5% (0,8% ao fim de semana entre contas), inatividade até 10€ com as mesmas condições, juro padrão 1,30%.
- Openbank (página inicial): 1€ por compra ou venda de ações e ETFs, custódia 0€.

## Continua a bloquear a data

- Trading 212, juros: o nosso texto diz 2,80% até 100.000€ (Trading 212 EU GmbH). As três páginas públicas lidas hoje (/pt/interest-on-cash, /de/interest-on-cash e /terms/invest) dão 2,75% em euros, sem limite de saldo, mas são páginas comuns a todas as entidades e mostram depósitos em RON, ou seja, as condições da Trading 212 Markets Ltd. A taxa da EU GmbH só se vê na app. Pista, não confirmação: no Fórum do Investidor, a 23/12/2026, um cliente com IBAN alemão diz que recebe 2,80%.
- Banco Carregosa: site em manutenção. O texto diz "7€ até 31/12/2026" nas três comissões e essa data já passou. Falta saber se a campanha da GoBulling Investor foi prolongada.
- Trade Republic: os 2,75% dos clientes existentes não estão em nenhuma página pública. Só na app.
- Banco Best, Openbank (câmbio, transferência, dividendos) e N26: os preçários em PDF não se deixaram ler (robots no WebFetch e bloqueio de scripts nos sites).
- Banco Invest: os 7,50€ por trimestre de inatividade não estão no preçário de valores mobiliários. Estão no preçário geral, que não abriu.
- eToro: os 100$ por posição na transferência vêm do apoio ao cliente e não têm página pública.

## Para a próxima ronda do ficheiro EU

- O `eu/data/brokers.json` também diz "Spanish securities: 0.10% (min. €100)" na transferência da XTB, com tradução em NL e PL. A tabela portuguesa de 30/12/2026 já não tem essa regra. Ver as tabelas dos outros países antes de mexer.

`verificado` fica em "1 de dezembro de 2026".


---

# Quinta passagem: decisões do Franklin e preçários que faltavam (15:25 UTC)

## Aplicado

`aplicar-decisoes.py` e as funções de custo em `comparador-corretoras.js` e `comparador-corretoras-staging.js`:

- Trading 212: o Franklin confirmou 2,80% nas contas da Trading 212 EU GmbH (Alemanha, a entidade de Portugal) e 2,75% nas do Chipre. O valor fica. A nota passa a dizer "Verificado a 1/1/2027 na app, para contas na Trading 212 EU GmbH", porque a página pública mostra a taxa do Chipre.
- Banco Carregosa: fim da campanha de 7€ por ordem. Passam a valer os preços normais que o texto já trazia: Euronext 0,08% (mín. 10€), Lisboa 7,50€ (ordens abaixo de 50.000€), EUA 0,05$ por ação (mín. 12,50$). As contas dos cenários (ETF, EUA e plano mensal) seguem os mesmos valores. O site do banco continua em manutenção: estes números vêm da leitura anterior do preçário e ficam por reconfirmar.

## Preçários lidos nesta passagem, sem diferenças

- Banco Best (PDF enviado pelo Franklin, em vigor a 12 de novembro de 2026): Best Trading Pro a 0,08% (mín. 10€) na Xetra e na Euronext, Lisboa 7,90€, EUA 0,05$ por ação acima de 10$ (mín. 14$), custódia não aplicável, manutenção mínima de 250€. Conta normal: Lisboa 6,25€, Europa e EUA 0,25% (mín. 12€), custódia 6€ + IVA por trimestre. Câmbio com diferencial de 5 por mil. Transferência de saída 1,00% + IVA (mín. 30€ + IVA) por ISIN.
- Openbank (tarifário v. 4/2026, lido no visualizador de PDF): ações e ETFs 1,00€, câmbio com diferencial de 1%, dividendos 0,25% (mín. 1,50€), custódia 0,00%, transferência para outra entidade 0,30% (máx. 150€).
- N26 (n26.com/en-eu/stocks-and-etfs): 0,90€ por transação, 3 ordens grátis por mês no Go e 10 no Metal. O PDF de 118 páginas (versão 2.5, de 20.10.2026) abre no browser mas não dá para extrair o texto.
- BiG (preçário completo, parte de títulos de 28-jul-2026): transferência de carteira para outra instituição 0,25% (mín. 25€), obrigações 0,5% (mín. 25€), dividendos 2% (mín. 2,50€), guarda de títulos 6€ por trimestre.
- Banco Invest (folheto de comissões e despesas, em vigor a 08-set-2026): manutenção da conta DO de 7,50€ por trimestre mais selo, só com relações valoradas abaixo de 5.000€ e sem movimentos há mais de 1 ano.

## O que continua sem fonte pública lida hoje

- Banco Carregosa: site em manutenção (todas as linhas).
- Trade Republic: os 2,75% dos clientes existentes só se veem na app.
- eToro: os 100$ por posição na transferência vêm do apoio ao cliente.

`verificado` fica em "1 de dezembro de 2026" até o Franklin decidir.
