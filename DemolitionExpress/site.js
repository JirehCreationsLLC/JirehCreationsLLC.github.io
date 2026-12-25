document.documentElement.classList.add('js');
const intro=document.querySelector('#intro');
if(!sessionStorage.getItem('demolitionProposalSeen')&&typeof intro.showModal==='function'){intro.showModal();}
function closeIntro(){sessionStorage.setItem('demolitionProposalSeen','1');intro.close();}
document.querySelector('#intro-close').addEventListener('click',closeIntro);
intro.addEventListener('cancel',()=>sessionStorage.setItem('demolitionProposalSeen','1'));
const service=document.querySelector('#service');
document.querySelectorAll('[data-service]').forEach(a=>a.addEventListener('click',()=>{service.value=a.dataset.service;document.querySelector('#project-result').hidden=true;}));
document.querySelector('#project-form').addEventListener('submit',event=>{event.preventDefault();const vals=[['Service',service.value],['City',document.querySelector('#city').value.trim()],['Scope',document.querySelector('#scope').value.trim()],['Timing',document.querySelector('#timing').value]];document.querySelector('#project-summary').textContent=vals.map(([k,v])=>k+': '+v).join('\n');document.querySelector('#project-result').hidden=false;});
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('pending');observer.unobserve(e.target);}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(e=>{e.classList.add('pending');observer.observe(e)});}
