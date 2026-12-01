# Verificação de 1 de dezembro de 2026: comparadores de corretoras

Ficheiros verificados:

- `data/corretoras.json`, 16 corretoras, `verificado` = 16 de novembro de 2026. Em produção em literaciafinanceira.pt/comparador-de-corretoras
- `eu/data/brokers.json`, 13 corretoras, `verified` = 16 November 2026. Em produção em eupersonalfinance.eu/compare-brokers-europe e nas páginas por país

Taxa de facilidade de depósito do BCE: 2,50%, em vigor desde 16 de setembro de 2026, sem alteração desde a última ronda. Próxima decisão a 17 de dezembro de 2026. Como o BCE não mexeu, as taxas variáveis que o seguem deviam estar estáveis, e na maior parte estão.

**Nada foi alterado em nenhum dos dois ficheiros. Isto é só o relatório.**

## Build de produção e staging

Sem divergência. Os quatro ficheiros do repo têm estes SHA de blob:

- `eu/broker-comparator.js` e `eu/broker-comparator-staging.js`, ambos `24e696d7eb8d3d983625c2ab5c2dd0fffeb0b279`, 44.854 bytes
- `eu/broker-comparator.css` e `eu/broker-comparator-staging.css`, ambos `d4c548729809693f885582031817351656ebc8f1`, 13.264 bytes

Produção e staging estão iguais, byte a byte.

## Mudou

- Interactive Brokers, juros sobre dinheiro não investido. De 1,985% para 2,047%, continua a ser a taxa de referência menos 0,5 pontos percentuais, continua sem pagar nada nos primeiros 10.000€ e continua proporcional abaixo de 100.000$ de património (interactivebrokers.ie/en/accounts/fees/pricing-interest-rates.php, lido a 1 de dezembro de 2026). Afeta o campo `interest` nos dois ficheiros e a data "Taxa de 16/11/2026" na nota em português.
- Lightyear, rendimento do Savings. O `eu/data/brokers.json` diz 2.48% APY e o `data/corretoras.json` diz 2,44% TAA em euros em Portugal. As páginas da Lightyear dão hoje dois números diferentes entre si, 2.54% APY em lightyear.com/en-eu/vaults e 2.51% APY em lightyear.com/en-eu/pricing (ambas lidas a 1 de dezembro de 2026). Subiu, mas falta decidir qual é o número a usar. Ver em "Não consegui confirmar".

## Afiliados e ofertas

### Links de afiliado

Nenhum 404 confirmado. O que foi possível testar:

- `https://www.interactivebrokers.ie/mkt/?src=iitww1&url=%2Fen%2Fwhyib%2Foverview.php`, HTTP 200, abre na página "Why Trade Globally with IBKR?" do site da própria IBKR Irlanda. OK.
- `https://www.eupersonalfinance.eu/visit/etoro`, HTTP 302 para `https://go.etoro.com/en/deposit/tiered-bonus?utm_serial=HelpMeChoose`. Vai para a página do bónus por depósito, não para a homepage. OK.
- `https://link-pso.xtb.com/pso/EHB4E`, HTTP 302 para `https://www.xtb.com/int?campaignId=122&label=Eupf&partnerId=38654&refType=1`. Landing internacional da XTB com os parâmetros de campanha. OK.
- `https://www.eupersonalfinance.eu/visit/degiro`, HTTP 302 para `https://www.degiro.com/?tap_a=56340-8d2ff5&tap_s=636409-a2bfc8`. O redirecionamento funciona, mas o destino é a homepage genérica da DEGIRO com os parâmetros de tracking, não uma página de abertura de conta. Vale a pena ver se é isso que queres.

Não foi possível testar, por recusa de leitura automática ou por erro do destino. Nenhum destes é prova de link partido, só não deu para confirmar:

- `https://www.eupersonalfinance.eu/visit/trade-republic`, erro de cliente sem código. Pode ser um /visit/ que já não existe. Convém um clique teu.
- `https://www.eupersonalfinance.eu/visit/trading212`, erro de cliente sem código. Mesmo caso.
- `https://www.trading212.com/join/IITW`, erro de cliente sem código. Mesmo caso. É o link de afiliado da Trading 212 no `eu/data/brokers.json`.
- `https://www.eupersonalfinance.eu/visit/lightyear` e `https://www.eupersonalfinance.eu/visit/wise`, recusados pelo robots.txt.
- `https://revolut.ngih.net/mOAZg7` e `https://partner.scalable-capital.de/go.cgi?...`, recusados pelo robots.txt.
- `https://lp.freedom24.com/en/begin?utm_source=3025&...`, erro de cliente sem código.

As entradas com `cta.plain` a true continuam as três de sempre, Saxo, BUX e Bitpanda, e ficam sem afiliado de propósito.

### Ofertas de inscrição

Comparado cada objeto `offer` com o artigo para onde o campo `a` aponta:

- Trading 212. O comparador diz "Free fractional share worth up to €100" com o código IITW. O artigo trading-212-promo-code, com data de 30 de novembro de 2026, diz o mesmo e imprime IITW. Bate certo.
- Lightyear. O comparador diz "Free fractional share worth up to €100" com o código INVESTINGINTHEWEB. O artigo lightyear-promo-code, de 25 de novembro de 2026, diz o mesmo e imprime o mesmo código. Bate certo.
- eToro. O comparador diz "Free asset worth up to $500, tiered by your first deposit". O artigo etoro-promo confirma os escalões, 40$ entre 500$ e 999$, 100$ entre 1.000$ e 4.999$, 300$ entre 5.000$ e 9.999$ e 500$ a partir de 10.000$. Bate certo. Reparo no artigo, não no comparador: a caixa de código do artigo mostra "4mCuruK" mas o texto diz que não é preciso código. Convém arrumar isso no artigo.
- Freedom24. O comparador diz "Up to 20 free stocks when you sign up and fund the account, promo code required". O artigo freedom24-promo-codes-and-bonuses confirma, e detalha que os 20 só saem a partir de 50.000€ e que os códigos são WELCOME1, WELCOME5, WELCOME20 e WELCOME50, por escalão. Bate certo em substância, mas o comparador não diz que são precisos 50.000€ para os 20.
- XTB. O comparador diz "Free share in some countries, depending on the local campaign" com o código IITW. O artigo xtb-referral-code, de 24 de novembro de 2026, concorda que o IITW é uma etiqueta de atribuição e não um desbloqueio universal. **Mas as campanhas por país que o artigo lista acabaram todas a 30 de novembro de 2026**, uma ação da Porsche AG na Alemanha, uma da Enel em Itália e uma da Veolia em França. Ou seja, hoje o artigo já está desatualizado e a oferta do comparador fica sem campanha nenhuma por trás na maior parte dos países. Decisão tua.
- Revolut. O comparador diz "€10 to €30 in welcome rewards". O artigo revolut-welcome-promo-bonus confirma. Bate certo. Reparo: as ofertas de Espanha e Portugal, ambas de 10€, têm no artigo a data limite de 31/12/2026.

### Ofertas com data marcada

- DEGIRO. **Não existe nenhum objeto `offer` na entrada da DEGIRO do `eu/data/brokers.json`, nem no `data/corretoras.json`.** A campanha com data de 30 de setembro de 2026 que ficou no comparador por tua decisão não está lá. Ou foi retirada numa ronda anterior, ou nunca esteve neste ficheiro. Nas páginas que abri, degiro.ie/fees e o artigo degiro-review, não há campanha nenhuma com data, nem como ativa, nem como prolongada, nem como substituída. O artigo menciona de passagem "£100/€100 in transaction fee credit" com link para outra página, sem data. Diz-me se a oferta deve voltar a entrar e com que texto.
- Trading 212, taxa promocional. Ver a secção seguinte. É a data que mais urge.
- XTB, campanha de juros. Continua aberta. A página xtb.com/pt/juros diz "A promoção aplica-se a novos clientes que abrirem uma conta entre 14.10.2026 e 31.12.2026", 4,5% nos primeiros 90 dias até 20.000€, com pelo menos uma transação de ações ou ETFs por mês civil. Quem abriu conta antes de 14.10.2026 mantém a taxa preferencial até 100.000€ nos primeiros 90 dias. Bate certo com os dois ficheiros.

### Códigos promocionais

- IITW na Trading 212, confirmado no artigo.
- IITW na XTB, confirmado no artigo.
- INVESTINGINTHEWEB na Lightyear, confirmado no artigo.

## Traduções

As traduções neerlandesa e polaca de cada entrada vivem em `eu/data/i18n.nl.json` e `eu/data/i18n.pl.json`, com `translated_from` a 2026-10-21. O neerlandês já está atrasado em relação ao inglês, antes de qualquer alteração desta ronda:

- `brokers.ibkr.t.interest`. O inglês diz 1.985% com data de 16 de novembro. O neerlandês diz 1,968% com "stand op 20 oktober 2026". Vai ficar atrasado duas vezes, porque o inglês passa a 2,047%.
- `brokers.lightyear.t.interest`. O inglês diz 2.48% APY e o neerlandês diz 2,46% APY.
- `brokers.trading212.t.interest`. Tem a data de 30 de novembro de 2026 escrita na nota, igual ao inglês. Se o inglês mudar, esta linha muda.
- `brokers.xtb.t.interest`. Tem as datas da campanha, 14 de outubro a 31 de dezembro de 2026, e a taxa padrão de 1,10%. Igual ao inglês por agora.

Linhas que ficam desatualizadas se aprovares o que está em "Mudou", nos dois idiomas:

- `brokers.ibkr.t.interest` em `eu/data/i18n.nl.json` e `eu/data/i18n.pl.json`
- `brokers.lightyear.t.interest` em `eu/data/i18n.nl.json` e `eu/data/i18n.pl.json`

Não traduzi nem corrigi nada.

## Contagens e páginas por país

Nenhuma lista `countries` do `eu/data/brokers.json` muda nesta ronda:

- Trading 212. A lista oficial por entidade em helpcentre.trading212.com confirma as duas entradas. A EU GmbH cobre DE, AT, DK, FI, FR, IS, IE, LI, LU, NL, NO, PT, ES e SE mais a Suíça, que está fora do EEE e por isso bem excluída. A Markets Ltd cobre BG, HR, CZ, EE, GR, HU, IT, LV, LT, MT, PL, CY, RO, SK e SI. Igual ao que está no ficheiro.
- As quatro corretoras com `countries` a null continuam a não publicar lista. XTB, Freedom24, Saxo e Bitpanda. Não inventei nada.
- Trade Republic, Lightyear, DEGIRO, eToro, IBKR, Revolut, Scalable, BUX. Sem alteração de disponibilidade encontrada.

Logo, **as contagens de corretoras nas descrições SEO dos itens da coleção Broker Countries do Webflow continuam certas**. Nada a mexer aí.

## Resumos estáticos por país

O campo Summary e o Summary heading dos itens da coleção Broker Countries incluem a lista de corretoras, a proteção e as contagens. Nenhum desses três elementos muda nesta ronda, por isso o conteúdo dos resumos continua correto.

O que muda é a data. Se aprovares as alterações, o `verified` do `eu/data/brokers.json` passa de "16 November 2026" para a data nova, e qualquer resumo que mostre a data de verificação fica desatualizado em **todos** os países das duas coleções. Também fica desatualizado o item Netherlands no local neerlandês e o item Poland no local polaco.

Nada foi escrito no Webflow.

## Não consegui confirmar

- **Trading 212, taxa de juro. É o item mais urgente desta ronda.** O `eu/data/brokers.json` diz 4.20% e explica que é promocional "for new Trading 212 EU GmbH Invest clients who open an account by 30 Nov 2026". O `data/corretoras.json` diz 4,20% promocional "Para contas abertas até 30 de novembro de 2026". **Esse prazo acabou ontem.** As páginas trading212.com/terms/invest e trading212.com/interest-on-cash recusam leitura automática, por isso não consegui ver se a campanha acabou, foi prolongada ou foi substituída. Os dois comparadores estão hoje a publicar uma taxa cuja condição de acesso já expirou segundo o próprio texto que lá está. Precisa de um clique teu, hoje.
- XTB, taxa padrão. Os dois ficheiros dizem 1,10%. A página xtb.com/pt/juros não imprime a taxa padrão, só diz que é variável e revista semanalmente, e a tabela de taxas da página vem vazia na leitura. A campanha está confirmada, a taxa padrão não. Não dá para confirmar com fonte primária sem abrir o PDF dos termos ou ver a app.
- Lightyear, qual dos dois números. A página dos Vaults diz 2.54% APY e a página de preços diz "Up to 2.51% APY on your Euros". A página de preços é a que diz claramente "Interest rates shown are what you get after fees", com uma comissão de 0,15% ou menos. Nenhuma das duas tem data de atualização, a comparação de preços da página de preços é "as of 01.09.2026". Escolhe tu o número e a fonte.
- Trade Republic, promoção dos 4%. As páginas traderepublic.com/en-de/interest e traderepublic.com/pt-pt recusam leitura automática. A página de apoio support.traderepublic.com abriu mas não tem percentagens nenhumas. A taxa padrão de 2,50% continua coerente com o BCE, que não mexeu, mas a promoção de 4% até 20.000€ válida até 1 de março de 2027 não foi confirmada nesta ronda. A página de apoio diz uma coisa que vale a pena notar, que os utilizadores com IBAN Trade Republic na Alemanha, França e Itália ganham juros sobre saldo ilimitado e os restantes até 50.000€.
- As corretoras portuguesas com juros a 0%. ActivoBank, Banco Best, BiG, Carregosa, Invest e Openbank têm como fonte PDFs de preçário que não foram reabertos nesta ronda. Ficam como estão.
- Comissões. Como de hábito mexem pouco, e nesta ronda não encontrei nenhuma alteração nas páginas que abri. Não reverifiquei as tabelas de comissões linha a linha.

## Próximo passo

Aprovas ou corriges, e só depois é que se mexe nos ficheiros de dados, nas traduções e nos resumos do Webflow. Nada foi tocado.
## Acrescento das 17:00 UTC (execução de teste)

Leitura da API das GitHub Actions (GET /repos/franklinsilvapt-arch/REPO/actions/workflows): funcionou nos três repos, sem erro. O `aplicar-alteracoes.yml` aparece e está ativo em depositos-comparator, corretoras-comparator e savings-comparator. Não disparei nenhum workflow.

As rondas foram aplicadas às 16:51 e 16:52 UTC, antes de o `complemento.md` desta pasta ter sido publicado. O resultado da reverificação das entradas que faltavam está nesse ficheiro.
- O `cta.href` da Trade Republic já está em produção como `/visit/traderepublic`, e esse atalho deu erro de cliente às 16:50 UTC. Se estiver mesmo partido, os cliques na Trade Republic caem no vazio. Convém abri-lo no browser.

## Correção das 17:30 UTC

- O Franklin confirmou que os links `/visit/` da Trade Republic funcionam. O erro de cliente vinha da ferramenta de leitura e não do link. Retiro o aviso.
- Trade Republic, promoção de 4%. Continua sem fonte primária. Os T&C de promoções (PT, EN, AT e ES, cláusula 2.1.7) só descrevem 4% até 20.000€ durante 2 meses para clientes antigos que convidem alguém, desde 12/11/2026 e sem data de fim. A taxa padrão também não está impressa em documento nenhum. A oferta de 4% para novos clientes até 01/03/2027 só aparece em fontes secundárias (Rankia, DutchReview). Precisa de um clique teu na app ou no browser.
