
const menu = document.querySelector('.menu');
const nav = document.querySelector('.nav');
function closeMenu(){nav.classList.remove('open'); menu.setAttribute('aria-expanded','false');menu.textContent='Menu';}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'Zavřít':'Menu';});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu();});
const dialog=document.querySelector('.lightbox');const gallery=[...document.querySelectorAll('[data-gallery]')];let current=0;let previousFocus;
function showPhoto(index){current=(index+gallery.length)%gallery.length;const button=gallery[current];dialog.querySelector('img').src=button.dataset.full;dialog.querySelector('img').alt=button.dataset.caption;dialog.querySelector('.photo-caption').textContent=button.dataset.caption;dialog.querySelector('.photo-count').textContent=(current+1)+' / '+gallery.length;}
gallery.forEach((button,index)=>button.addEventListener('click',()=>{previousFocus=button;showPhoto(index);dialog.showModal();}));
dialog.querySelector('[data-close]').addEventListener('click',()=>dialog.close());dialog.querySelector('[data-prev]').addEventListener('click',()=>showPhoto(current-1));dialog.querySelector('[data-next]').addEventListener('click',()=>showPhoto(current+1));
dialog.addEventListener('click',event=>{if(event.target===dialog){const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();}});
dialog.addEventListener('close',()=>previousFocus?.focus());dialog.addEventListener('keydown',event=>{if(event.key==='ArrowRight'){event.preventDefault();showPhoto(current+1);}if(event.key==='ArrowLeft'){event.preventDefault();showPhoto(current-1);}});
const form=document.querySelector('#inquiry');
document.querySelectorAll('[data-service]').forEach(button=>button.addEventListener('click',()=>{form.querySelector('select').value=button.dataset.service;}));
form.addEventListener('submit',event=>{event.preventDefault();if(!form.reportValidity())return;const values=new FormData(form);const service=values.get('service');const subject='Poptávka: '+service;const body='Dobrý den,\n\nmám zájem o službu: '+service+'\nVozidlo: '+values.get('vehicle')+'\n\n'+values.get('message')+'\n\nDěkuji.';window.location.href='mailto:'+form.dataset.email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);});
const search=document.querySelector('#price-search');const category=document.querySelector('#price-category');
if(search&&category){const rows=[...document.querySelectorAll('.price-row')];const norm=value=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();function filter(){let count=0;const query=norm(search.value.trim());rows.forEach(row=>{const show=(!category.value||row.dataset.category===category.value)&&(!query||norm(row.textContent).includes(query));row.hidden=!show;if(show)count++;});document.querySelector('#price-count').textContent='Zobrazeno '+count+' z '+rows.length+' služeb';document.querySelector('.no-results').hidden=count>0;}search.addEventListener('input',filter);category.addEventListener('change',filter);}
