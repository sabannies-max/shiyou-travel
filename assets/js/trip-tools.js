/* Local-only calculators and directory filters. No requests or persistence. */
(function(){
  const $ = id => document.getElementById(id);
  const lang = () => document.documentElement.dataset.lang === 'ja' ? 'ja' : 'en';
  const say = (en,ja) => lang()==='ja'?ja:en;
  const number = (form,n) => Number(form.elements[n].value);
  const amount = n => new Intl.NumberFormat(lang()==='ja'?'ja-JP':'en',{maximumFractionDigits:2}).format(n);
  const valid = n => Number.isFinite(n)&&n>=0;
  function filterRoutes(){
    const region=$('route-region'),duration=$('route-duration');if(!region||!duration)return;
    let shown=0;document.querySelectorAll('[data-route-days]').forEach(c=>{
      const d=Number(c.dataset.routeDays),t=duration.value;
      c.hidden=!(region.value==='all'||region.value===c.dataset.region)||!(t==='all'||t==='short'&&d<=28||t==='medium'&&d>28&&d<90||t==='long'&&d>=90);
      if(!c.hidden)shown++;
    });$('route-empty').hidden=shown>0;
  }
  function filterAirlines(){
    const q=$('airline-search'),model=$('airline-model');if(!q||!model)return;
    const query=q.value.normalize('NFKC').toLowerCase().trim();let shown=0;
    document.querySelectorAll('[data-airline]').forEach(c=>{
      c.hidden=!(model.value==='all'||model.value===c.dataset.model)||!c.dataset.airline.normalize('NFKC').toLowerCase().includes(query);
      if(!c.hidden)shown++;
    });$('airline-empty').hidden=shown>0;
  }
  function output(el,lines){el.replaceChildren();for(const [i,line] of lines.entries()){const p=document.createElement(i===0?'strong':'p');p.textContent=line;el.append(p);}}
  function budget(form){const days=number(form,'days'),daily=number(form,'daily'),legs=number(form,'legs'),extras=number(form,'extras'),reserve=number(form,'reserve');if(!form.checkValidity()||!Number.isInteger(days)||days<1||![daily,legs,extras,reserve].every(valid))return null;const spending=days*daily+legs+extras;return {days,spending,reserve,total:spending+reserve};}
  function renderBudget(form){const b=budget(form);if(!b){output($('budget-result'),[say('Check the amounts.','入力金額を確認してください。')]);return;}output($('budget-result'),[say('Total funds needed: ','必要資金合計：')+amount(b.total),say('Planned spending: ','旅行費用：')+amount(b.spending),say('Emergency reserve: ','予備費：')+amount(b.reserve),say('Average planned spending / day: ','1日あたり平均旅行費用：')+amount(b.spending/b.days)]);}
  function quote(form,p){const field=k=>form.elements[p+k].value;const base=number(form,p+'base'),bag=number(form,p+'bag'),other=number(form,p+'other'),hours=field('time')===''?null:number(form,p+'time');if(![base,bag,other].every(valid)||hours!==null&&!valid(hours))return null;return {name:field('name').trim(),total:base+bag+other,hours,connection:field('connection'),baggage:field('baggage'),rules:field('rules')};}
  function flags(q){const x=[];if(q.connection==='separate')x.push(say('Separate-ticket connection: check baggage collection, entry permission, buffer and missed-flight costs.','別切り乗継：荷物受取・入国可否・乗継余裕・乗り遅れ費用を確認。'));else if(q.connection==='unknown')x.push(say('Connection protection not confirmed.','乗継保護が未確認。'));if(q.baggage!=='yes')x.push(say('Baggage requirements not confirmed or not met.','荷物条件が未確認、または満たしていません。'));if(q.rules!=='yes')x.push(say('Airport, visa/transit and fare rules need checking.','空港・ビザ・乗継・運賃条件の確認が必要。'));return x;}
  function renderFlights(form){const a=quote(form,'a'),b=quote(form,'b');if(!form.checkValidity()||!a||!b||!a.name||!b.name){output($('flight-result'),[say('Check your quotes.','入力内容を確認してください。')]);return;}const diff=Math.abs(a.total-b.total),lower=a.total<b.total?a:b;const title=diff===0?say('Same total cost','総額は同じ'):lower.name+say(' costs less by ',' の総額が安い：')+amount(diff);let lines=[title,a.name+': '+amount(a.total)+(a.hours===null?'':' · '+amount(a.hours)+say(' hours','時間')),b.name+': '+amount(b.total)+(b.hours===null?'':' · '+amount(b.hours)+say(' hours','時間'))];for(const q of [a,b]){const f=flags(q);lines.push(q.name+': '+(f.length?f.join(' '):say('No flags from the answers entered; not a safety or reliability verdict.','入力上の注意点なし。安全性・運航実績の判定ではありません。')));}lines.push(say('Lower cost does not automatically mean the better flight.','安い航空券が必ずしも最適とは限りません。'));output($('flight-result'),lines);}
  const bf=$('backpack-budget'),ff=$('flight-compare');let bd=false,fd=false;
  if(bf){bf.addEventListener('submit',e=>{e.preventDefault();bd=true;renderBudget(bf);});document.querySelectorAll('[data-use-days]').forEach(b=>b.addEventListener('click',()=>{bf.elements.days.value=b.dataset.useDays;bd=false;output($('budget-result'),[say('Enter your estimates.','見積額を入力してください。')]);$('budget').scrollIntoView({block:'start'});bf.elements.daily.focus({preventScroll:true});}));}
  if(ff){ff.addEventListener('submit',e=>{e.preventDefault();fd=true;renderFlights(ff);});ff.addEventListener('reset',()=>{fd=false;output($('flight-result'),[say('Enter two fares to compare.','航空券2件の条件を入力してください。')]);});}
  ['route-region','route-duration','airline-search','airline-model'].forEach(id=>{const el=$(id);if(el)el.addEventListener(id==='airline-search'?'input':'change',id.startsWith('route')?filterRoutes:filterAirlines);});
  new MutationObserver(()=>{if(bd&&bf)renderBudget(bf);if(fd&&ff)renderFlights(ff);}).observe(document.documentElement,{attributes:true,attributeFilter:['data-lang']});
  filterRoutes();filterAirlines();
})();
