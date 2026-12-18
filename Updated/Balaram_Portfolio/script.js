const menu=document.querySelector('.menu'),nav=document.querySelector('nav');menu.addEventListener('click',()=>nav.classList.toggle('open'));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));document.getElementById('year').textContent=new Date().getFullYear();

/* Activity gallery arrow controls */
const activityGallery=document.querySelector('.activity-gallery');
document.querySelector('.gallery-arrow-left')?.addEventListener('click',()=>activityGallery.scrollBy({left:-380,behavior:'smooth'}));
document.querySelector('.gallery-arrow-right')?.addEventListener('click',()=>activityGallery.scrollBy({left:380,behavior:'smooth'}));
