const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');toggle?.setAttribute('aria-expanded','false')}));

document.querySelector('.play-browser')?.addEventListener('click',e=>{e.currentTarget.textContent='Coming soon'});
document.addEventListener('click',e=>{const d=document.querySelector('.dl');if(d&&!d.contains(e.target))d.open=false});

(function(){
const n=document.querySelector('.nav'),t=document.querySelector('.menu-toggle'),head=document.querySelector('.site-header');
function close(){n.classList.remove('open');t.setAttribute('aria-expanded','false');t.setAttribute('aria-label','Open navigation')}
document.addEventListener('click',e=>{if(!head.contains(e.target))close()});
addEventListener('keydown',e=>{if(e.key==='Escape')close()});
const links=[...n.querySelectorAll('a:not(.nav-download)')];
function mark(){
 const y=head.getBoundingClientRect().bottom+80;let cur=links[0];
 if(document.body.classList.contains('mv')||document.getElementById('moves')&&!document.getElementById('preview'))cur=links.find(a=>/moves/.test(a.getAttribute('href')));
 else{let best=-Infinity;for(const a of links){const h=a.getAttribute('href').split('#')[1],id=/moves/.test(a.getAttribute('href'))?'fighters':h,el=id&&document.getElementById(id);if(!el)continue;const top=el.getBoundingClientRect().top;if(top<=y&&top>best){best=top;cur=a}}}
 links.forEach(a=>a.classList.toggle('active',a===cur))}
addEventListener('scroll',mark,{passive:true});addEventListener('hashchange',()=>setTimeout(mark));mark();
})();
