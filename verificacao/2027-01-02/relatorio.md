# Banco Carregosa: verificação de 2027-01-02

O site do banco voltou da manutenção. Fonte: https://www.bancocarregosa.com/pt/repositorio/precarios/precario-de-produtos-financeiros.pdf, "Entrada em vigor: 03 de dezembro de 2026", 36 páginas, lido hoje no browser.

## Preços normais da GoBulling Investor (secção 3.2, pág. 22, e secção 5.1, pág. 31): sem diferenças

- Euronext Paris, Amesterdão e Bruxelas: 0,08% (mín. 10€)
- Euronext Lisboa: 7,50€ em ordens abaixo de 50.000€ e 0,08% a partir daí
- EUA: 0,05$ por ação (0,03$ em ações abaixo de 10$), mínimo de 12,50$ por ordem
- Custódia: não se aplica na GoBulling Investor e Pro, exceto ADRs sem dividendos
- Transferência sem mudança de titular: 0,25% (mín. 10€) em ações da Euronext e 0,25% (mín. 25€) nos outros títulos
- Câmbio: o diferencial de +/-0,5% está escrito na secção da GoBulling Pro (pág. 8). A secção da GoBulling Investor não fala de câmbio

## Por decidir: a campanha de 7€ foi prolongada

Secção 3.1, pág. 21: "GoBulling Investor - Campanha Promocional - Válido até 30 de junho de 2027".

- Ações e ETFs em Lisboa, Paris, Amesterdão e Bruxelas: 7€ em ordens abaixo de 20.000€
- Lisboa de 20.000€ a 50.000€: 7,50€. A partir de 50.000€: 0,08%
- Paris, Amesterdão e Bruxelas a partir de 20.000€: 0,08% (mín. 10€)
- EUA: 7€ em ordens abaixo de 20.000$. Acima disso, 0,05$ por ação (mín. 12,50$)

Nada aplicado. O texto em `data/corretoras.json` e as funções de custo do `carregosa` em `comparador-corretoras.js` e `comparador-corretoras-staging.js` têm de mudar juntos, com o ok do Franklin.

| Campo | Agora | Com a campanha |
|---|---|---|
| etfFee | 0,08% (mín. 10€) · GoBulling Investor, na Euronext. Acresce 4% de selo | 7€ até 30/06/2027 · GoBulling Investor, ordens < 20.000€ na Euronext. Depois: 0,08% (mín. 10€). Acresce selo |
| pt | 7,50€ · Ordens abaixo de 50.000€. Acresce selo | 7€ até 30/06/2027 · Depois: 7,50€ (ordens < 50.000€) |
| usFee | 0,05$ por ação (mín. 12,50$) · Acresce selo | 7€ até 30/06/2027 · Ordens até 20.000$. Depois: 0,05$/ação (mín. 12,50$). Acresce selo |
| contas (etf, us, plan) | 0,08% (mín. 10€), 0,05$/ação (mín. 12,50$), 12 ordens a 0,08% (mín. 10€) | as do commit anterior a 9f2ebef, com "30/06/2027" no lugar de "31/12/2026": 7€ abaixo de 20.000€, 7€ abaixo de 20.000$, 12 ordens a 7€ |

## Decisão do Franklin (2027-01-02): repor a campanha

- `comparador-corretoras.js` e `comparador-corretoras-staging.js`: as contas do `carregosa` voltam a 7€ por ordem abaixo de 20.000€ (ETF), 7€ abaixo de 20.000$ (EUA) e 12 ordens a 7€ (plano mensal), com "30/06/2027".
- `aplicar-carregosa.py`: repõe o texto de `etfFee`, `pt` e `usFee` em `data/corretoras.json`, com guarda.
- O código do site está fixo a um commit. As contas só mudam no site quando o hash for trocado no custom code do Webflow. O script dos dados corre a sério nessa altura, para texto e contas mudarem juntos.
