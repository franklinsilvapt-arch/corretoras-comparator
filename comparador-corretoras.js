/* Comparador de corretoras - LiteraciaFinanceira.pt
   Dados em data/corretoras.json (editar ali os valores). Fórmulas de custo em CALC, abaixo. */
(function () {
  'use strict';
  var scriptEl = document.currentScript;
  var BASE = scriptEl ? scriptEl.src.replace(/[^/]*$/, '') : 'https://franklinsilvapt-arch.github.io/corretoras-comparator/';
  var LF = 'https://www.literaciafinanceira.pt';
  /* Código fixo a um commit: quando o script é carregado do jsDelivr com @<commit>, o JS, o CSS e os logos só mudam
     quando esse commit é trocado no custom code do Webflow. Os dados vêm sempre do GitHub Pages (main), para as taxas
     continuarem a atualizar sem republicar o Webflow. */
  var DADOS = 'https://franklinsilvapt-arch.github.io/corretoras-comparator/';
  var FIXO = /^https:\/\/cdn\.jsdelivr\.net\/gh\/franklinsilvapt-arch\/corretoras-comparator@[0-9a-f]{40}\//.test(BASE);
  /* Os dados são tratados como não confiáveis. Links: só https e só para estes domínios (uma corretora nova implica
     juntar aqui o domínio e fixar um commit novo). Cores e logos dos dados também são validados antes de irem para o HTML. */
  var HOSTS = ['www.literaciafinanceira.pt','www.activobank.pt','www.bancobest.pt','www.big.pt','www.bancocarregosa.com',
    'www.bancoinvest.pt','bancoinvest.pt','www.degiro.pt','www.etoro.com','www.interactivebrokers.ie','lightyear.com',
    'n26.com','docs.n26.com','www.openbank.pt','www.revolut.com','help.revolut.com','traderepublic.com',
    'www.trading212.com','www.xtb.com'];
  function urlOk(u){
    try { var x = new URL(String(u)); return (x.protocol === 'https:' && !x.username && !x.password && HOSTS.indexOf(x.hostname) > -1) ? x.href : ''; }
    catch(e){ return ''; }
  }
  function corOk(c){ return /^#[0-9a-fA-F]{3,8}$/.test(String(c)) ? String(c) : '#1A1A1A'; }
  function imgOk(v){ v = String(v || ''); return /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+\/=]+$/.test(v) ? v : ''; }
  var RISK = 'Investir envolve risco de perda de capital.';
  var CONF = 'A confirmar';
  var VERIFIED, USD_EUR, ETF_PRICE, US_PRICE_USD, B, PAIRS, LOGOS = window.LF_CC_LOGOS || {};
  /* IBKR Tiered na Xetra: comissão 0,05% (mín. 1,25€, máx. 29€) + compensação 0,02€ + 0,0008% (máx. 4,02€) + regulatória 0,01€.
     Taxa de bolsa isenta nas ordens de retalho encaminhadas pelo SmartRouting (tabela Xetra IBIS da IBKR Ireland). */
  function ibXetra(a){ return Math.min(29,Math.max(1.25,a*0.0005))+Math.min(4.02,0.02+a*0.000008)+0.01; }
  var TOP = ['xtb','trading212','traderepublic'];
    var CALC = {
    'activobank': {
      etf: function(a){ return {v:0, s:'1.ª ordem do mês grátis (seguintes: 5€)'}; },
      us: function(a){ return {v:0, s:'1.ª ordem do mês grátis (seguintes: 5$ + selo). Câmbio à taxa interna do banco, não incluído', extra:'+ câmbio'}; },
      plan: function(m){ return {v:0, s:'Uma compra por mês cabe na ordem grátis mensal'}; },
      custody: function(p){ return {v:44.28, s:'Comissão de serviço de bolsa: 3€ + IVA por mês'}; }
    },
    'best': {
      etf: function(a){ var c=Math.max(10,a*0.0008)*1.04; return {v:c, s:'Best Trading Pro: 0,08% (mín. 10€) + 4% de Imposto do Selo'}; },
      us: function(a){ var sh=Math.ceil(a/USD_EUR/US_PRICE_USD); var c=Math.max(14,0.05*sh)*USD_EUR*1.04+a*0.005; return {v:c, s:'Best Trading Pro: 0,05$/ação (mín. 14$) + selo + câmbio de 0,5%'}; },
      plan: function(m){ var c=Math.max(10,m*0.0008)*1.04*12; return {v:c, s:'12 ordens por ano no Best Trading Pro'}; },
      custody: function(p){ return {v:0, s:'Não se aplica no Best Trading Pro'}; }
    },
    'big': {
      etf: function(a){ var c=(a<=12000?11.95:a*0.001)*1.04; return {v:c, s:'Euronext Amesterdão: 11,95€ + 4% de Imposto do Selo'}; },
      us: function(a){ var usd=a/USD_EUR; var c=(usd<=12500?14.95*USD_EUR:usd*0.0012*USD_EUR)*1.04+a*0.005; return {v:c, s:'14,95$ + selo + câmbio indicativo de 0,5%'}; },
      plan: function(m){ return {v:11.95*1.04*12, s:'12 ordens por ano'}; },
      custody: function(p){ return {v:29.52, s:'6€ + IVA por trimestre no MyBolsa, site e app'}; }
    },
    'invest': {
      etf: function(a){ var c=Math.max(9.5,a*0.001)*1.04; return {v:c, s:'Euronext Amesterdão: 0,10% (mín. 9,50€) + 4% de Imposto do Selo'}; },
      us: function(a){ var sh=Math.ceil(a/USD_EUR/US_PRICE_USD); var c=Math.max(12.5,0.02*sh)*USD_EUR*1.04+a*0.002; return {v:c, s:'0,02$/ação (mín. 12,50$) + selo + câmbio de 0,20%'}; },
      plan: function(m){ var c=Math.max(9.5,m*0.001)*1.04*12; return {v:c, s:'12 ordens por ano (sem planos automáticos)'}; },
      custody: function(p){ return {v:0, s:'Custódia isenta'}; }
    },
    'carregosa': {
      etf: function(a){ var c=(a<20000?7:Math.max(10,a*0.0008))*1.04; return {v:c, s:'GoBulling Investor, campanha até 30/06/2027: 7€ + 4% de selo'}; },
      us: function(a){ var usd=a/USD_EUR; var c=(usd<20000?7:Math.max(12.5,usd/US_PRICE_USD*0.05)*USD_EUR)*1.04+a*0.005; return {v:c, s:'Campanha até 30/06/2027: 7€ por ordem + selo + câmbio de 0,5%'}; },
      plan: function(m){ return {v:7*1.04*12, s:'12 ordens por ano (preço de campanha)'}; },
      custody: function(p){ return {v:0, s:'Sem custódia na GoBulling Investor e Pro'}; }
    },
    'degiro': {
      etf: function(a){ return {v:1, s:'ETF Core Selection (Tradegate): 0€ de comissão + 1€ de manuseamento'}; },
      us: function(a){ return {v:2+a*0.0025, s:'1€ + 1€ de manuseamento + câmbio de 0,25%'}; },
      plan: function(m){ return {v:12, s:'12 ordens de 1€ na ETF Core Selection'}; },
      custody: function(p){ return {v:0, s:'0€ nos ETFs da seleção popular e na Euronext Lisboa. Restantes bolsas: 2,50€ por ano e por bolsa'}; }
    },
    'etoro': {
      etf: function(a){ return {v:0, s:'ETFs sem comissão, com conta em euros'}; },
      us: function(a){ return {v:1*USD_EUR+a*0.0075, s:'1$ de comissão + conversão EUR/USD de 0,75%'}; },
      plan: function(m){ return {v:0, s:'Investimento recorrente sem comissão em ETFs'}; },
      custody: function(p){ return {v:0}; }
    },
    'freedom24': {
      etf: function(a){ var u=Math.ceil(a/ETF_PRICE); return {v:2+0.02*u, s:'Plano Smart: 2€ por ordem + 0,02€ por unidade'}; },
      us: function(a){ var sh=Math.ceil(a/USD_EUR/US_PRICE_USD); return {v:(2+0.02*sh)*USD_EUR, s:'Plano Smart: 2$ + 0,02$ por ação. Sem comissão de câmbio publicada', extra:'+ câmbio'}; },
      plan: function(m){ return {v:0, s:'0% dentro do plano de investimento recorrente em ETFs selecionados'}; },
      custody: function(p){ return {v:0}; }
    },
    'ibkr': {
      etf: function(a,plan){
          if(plan==='tiered'){ return {v:ibXetra(a), s:'Tiered na Xetra: 0,05% (mín. 1,25€, máx. 29€) + compensação e taxa regulatória'}; }
          return {v:Math.max(3,a*0.0005), s:'Fixed na Xetra: 0,05% (mín. 3€), taxas incluídas'}; },
      us: function(a,plan){ var sh=Math.ceil(a/USD_EUR/US_PRICE_USD);
          if(plan==='tiered'){ var com=Math.max(0.35,0.0035*sh); return {v:(com+0.003*sh+0.0002*sh+0.000003*sh+0.000735*com)*USD_EUR+a*0.0003, s:'Tiered: 0,0035$/ação (mín. 0,35$) + bolsa, compensação e taxas regulatórias (ordem a mercado) + câmbio de 0,03%'}; }
          return {v:Math.max(1,0.005*sh)*USD_EUR+a*0.0003, s:'Fixed: 0,005$/ação (mín. 1$) + câmbio de 0,03%'}; },
      plan: function(m,plan){
          if(plan==='tiered'){ return {v:12*ibXetra(m), s:'12 ordens na Xetra, com compensação e taxa regulatória'}; }
          return {v:12*3, s:'12 ordens a 3€'}; },
      custody: function(p){ return {v:0}; }
    },
    'lightyear': {
      etf: function(a){ return {v:0, s:'ETFs sem comissão de execução'}; },
      us: function(a){ var usd=a/USD_EUR; return {v:Math.min(1,usd*0.001)*USD_EUR+a*0.0035, s:'0,1% (máx. 1$) + câmbio de 0,35%'}; },
      plan: function(m){ return {v:0, s:'Plans sem comissão em ETFs'}; },
      custody: function(p){ return {v:0}; }
    },
    'n26': {
      etf: function(a){ return {v:0.9, s:'0,90€ por ordem no plano Standard (Go: 3 ordens grátis por mês, Metal: 10)'}; },
      us: function(a){ return {v:0.9, s:'0,90€ por ordem. Ações dos EUA negociadas em euros'}; },
      plan: function(m){ return {v:0, s:'Planos de investimento sem comissão'}; },
      custody: function(p){ return {v:0}; }
    },
    'openbank': {
      etf: function(a){ return {v:1, s:'1€ por compra ou venda, em qualquer mercado'}; },
      us: function(a){ return {v:1+a*0.01, s:'1€ + câmbio de 1%'}; },
      plan: function(m){ return {v:12, s:'12 ordens de 1€'}; },
      custody: function(p){ return {v:0, s:'0€ a partir de 1 de outubro de 2026'}; }
    },
    'revolut': {
      etf: function(a){ return {v:1, s:'1€ por ordem no plano Standard (0€ dentro do plano de investimento)'}; },
      us: function(a){ var fx=Math.max(0,a-1000)*0.01; return {v:1+fx, s:'1€ + câmbio grátis até 1.000€/mês (1% acima), em dias úteis'}; },
      plan: function(m){ return {v:0, s:'Planos de investimento em ETFs selecionados sem comissão'}; },
      custody: function(p){ return {v:0}; }
    },
    'traderepublic': {
      etf: function(a){ return {v:1, s:'1€ de taxa de liquidação por ordem'}; },
      us: function(a){ return {v:1, s:'1€ por ordem. Ações dos EUA negociadas em euros'}; },
      plan: function(m){ return {v:0, s:'Planos de poupança sem custo de compra'}; },
      custody: function(p){ return {v:0}; }
    },
    'trading212': {
      etf: function(a){ return {v:0, s:'Sem comissões. Podem aplicar-se outras comissões'}; },
      us: function(a){ return {v:a*0.0015, s:'Sem comissões + câmbio de 0,15%'}; },
      plan: function(m){ return {v:0, s:'AutoInvest sem comissões'}; },
      custody: function(p){ return {v:0}; }
    },
    'xtb': {
      etf: function(a){ return {v:a<=100000?0:Math.max(10,(a-100000)*0.002), s:'0% até 100.000€ de volume mensal'}; },
      us: function(a){ return {v:a*0.005, s:'0% de comissão + câmbio de 0,5%'}; },
      plan: function(m){ return {v:0, s:'Planos de investimento sem comissão'}; },
      custody: function(p){ return {v:Math.max(0,p-250000)*0.0002, s:'0€ até 250.000€ (0,02%/ano acima)'}; }
    }
  };

  /* Carrega JSON com nova tentativa. Uma falha de rede ou um soluço do GitHub Pages
     deixava o comparador em branco, porque só havia uma tentativa. A chave de cache
     passa a mudar de hora a hora e não de 100 em 100 segundos, para a CDN poder
     servir a maioria dos pedidos em vez de ir sempre à origem. */
  var LFV = Math.floor(Date.now()/3600000);
  function lfGet(path){
    var url = DADOS + path;
    function once(u, opt){
      return fetch(u, opt).then(function(r){
        if(!r.ok) throw new Error('HTTP ' + r.status + ' em ' + u);
        return r.json();
      });
    }
    return once(url + '?v=' + LFV, {cache:'no-cache'})
      .catch(function(){
        return new Promise(function(res){ setTimeout(res, 500); })
          .then(function(){ return once(url + '?v=' + LFV, {cache:'no-cache'}); });
      })
      .catch(function(){ return once(url, {}); });
  }

  /* Garante que o CSS do comparador está aplicado. O <link> do <head> vem do GitHub Pages e, quando esse pedido falha
     ou expira, a página ficava sem estilos (fotos dos autores enormes, seletor sem formatação). Se o CSS não estiver
     aplicado, volta a carregá-lo do jsDelivr e, se também falhar, outra vez do GitHub Pages. */
  function ensureCss(root){
    var p = document.createElement('span'); p.className = 'cc-av'; p.style.position = 'absolute'; p.style.visibility = 'hidden';
    root.appendChild(p);
    var ok = getComputedStyle(p).width === '40px';
    root.removeChild(p);
    if(ok) return;
    var nome = 'comparador-corretoras' + (/-staging\.js/.test(scriptEl ? scriptEl.src : '') ? '-staging' : '') + '.css';
    var fontes = FIXO ? [BASE + nome]
                      : ['https://cdn.jsdelivr.net/gh/franklinsilvapt-arch/corretoras-comparator@main/' + nome,
                         BASE + nome + '?r=' + Date.now()];
    (function tentar(i){
      if(i >= fontes.length) return;
      var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = fontes[i];
      l.onerror = function(){ tentar(i + 1); };
      document.head.appendChild(l);
    })(0);
  }

  function boot(){
    var root0 = document.getElementById('lf-cc'); if(!root0) return;
    ensureCss(root0);
    lfGet('data/corretoras.json')
      .then(function(d){
        VERIFIED = d.verificado; USD_EUR = d.pressupostos.USD_EUR; ETF_PRICE = d.pressupostos.ETF_PRICE; US_PRICE_USD = d.pressupostos.US_PRICE_USD;
        PAIRS = d.pares;
        B = d.corretoras.filter(function(b){ return CALC[b.id]; }).map(function(b){ b.calc = CALC[b.id]; return b; });
        /* As pré-selecionadas (mais pesquisadas) aparecem primeiro no seletor, as restantes mantêm a ordem alfabética */
        B = TOP.map(function(id){ for(var i=0;i<B.length;i++){ if(B[i].id===id) return B[i]; } return null; }).filter(Boolean).concat(B.filter(function(b){ return TOP.indexOf(b.id)<0; }));
        start();
      })
      .catch(function(e){ root0.innerHTML = '<p style="text-align:center;color:#697386">Não foi possível carregar o comparador. Tenta recarregar a página.</p>'; console.error(e); });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', boot); else boot();

  function start(){
  /* ---------- Linhas ---------- */
    var SECTIONS = [
      { id:'custos', title:'Quanto pagas', sub:'Calculado com os valores acima', open:true, rows:[
        {k:'etf', calc:true, label:'Comprar um ETF europeu', note:function(){ return 'Ordem de '+fmtInt(S.amount)+'€, pelo percurso mais barato'; }},
        {k:'us', calc:true, label:'Comprar ações dos EUA', note:function(){ return 'Ordem de '+fmtInt(S.amount)+'€, com câmbio incluído'; }},
        {k:'plan', calc:true, label:'Plano mensal em ETFs', note:function(){ return fmtInt(S.monthly)+'€ por mês, custo num ano'; }},
        {k:'custody', calc:true, label:'Manter a carteira', note:function(){ return 'Carteira de '+fmtInt(S.portfolio)+'€, custo num ano'; }}
      ]},
      { id:'comissoes', title:'Comissões em detalhe', open:true, rows:[
        {k:'etfFee', label:'ETFs europeus'},
        {k:'pt', label:'Ações portuguesas', note:'Euronext Lisboa'},
        {k:'usFee', label:'Ações dos EUA'},
        {k:'fx', label:'Câmbio'},
        {k:'venue', label:'Onde são executadas as ordens', note:'Influencia o spread que pagas'},
        {k:'custodyTxt', label:'Custódia'},
        {k:'inact', label:'Inatividade'},
        {k:'transfer', label:'Transferir títulos para outra corretora'}
      ]},
      { id:'juros', title:'Juros sobre o dinheiro não investido', open:true, rows:[
        {k:'interest', label:'Taxa em euros'}
      ]},
      { id:'seguranca', title:'Segurança e regulação', open:true, rows:[
        {k:'entity', label:'Entidade que serve clientes em Portugal'},
        {k:'regulator', label:'Regulador'},
        {k:'presence', label:'Presença em Portugal'},
        {k:'protInv', label:'Proteção dos investimentos'},
        {k:'protCash', label:'Proteção do dinheiro'}
      ]},
      { id:'impostos', title:'Impostos', open:true, rows:[
        {k:'tax', label:'Retém IRS em Portugal'},
        {k:'annex', label:'Onde declaras no IRS'}
      ]},
      { id:'produtos', title:'Produtos e conta', open:true, rows:[
        {k:'ptStocks', label:'Ações da Euronext Lisboa'},
        {k:'fractions', label:'Frações de ações e ETFs'},
        {k:'plans', label:'Planos de investimento automático'},
        {k:'bonds', label:'Obrigações'},
        {k:'options', label:'Opções'},
        {k:'iban', label:'IBAN português'}
      ]}
    ];
    var NCRIT = SECTIONS.reduce(function(n,s){ return n+s.rows.length; },0);
  
    /* ---------- Estado ---------- */
    var S = { sel:TOP.slice(0), amount:1000, monthly:100, portfolio:10000, ibkr:'fixed', diff:false, open:{} };
    SECTIONS.forEach(function(s){ S.open[s.id]=s.open; });
  
    function isMobile(){ return window.matchMedia('(max-width:767px)').matches; }
    function maxSel(){ return isMobile()?2:3; }
    function byId(id){ for(var i=0;i<B.length;i++){ if(B[i].id===id) return B[i]; } return null; }
  
    /* ---------- Formatação pt-PT ---------- */
    function fmtInt(n){ return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.'); }
    function fmtEur(n){ var p=(Math.round(n*100)/100).toFixed(2).split('.'); return p[0].replace(/\B(?=(\d{3})+(?!\d))/g,'.')+','+p[1]+'€'; }
    function parseNum(v){ var n=parseFloat(String(v).replace(/\s/g,'').replace(/\./g,'').replace(',','.')); return isFinite(n)&&n>0?n:0; }
    function esc(s){ return String(s).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  
    /* ---------- Render ---------- */
    var root = document.getElementById('lf-cc');
    function ico(p){ return '<svg class="cc-sec-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'; }
    var CHEV = '<svg class="cc-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
    var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M7 7h10v10"/></svg>';
    /* Ícones no estilo Lucide: calculadora, percentagem, mealheiro, escudo, recibo, camadas */
    var ICONS = {
      custos: ico('<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01M8 10h.01M12 10h.01M16 10h.01"/>'),
      comissoes: ico('<path d="M19 5L5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>'),
      juros: ico('<path d="M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2V5z"/><path d="M2 9v1c0 1.1.9 2 2 2h1"/><path d="M16 11h.01"/>'),
      seguranca: ico('<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.240-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>'),
      impostos: ico('<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/>'),
      produtos: ico('<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>')
    };
    var ART = { activobank:'o', best:'o', big:'o', carregosa:'o', invest:'o', openbank:'o' };
    /* Alguns links de afiliado passam por domínios que os bloqueadores de anúncios (lista EasyList) bloqueiam,
       como o ojrq.net da Impact. Se o domínio estiver bloqueado neste browser, o botão aponta para o site da corretora. */
    var BLOCKED=false, probed=false;
    function ctaHref(b){ var h=urlOk(b.cta.href), f=urlOk(b.cta.fallback); return esc((BLOCKED && f) ? f : (h || f || LF)); }
    function probeBlock(){
      if(probed || typeof fetch!=='function') return; probed=true;
      fetch('https://www.ojrq.net/', {mode:'no-cors', credentials:'omit', cache:'no-store'})
        .then(function(){}, function(){ BLOCKED=true; renderTable(); });
    }
    function ctaLabel(b){ return b.cta.label==='Abrir conta' ? 'Ir para '+(ART[b.id]||'a')+' '+b.name : b.cta.label; }
  
    function logo(b,size){
      var st=(size?'width:'+size+'px;height:'+size+'px;':'');
      var src=LOGOS[b.id]||imgOk(b.logo);
      if(src) return '<span class="cc-logo has-img" style="'+st+'" aria-hidden="true"><img src="'+src+'" alt=""></span>';
      return '<span class="cc-logo" style="background:'+corOk(b.color)+';'+st+'" aria-hidden="true">'+esc(b.short)+'</span>'; }
  
    function shell(){
      root.innerHTML =
        '<div class="cc-meta">'+
          '<a class="cc-author" href="'+LF+'/autores/pedro-braz"><span class="cc-av"><img src="https://cdn.prod.website-files.com/67922c46c9da6bf5d9bfdf20/683ee0f9b80a20ec1767fab5_Pedro-Braz.avif" alt="" onerror="this.parentNode.textContent=\'PB\'"></span><span><span class="cc-al">Autor</span><span class="cc-an">Pedro Braz</span></span></a>'+
          '<a class="cc-author" href="'+LF+'/autores/franklin-silva"><span class="cc-av"><img src="https://cdn.prod.website-files.com/67922c46c9da6bf5d9bfdf20/683ee0ae5bc67fe0ef48466e_franklin-silva.avif" alt="" onerror="this.parentNode.textContent=\'FS\'"></span><span><span class="cc-al">Revisor</span><span class="cc-an">Franklin C. da Silva</span></span></a>'+
          '<span class="cc-author"><span class="cc-av">'+'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>'+'</span><span><span class="cc-al">Última verificação</span><span class="cc-an">'+esc(VERIFIED)+'</span></span></span>'+
        '</div>'+
        '<div class="cc-panel">'+
          '<p class="cc-step">Escolhe até <span id="cc-max">3</span> para comparar</p>'+
          '<p class="cc-hint">As mais pesquisadas em Portugal aparecem primeiro, as restantes por ordem alfabética. Se já tiveres o máximo escolhido, a mais antiga sai.</p>'+
          '<div class="cc-picker" id="cc-picker"></div>'+
          '<div class="cc-divider"></div>'+
          '<div class="cc-scen-wrap" id="cc-scen-wrap">'+
          '<button type="button" class="cc-scen-toggle" id="cc-scen-toggle" aria-expanded="false"><span id="cc-scen-sum"></span><span id="cc-scen-act">Alterar</span></button>'+
          '<div class="cc-scen-body">'+
          '<p class="cc-step">Ajusta o teu cenário</p>'+
          '<p class="cc-hint">Os custos da primeira secção são recalculados com estes valores.</p>'+
          '<div class="cc-scen">'+
            field('cc-amount','Valor de cada compra',S.amount,'Assume que é a única ordem do mês')+
            field('cc-monthly','Investimento mensal',S.monthly,'Para o plano automático em ETFs')+
            field('cc-portfolio','Valor da tua carteira',S.portfolio,'Para a custódia anual')+
          '</div>'+
          '</div></div>'+
        '</div>'+
        '<div class="cc-bar"><span class="cc-count" id="cc-count"></span>'+
          '<button type="button" class="cc-switch" id="cc-diff" aria-pressed="false"><i></i>Mostrar só diferenças</button></div>'+
        '<div class="cc-table" id="cc-table"></div>'+
        '<div class="cc-pairs" id="cc-pairs"></div>'+
        notesHtml()+
        '<div class="cc-mini" id="cc-mini"></div>';
    }
  
    function field(id,label,val,note){
      return '<div><label class="cc-label" for="'+id+'">'+label+'</label><div class="cc-iw"><input class="cc-input" id="'+id+'" inputmode="decimal" value="'+fmtInt(val)+'"><span class="cc-unit">€</span></div><div class="cc-inote">'+note+'</div></div>';
    }
  
    function renderPicker(){
      var max=maxSel(); document.getElementById('cc-max').textContent=max;
      var full=S.sel.length>=max;
      document.getElementById('cc-picker').innerHTML = B.map(function(b){
        var on=S.sel.indexOf(b.id)>-1;
        return '<button type="button" class="cc-pick'+(on?' is-on':'')+'" data-id="'+b.id+'" aria-pressed="'+on+'"'+'>'+logo(b)+'<span>'+esc(b.name)+'</span><span class="cc-pick-t">'+esc(b.type)+'</span></button>';
      }).join('');
    }
  
    function calcFor(b,k){
      var plan=b.hasPlan?S.ibkr:null;
      if(k==='etf') return b.calc.etf(S.amount,plan);
      if(k==='us') return b.calc.us(S.amount,plan);
      if(k==='plan') return b.calc.plan(S.monthly,plan);
      return b.calc.custody(S.portfolio,plan);
    }
  
    function cellHtml(b,row,best){
      var d, html;
      if(row.calc){
        d=calcFor(b,row.k);
        html='<span class="cc-v is-big">'+fmtEur(d.v)+(d.extra?' <span style="font-size:13px;font-weight:500;color:#697386">'+(typeof d.extra==='string'?d.extra:'+ taxas')+'</span>':'')+'</span>';
        if(d.s) html+='<span class="cc-s">'+esc(d.s)+'</span>';
        if(best!==null && !d.extra && Math.abs(d.v-best)<0.005) html+='<span class="cc-tag is-best">Mais barato</span>';
        if(d.c) html+='<span class="cc-tag is-conf">'+CONF+'</span>';
      } else {
        d=b.t[row.k]||{v:CONF,c:true};
        var isConf=d.v===CONF;
        html=isConf?'':'<span class="cc-v">'+esc(d.v)+'</span>';
        if(d.s) html+='<span class="cc-s">'+esc(d.s)+'</span>';
        if(d.c) html+='<span class="cc-tag is-conf">'+CONF+'</span>';
      }
      return '<div class="cc-cell">'+html+'</div>';
    }
  
    function sameValues(sel,row){
      if(sel.length<2) return false;
      var vals=sel.map(function(b){ if(row.calc){ return fmtEur(calcFor(b,row.k).v); } var d=b.t[row.k]||{}; return (d.v||'')+'|'+(d.s||''); });
      return vals.every(function(v){ return v===vals[0]; });
    }
  
    function renderTable(){
      var sel=S.sel.map(byId).filter(Boolean);
      var t=document.getElementById('cc-table');
      document.getElementById('cc-count').textContent = sel.length? (sel.length===1?'1 corretora selecionada':sel.length+' corretoras selecionadas') : '';
      if(!sel.length){ t.innerHTML='<div class="cc-empty">Escolhe pelo menos uma corretora na lista acima para veres a comparação.</div>'; document.getElementById('cc-pairs').innerHTML=''; return; }
      root.style.setProperty('--cc-cols','minmax(180px,1.1fr) repeat('+sel.length+',minmax(0,1fr))');
      root.style.setProperty('--cc-n',sel.length);
      root.classList.toggle('show-all',!S.diff);
  
      var head='<div class="cc-row cc-head"><div class="cc-hcell"></div>'+sel.map(function(b){
        var h='<div class="cc-hcell"><div class="cc-hname">'+logo(b,32)+'<span><b>'+esc(b.name)+'</b><small>'+esc(b.type)+'</small></span></div>';
        h+='<div class="cc-hextra">'+(b.hasPlan?'<div class="cc-pills" role="group" aria-label="Plano de comissões"><button type="button" class="cc-pill'+(S.ibkr==='fixed'?' is-on':'')+'" data-plan="fixed">Fixed</button><button type="button" class="cc-pill'+(S.ibkr==='tiered'?' is-on':'')+'" data-plan="tiered">Tiered</button></div>':'')+'</div>';
        h+='<a class="cc-btn" href="'+ctaHref(b)+'" target="_blank" rel="noopener sponsored"><span>'+esc(ctaLabel(b))+'</span>'+ARROW+'</a><span class="cc-risk">'+esc(b.risk)+'</span>';
        if(urlOk(b.review)) h+='<a class="cc-review" href="'+esc(urlOk(b.review))+'" target="_blank" rel="noopener">Ler análise completa</a>';
        return h+'</div>';
      }).join('')+'</div>';
  
      var body=SECTIONS.map(function(sec){
        var rows=sec.rows.map(function(row){
          var best=null;
          if(row.calc && sel.length>1){
            var vals=sel.map(function(b){ var d=calcFor(b,row.k); return d.extra?null:d.v; }).filter(function(v){ return v!==null; });
            var mn=Math.min.apply(null,vals), mx=Math.max.apply(null,vals);
            if(vals.length && mx-mn>0.004) best=mn;
          }
          var note=typeof row.note==='function'?row.note():row.note;
          var same=sameValues(sel,row);
          return '<div class="cc-row'+(same?' is-same':'')+'"><div class="cc-lab">'+esc(row.label)+(note?'<small>'+esc(note)+'</small>':'')+'</div>'+sel.map(function(b){ return cellHtml(b,row,best); }).join('')+'</div>';
        }).join('');
        var closed=!S.open[sec.id];
        return '<div class="cc-sec'+(closed?' is-closed':'')+'"><button type="button" class="cc-sec-h" data-sec="'+sec.id+'" aria-expanded="'+(!closed)+'"><span class="cc-sec-t">'+(ICONS[sec.id]||'')+'<span>'+esc(sec.title)+(sec.sub?'<small>'+esc(sec.sub)+'</small>':'')+'</span></span>'+CHEV+'</button><div class="cc-sec-b">'+rows+'</div></div>';
      }).join('');
  
      var srcRow='<div class="cc-row" style="border-top:1px solid #e9ecf1"><div class="cc-lab">Fontes<small>Preçários e páginas oficiais</small></div>'+sel.map(function(b){ return '<div class="cc-cell"><a class="cc-src" style="margin-left:0" href="'+esc(urlOk(b.src)||LF)+'" target="_blank" rel="noopener">Preçário de '+esc(b.name)+'</a></div>'; }).join('')+'</div>';
  
      t.innerHTML=head+body+srcRow;
      if(sel.some(function(b){ return b.cta.fallback; })) probeBlock();
      updateSum();
      renderMini(sel);
      alignHead();
      onScroll();
      renderPairs(sel);
    }
  
    function updateSum(){
      var el=document.getElementById('cc-scen-sum'); if(!el) return;
      el.innerHTML='Compra de <b>'+fmtInt(S.amount)+'€</b> · <b>'+fmtInt(S.monthly)+'€</b>/mês<span class="cc-sum-2">Carteira de <b>'+fmtInt(S.portfolio)+'€</b></span>';
    }
  
    function renderMini(sel){
      var m=document.getElementById('cc-mini'); if(!m) return;
      /* Em desktop a barra segue as colunas da tabela (coluna de etiquetas vazia à esquerda) */
      var desk=!isMobile();
      /* Com 2 ou 3 corretoras em comparação, cada coluna leva também o botão e o aviso de risco */
      var cta=sel.length>1;
      m.classList.toggle('has-cta',cta);
      m.innerHTML='<div class="cc-mini-in" style="grid-template-columns:'+(desk?'var(--cc-cols)':'repeat('+sel.length+',minmax(0,1fr))')+'">'+(desk?'<div class="cc-mini-lab"></div>':'')+sel.map(function(b){
        var c='<div class="cc-mini-c"><div class="cc-mini-n">'+logo(b,24)+'<b>'+esc(b.name)+'</b></div>';
        if(cta) c+='<a class="cc-btn" href="'+ctaHref(b)+'" target="_blank" rel="noopener sponsored"><span>'+esc(ctaLabel(b))+'</span>'+ARROW+'</a><span class="cc-risk">'+esc(b.risk)+'</span>';
        return c+'</div>'; }).join('')+'</div>';
    }
  
    function navBottom(){
      var n=document.querySelector('.nav_fixed'); if(!n) return 0;
      var r=n.getBoundingClientRect(); return r.bottom>0?Math.round(r.bottom):0;
    }
  
    var ticking=false;
    function onScroll(){
      if(ticking) return; ticking=true;
      requestAnimationFrame(function(){
        ticking=false;
        var top=navBottom();
        root.style.setProperty('--cc-top',top+'px');
        var t=document.getElementById('cc-table'), h=root.querySelector('.cc-head'), m=document.getElementById('cc-mini');
        if(!t||!h||!m) return;
        var tr=t.getBoundingClientRect(), hr=h.getBoundingClientRect();
        var show=hr.bottom<top && tr.bottom>top+(m.classList.contains('has-cta')?160:80);
        if(isMobile()){ m.style.left=''; m.style.width=''; m.style.right=''; }
        else { m.style.left=Math.round(tr.left)+'px'; m.style.width=Math.round(tr.width)+'px'; m.style.right='auto'; }
        m.classList.toggle('is-on',show);
      });
    }
    window.addEventListener('scroll',onScroll,{passive:true});
    window.addEventListener('resize',onScroll);
  
    function alignHead(){
      var els=root.querySelectorAll('.cc-head .cc-hname, .cc-head .cc-hextra, .cc-head .cc-btn, .cc-head .cc-risk'), groups={};
      Array.prototype.forEach.call(els,function(el){ el.style.minHeight=''; var k=el.className; (groups[k]=groups[k]||[]).push(el); });
      Object.keys(groups).forEach(function(k){ var mx=0; groups[k].forEach(function(el){ mx=Math.max(mx,el.offsetHeight); }); groups[k].forEach(function(el){ el.style.minHeight=mx+'px'; }); });
    }
    window.addEventListener('resize',function(){ alignHead(); });
  
    function renderPairs(sel){
      var out=[];
      for(var i=0;i<sel.length;i++){ for(var j=i+1;j<sel.length;j++){
        var key=[sel[i].id,sel[j].id].sort().join('|');
        if(PAIRS[key] && /^[a-z0-9-]+$/.test(PAIRS[key])) out.push('<a class="cc-pair" href="'+LF+'/artigos/'+PAIRS[key]+'" target="_blank" rel="noopener"><span>Comparação completa: <b>'+esc(sel[i].name)+' vs '+esc(sel[j].name)+'</b></span><span>Ler artigo</span></a>');
      }}
      document.getElementById('cc-pairs').innerHTML=out.join('');
    }
  
    function notesHtml(){
      return '<div class="cc-notes">'+
        '<p><b>Como calculamos os custos:</b> cada cenário usa o percurso mais barato que a corretora oferece para esse produto, com a comissão, as taxas fixas e o custo de câmbio. Comissões em dólares convertidas a 1$ = 0,85€. Para comissões por unidade assumimos um ETF a 100€ e uma ação americana a 200$. Os bancos portugueses incluem 4% de Imposto do Selo sobre a comissão. Spreads de mercado e custos dos próprios ETFs (TER) não estão incluídos.</p>'+
        '<p><b>Interactive Brokers:</b> usa o seletor Fixed/Tiered no topo da coluna. No Tiered somamos as taxas de compensação e regulatórias da tabela da Interactive Brokers. Na Xetra a taxa de bolsa é isenta nas ordens de retalho encaminhadas pelo SmartRouting. Nas ações dos EUA assumimos uma ordem a mercado, que paga a taxa de bolsa. O glossário tem exemplos de quando cada plano compensa.</p>'+
        '<p><b>Trading 212:</b> link patrocinado. Para obter ações fracionadas gratuitas no valor de até 100€, podes abrir conta na Trading 212 através deste link ou com o código "LF". Aplicam-se termos e condições. Ao investir, o teu capital está em risco e poderás receber menos do que o montante investido. Rendibilidades passadas não garantem resultados futuros. Se ativares os juros, a Trading 212 manterá o teu dinheiro em fundos do mercado monetário elegíveis e em bancos; caso contrário, o teu dinheiro será mantido apenas em bancos. Os juros aplicam-se ao dinheiro numa conta de investimento. As taxas apresentadas podem já não estar em vigor: consulta a página de <a href="https://www.trading212.com/terms/invest" target="_blank" rel="noopener">Termos e Taxas</a>.</p>'+
      '</div>';
    }
  
    /* ---------- Eventos ---------- */
    function bind(){
      root.addEventListener('click',function(e){
        var p=e.target.closest('.cc-pick');
        if(p){ var id=p.getAttribute('data-id'), i=S.sel.indexOf(id);
          if(i>-1) S.sel.splice(i,1); else { if(S.sel.length>=maxSel()) S.sel.shift(); S.sel.push(id); }
          renderPicker(); renderTable(); return; }
        var h=e.target.closest('.cc-sec-h');
        if(h){ var sid=h.getAttribute('data-sec'); S.open[sid]=!S.open[sid]; renderTable(); return; }
        var pl=e.target.closest('.cc-pill');
        if(pl){ S.ibkr=pl.getAttribute('data-plan'); renderTable(); return; }
        if(e.target.closest('#cc-scen-toggle')){ var w=document.getElementById('cc-scen-wrap'), open=!w.classList.contains('is-open'); w.classList.toggle('is-open',open); document.getElementById('cc-scen-toggle').setAttribute('aria-expanded',open); document.getElementById('cc-scen-act').textContent=open?'Fechar':'Alterar'; return; }
        if(e.target.closest('#cc-diff')){ S.diff=!S.diff; document.getElementById('cc-diff').setAttribute('aria-pressed',S.diff); renderTable(); }
      });
      [['cc-amount','amount'],['cc-monthly','monthly'],['cc-portfolio','portfolio']].forEach(function(f){
        var el=document.getElementById(f[0]);
        el.addEventListener('input',function(){ var n=parseNum(el.value); if(n>0){ S[f[1]]=n; renderTable(); } });
        el.addEventListener('blur',function(){ el.value=fmtInt(S[f[1]]); });
      });
      var mq=window.matchMedia('(max-width:767px)');
      var onMq=function(){ while(S.sel.length>maxSel()) S.sel.pop(); renderPicker(); renderTable(); };
      if(mq.addEventListener) mq.addEventListener('change',onMq); else if(mq.addListener) mq.addListener(onMq);
    }
  
    shell();
    if(isMobile()) S.sel=S.sel.slice(0,2);
    renderPicker(); renderTable(); bind();
  
  }
})();
