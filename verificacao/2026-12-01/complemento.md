# Complemento de 1 de dezembro de 2026 (rotina das 16:47 UTC)

Nada foi alterado nos ficheiros de dados nem no Webflow.

- **DEGIRO.** A oferta foi substituída ou prolongada. O degiro.pt e o degiro.ie dizem: comissões da primeira transação e custos de manuseamento até 100€ por conta da DEGIRO, "válida até ao dia 31 de dezembro de 2026", só para novos clientes com conta ativada antes de 01/01/2027. Os artigos degiro-bonus e degiro-review do eupersonalfinance.eu (24/11/2026) falam em "up to €/£100 in transaction fee credit" sem data de fim. Continua a não haver objeto `offer` na DEGIRO.
- **Trade Republic, promoção dos 4%.** As páginas do domínio continuam a recusar leitura automática. Os títulos indexados de traderepublic.com/pt-pt/juros dizem "4 % ao ano". Os T&C oficiais (T&C_Customer-Promotions-PT.pdf, cláusula 2.1.7) só descrevem um bónus de 4% durante 2 meses, até 20.000€, para quem convida, desde 12/11/2026. Não mencionam a data de 01/03/2027. Continua por confirmar em fonte primária.
- **Links /visit/.** `/visit/traderepublic`, o slug para que a ronda uniformizou, e `/visit/trade-republic` continuam a dar erro de cliente. `/visit/trading212`, `/visit/degiro` e `/visit/etoro` parecem redirecionar para fora do site. Antes de aplicar o patch que muda o slug, convém abrir `/visit/traderepublic` no browser.
- BCE sem alteração (2,50%). Sem impacto em `countries`, contagens, resumos ou i18n para além do que a adenda já lista.
