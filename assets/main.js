(()=>{'use strict';
const menu=document.querySelector('.menu-button'),mobile=document.querySelector('.mobile-nav');
menu?.addEventListener('click',()=>{let on=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(on));menu.setAttribute('aria-label',on?'Fermer le menu':'Ouvrir le menu');mobile?.classList.toggle('open',on)});
mobile?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mobile.classList.remove('open');menu?.setAttribute('aria-expanded','false')}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){mobile?.classList.remove('open');menu?.setAttribute('aria-expanded','false');closeLightbox()}});
const line=document.getElementById('scroll-line');function updateLine(){if(!line)return;const d=document.documentElement;line.style.width=(Math.max(0,Math.min(100,(d.scrollTop/(d.scrollHeight-d.clientHeight||1))*100)))+'%'}addEventListener('scroll',updateLine,{passive:true});updateLine();
if('IntersectionObserver' in window){const io=new IntersectionObserver(entries=>entries.forEach(en=>{if(en.isIntersecting){en.target.classList.add('visible');io.unobserve(en.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(e=>io.observe(e))}else document.querySelectorAll('.reveal').forEach(e=>e.classList.add('visible'));
const filters=document.querySelectorAll('[data-filter]');filters.forEach(b=>b.addEventListener('click',()=>{const f=b.dataset.filter;filters.forEach(q=>{q.classList.toggle('is-active',q===b);q.setAttribute('aria-pressed',String(q===b))});document.querySelectorAll('.gallery-item').forEach(el=>{el.hidden=f!=='all'&&el.dataset.category!==f})}));
const lightbox=document.querySelector('.lightbox');function closeLightbox(){if(!lightbox)return;lightbox.setAttribute('aria-hidden','true');document.body.style.overflow=''};document.querySelectorAll('.gallery-item').forEach(b=>b.addEventListener('click',()=>{const source=b.querySelector('img');if(!source||source.hidden)return;lightbox.querySelector('img').src=source.src;lightbox.querySelector('img').alt=source.alt;lightbox.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'}));lightbox?.querySelector('.lightbox-close')?.addEventListener('click',closeLightbox);lightbox?.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox()});
const form=document.getElementById('contact-form');function formText(){const v=new FormData(form);return `Demande de débarras - Elvis Auto Recup

Nom : ${v.get('name')||'-'}
Email : ${v.get('email')||'-'}
Téléphone : ${v.get('phone')||'-'}
Ville : ${v.get('city')||'-'}
Type : ${v.get('kind')||'-'}

Message :
${v.get('message')||'-'}`}const notice=document.querySelector('.form-notice');form?.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const data=new FormData(form);const subj='Demande de débarras - '+String(data.get('city')||'Nouvelle demande');const url='mailto:contact@elvis-debarras.fr?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(formText());if(notice)notice.textContent='Votre application de messagerie va s’ouvrir. Vérifiez puis envoyez votre e-mail.';window.location.href=url});
document.querySelector('.copy-button')?.addEventListener('click',async()=>{if(!form.reportValidity())return;try{await navigator.clipboard.writeText(formText());if(notice)notice.textContent='Demande copiée ! Vous pouvez la coller dans votre messagerie.'}catch(e){const tmp=document.createElement('textarea');tmp.value=formText();document.body.appendChild(tmp);tmp.select();document.execCommand('copy');tmp.remove();if(notice)notice.textContent='Demande copiée dans le presse-papiers.'}});
})();
