/* Aggregate click events only: never send query strings, email or form contents. */
(function(){function send(n,d){try{window.umami?.track(n,d)}catch{}}const page=()=>location.pathname.replace(/^\//,'')||'index.html';const domain=(h,d)=>h===d||h.endsWith('.'+d);
document.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(!a)return;const href=a.getAttribute('href')||'';if(/^mailto:/i.test(href)){send(/membership/i.test(href)?'waitlist-click':'email-click',{page:page()});return}let u;try{u=new URL(href,location.href)}catch{return}if(u.origin===location.origin&&/\/consult(?:\.html)?$/.test(u.pathname)){send('consultation-open',{page:page()});return}const h=u.hostname.toLowerCase(),p=u.searchParams,k=u.pathname;
if(domain(h,'amazon.com')&&/\/dp\/B0HWPC1G34/i.test(k)){send('journal-click',{page:page()});return}
let partner='',affiliate=false;
if(domain(h,'trip.com')){partner='trip.com';affiliate=p.has('Allianceid')&&p.has('SID')}
else if(domain(h,'getyourguide.com')){partner='getyourguide.com';affiliate=p.has('partner_id')}
else if(domain(h,'safetywing.com')){partner='safetywing.com';affiliate=p.has('referenceID')}
else if(domain(h,'amazon.co.jp')||domain(h,'amazon.com')){partner=h.replace(/^www\./,'');affiliate=!!p.get('tag')}
else if(domain(h,'anker.com')){send('product-click',{partner:'anker.com',page:page()});return}
else if(domain(h,'wise.com')){partner='wise.com';affiliate=k.includes('/invite/')}
else if(domain(h,'tp.st')||domain(h,'prf.hn')){partner=h;affiliate=true}
else if(domain(h,'hostelworld.com')||domain(h,'booking.com')||domain(h,'agoda.com')||domain(h,'klook.com'))partner=h.replace(/^www\./,'');
if(partner)send(affiliate?'affiliate-click':'booking-click',{partner,page:page()});
},true)})();