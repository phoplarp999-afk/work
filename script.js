const S=[...document.querySelectorAll('section')];

function go(){let h=location.hash.slice(1);
if(!S.some(s=>s.id===h))h='home';
S.forEach(s=>s.classList.toggle('on',s.id===h));
document.querySelectorAll('nav a:not(.logo)').forEach(a=>a.hash==='#'+h?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
scrollTo(0,0)}
addEventListener('hashchange',go);
go();

document.querySelectorAll('.pick button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.pick button').forEach(x=>x.setAttribute('aria-pressed',x===b));
document.getElementById('ans').textContent=b.dataset.t});
