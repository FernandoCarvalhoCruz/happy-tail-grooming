const services=[
{name:'Full Groom',file:'Full Groom.avif',icon:'<svg class="line-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="m8 8 13 13M8 16 21 3"/></svg>',short:'A complete groom with bath, clip, brush, style and more.',detail:'A complete pampering session with a bath, coat brushing, clipping and styling. We’ll discuss your furry baby’s coat, comfort and preferred style before the appointment.'},
{name:'Wash and Tidy (Glow up)',file:'Wash and Tidy ( Glow up).avif',icon:'<svg class="line-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h18v3a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6ZM5 12V5a3 3 0 0 1 6 0M9 5h4M6 21v2m12-2v2"/></svg>',short:'A refreshing wash with light trimming and tidying.',detail:'A refreshing wash, brush and light tidy to help your furry baby feel fresh between full grooms. Ask the salon which finishing touches are suitable for your furry baby.'},
{name:'Wash and Dry (Wag and Go)',file:'Wash and Dry (Wag and Go).avif',icon:'<svg class="line-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="15" r="5"/><circle cx="17" cy="7" r="4"/><circle cx="19" cy="18" r="2"/></svg>',short:'A quick and gentle wash with premium products and blow-dry.',detail:'A gentle bath and blow-dry for a fresh, clean coat. Share any skin sensitivities or care needs with the groomer when requesting your visit.'},
{name:'Cat Grooming',file:'Cat Grooming.avif',icon:'<svg class="line-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10V3l6 4h4l6-4v7a9 9 0 1 1-16 0Z"/><path d="M8 13h.01M16 13h.01m-5 4 1 1 1-1M2 15l5 1m10 0 5-1"/></svg>',short:'Gentle and stress-free grooming designed for cats.',detail:'Thoughtful coat care for your feline friend. Contact the salon to discuss your cat’s temperament, coat condition and grooming requirements.'},
{name:'Additional Services',file:'Additional Services.avif',icon:'⊕',short:'Nail clipping, paw care, face tidy, de-shedding and more.',detail:'Ask about nail clipping, paw care, face tidying and de-shedding. The salon can help you choose the right extras for your furry baby.'}
];
const $=s=>document.querySelector(s);

services.push(
{name:"Puppy’s First Groom",image:'Img/New services/puppy.webp',icon:'♡',short:'A gentle first introduction to grooming, with patience and reassurance.',detail:'We gently introduce your puppy to grooming tools, sounds and handling, building trust and happy memories with patience, reassurance and cuddles. Talk to us about your puppy before their first visit.'},
{name:'Senior Dog Grooming',image:'Img/New services/senior.webp',icon:'♡',short:'Extra comfort, gentle handling and breaks for their golden years.',detail:'Personalised grooming for senior dogs, with gentle handling, breaks when needed and a calm environment. We adapt each visit to your furry baby’s condition and tolerance; grooming may be paused or stopped if they show significant stress or discomfort.'},
{name:'Anxious & Sensitive Dog Grooming',image:'Img/New services/anxious.webp',icon:'♡',short:'One-on-one attention and a gentle approach at your dog’s pace.',detail:'Some dogs need extra time to feel safe. With individual grooming spaces, gentle handling and one-on-one attention, we work at your dog’s pace. Please call to discuss their needs. Grooming may be paused or stopped if they show significant stress or discomfort.'},
{name:'De-shedding & Coat Care',image:'Img/New services/coat-care.webp',icon:'<svg class="line-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h18v3a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6ZM5 12V5a3 3 0 0 1 6 0M9 5h4M6 21v2m12-2v2"/></svg>',short:'Thoughtful care for loose undercoat, tangles and coat maintenance.',detail:'Care focused on removing loose undercoat, gently working through tangles and maintaining your furry baby’s coat. We assess coat condition and comfort before recommending suitable care. Please contact us for a quote.'},
{name:'Luxury Spa Experience',image:'Img/New services/spa-luxury.webp',icon:'♡',short:'A little extra pampering for your beloved furry baby.',detail:'A relaxing bath, gentle massage, coat hydration, bubbles, ozone treatment, nail care, ear cleaning and paw balm. Treatments are selected to suit your furry baby. Contact us to discuss suitability and pricing.'},
{name:'Spa Add-On',image:'Img/New services/spa-add-on.webp',icon:'♡',short:'A sweet little upgrade to their grooming day.',detail:'Add an extra touch of relaxation and care to a regular grooming appointment. Contact the salon to select suitable spa treatments and confirm pricing.'}
);
// Keep the complete service copy and prices aligned with the supplied catalogue.
const catalogue=window.groomingCatalogue;
catalogue.forEach((entry,i)=>{services[i].name=entry.title;services[i].detail=entry.description+(entry.notes.length?'\n\n'+entry.notes.join('\n\n'):'')});
services[8].detail='De-shedding: From $15 AUD. Helps reduce excess hair and manage seasonal shedding. De-matting: From $25 AUD. Gentle removal of tangles to keep your furry baby’s coat smooth and comfortable. Both services require a visual assessment to confirm the final price.';
$('#year').textContent=new Date().getFullYear();
function renderService(s,i){return `<article class="service-card"><img src="${s.image||'Img/Or services/'+s.file}" alt="${s.name}" loading="lazy"><div class="service-content"><h3><span class="service-icon" aria-hidden="true">${s.icon}</span>${s.name}</h3><p>${s.short}</p><button class="learn" data-service="${i}">Learn More →</button></div></article>`}
$('#service-grid').innerHTML=services.slice(0,5).map((s,i)=>renderService(s,i)).join('');
$('#extra-service-grid').innerHTML=services.slice(5,9).map((s,i)=>renderService(s,i+5)).join('');
$('#booking-service').innerHTML=services.map(s=>`<option>${s.name}</option>`).join('');
const booking=$('#booking'),serviceDialog=$('#service-dialog');
function openBooking(index=0){$('#booking-service').selectedIndex=index;$('#form-status').textContent='';booking.showModal()}
document.querySelectorAll('.book').forEach(b=>b.addEventListener('click',()=>openBooking()));
document.querySelectorAll('.close').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}));
document.querySelectorAll('[data-service]').forEach(b=>b.addEventListener('click',()=>{const i=Number(b.dataset.service);$('#service-title').textContent=services[i].name;$('#service-description').textContent=services[i].detail;$('#service-book').onclick=()=>{serviceDialog.close();openBooking(i)};serviceDialog.showModal()}));
const tabNames=['Full Groom','Wash & Tidy','Wash & Dry','Cat Grooming','Extras'];
function showPrices(index){
 const entry=catalogue[index];
 $('.tabs').innerHTML=tabNames.map((n,i)=>`<button id="price-tab-${i}" role="tab" aria-controls="price-results" aria-selected="${i===index}" tabindex="${i===index?0:-1}" data-tab="${i}">${n}</button>`).join('');
 const grid=$('.price-grid');grid.classList.toggle('compact-prices',index>=3);grid.setAttribute('aria-labelledby',`price-tab-${index}`);
 grid.innerHTML=entry.rows.map(row=>{const parts=row.label.match(/^(.+?) \((.+)\)$/);return `<div class="price-item"><img src="Img/Or services/${services[index].file}" alt=""><b>${parts?parts[1]:row.label}</b>${parts?`<small>(${parts[2]})</small>`:''}<strong>${row.fromPrice?'From ':''}$${row.price}</strong>${row.duration?`<span class="price-duration">${row.duration}</span>`:''}${row.note?`<p class="price-row-note">${row.note}</p>`:''}</div>`}).join('');
 $('.price-note').textContent=entry.notes.length?entry.notes.join(' '):`Prices and appointment durations for ${entry.title}. All prices in AUD.`;
 document.querySelectorAll('[data-tab]').forEach(button=>{
  button.onclick=()=>{showPrices(Number(button.dataset.tab));$(`#price-tab-${button.dataset.tab}`).focus()};
  button.onkeydown=e=>{let next;if(e.key==='ArrowRight')next=(index+1)%tabNames.length;else if(e.key==='ArrowLeft')next=(index+tabNames.length-1)%tabNames.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabNames.length-1;else return;e.preventDefault();showPrices(next);$(`#price-tab-${next}`).focus()};
 });
}
showPrices(0);$('#all-prices').onclick=()=>{$('.price-panel').scrollIntoView({behavior:'smooth',block:'center'});$('.tabs button').focus()};
const galleryFiles=['80420b_0d5cf89e2885461b81bfc59d91b9ff69~mv2.avif','80420b_3c7cadcc9e484c4fb38f860b12eecb54~mv2.avif','80420b_7e0d06f2e9b74cdea495e84e62ef13be~mv2.avif','80420b_a5a2aa1b0c484689ab655105329f114f~mv2.avif','80420b_ad6ff51c527d4a0ca63a116cabe23970~mv2.avif','80420b_ca4a5522f1f84ac48f7653b59cd2dfbf~mv2.avif','80420b_28a862bedfd94bd29c7441272941ae8a~mv2.avif','80420b_3308e45b510645a48a2d7d768948e3e8~mv2.avif','80420b_4c1cfa7a62f2401ba4c1101d55367844~mv2.avif','80420b_4f53fe388c344977a8fb6bc57f87e88f~mv2.avif','80420b_bf617f58f0094e08ba0a40ccb9b41172~mv2.avif','80420b_c4714133896c4314a959c36d63ce8f0c~mv2.avif','80420b_f0b805d788e946b7b585a11de5e7fb91~mv2.avif'];

let featuredGalleryIndex=1;
function showGalleryPhoto(next){
 featuredGalleryIndex=(next+galleryFiles.length)%galleryFiles.length;
 const image=$('#gallery-featured-image');image.src='Img/Carrosel/'+galleryFiles[featuredGalleryIndex];image.alt=`Happy Tail grooming client ${featuredGalleryIndex+1}`;$('#gallery-featured').style.setProperty('--gallery-photo',`url("${image.src}")`);
 $('#gallery-track').replaceChildren(...[1,2,3].map(offset=>{
  const index=(featuredGalleryIndex+offset)%galleryFiles.length;
  const button=document.createElement('button');button.type='button';button.setAttribute('aria-label',`Feature happy client ${index+1}`);
  const thumbnail=document.createElement('img');thumbnail.src='Img/Carrosel/'+galleryFiles[index];thumbnail.alt=`Happy Tail grooming client ${index+1}`;thumbnail.loading='lazy';button.append(thumbnail);
  button.onclick=()=>{showGalleryPhoto(index);$('#gallery-featured').focus()};return button;
 }));
}
showGalleryPhoto(featuredGalleryIndex);
$('#gallery-featured').onclick=()=>{$('#lightbox img').src=$('#gallery-featured-image').src;$('#lightbox img').alt=$('#gallery-featured-image').alt;$('#lightbox').showModal()};
$('#previous').onclick=()=>showGalleryPhoto(featuredGalleryIndex-1);$('#next').onclick=()=>showGalleryPhoto(featuredGalleryIndex+1);
$('.gallery-layout').addEventListener('keydown',event=>{if(event.key==='ArrowRight'){event.preventDefault();showGalleryPhoto(featuredGalleryIndex+1)}else if(event.key==='ArrowLeft'){event.preventDefault();showGalleryPhoto(featuredGalleryIndex-1)}});
$('.menu').onclick=()=>{const expanded=$('.menu').getAttribute('aria-expanded')!=='true';$('.menu').setAttribute('aria-expanded',expanded);$('.header nav').classList.toggle('open',expanded)};
document.querySelectorAll('nav a').forEach(a=>a.onclick=()=>{$('.header nav').classList.remove('open');$('.menu').setAttribute('aria-expanded','false')});
const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting)document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))},{rootMargin:'-15% 0px -60% 0px'});document.querySelectorAll('main section[id]').forEach(s=>observer.observe(s));
const today=new Date();$('#booking-form input[type=date]').min=`${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;
$('#booking-form').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);const content=`HAPPY TAIL GROOMING — APPOINTMENT REQUEST\n\nName: ${f.get('name')}\nEmail: ${f.get('email')}\nPet: ${f.get('furry baby')}\nPreferred date: ${f.get('date')}\nService: ${f.get('service')}\nNotes: ${f.get('notes')}\n\nThis is a request, not a confirmed booking. Please share with the salon to confirm availability and pricing.`;const url=URL.createObjectURL(new Blob([content],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='happy-tail-appointment-request.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);$('#form-status').textContent='Request downloaded. Share it with the salon to arrange your appointment.'};

// Google Maps excerpts checked 14 November 2026. This is a curated snapshot, not a live feed.
(()=>{
 const carousel=$('.review-carousel');
 const slides=[...carousel.querySelectorAll('.review-slide')];
 const dots=[...carousel.querySelectorAll('.review-dots button')];
 const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
 let index=0,paused=reducedMotion.matches,hovered=false,focused=false,visible=false,timer;
 const pause=$('#review-pause');
 function schedule(){clearInterval(timer);if(!paused&&!hovered&&!focused&&visible&&!document.hidden)timer=setInterval(()=>show(index+1),5000)}
 function show(next,announce=false){index=(next+slides.length)%slides.length;slides.forEach((slide,i)=>{slide.hidden=i!==index});dots.forEach((dot,i)=>dot.setAttribute('aria-current',String(i===index)));if(announce)$('#review-status').textContent=`Review ${index+1} of ${slides.length}`}
 function updatePause(){pause.textContent=paused?'▷ Play':'Ⅱ Pause';pause.setAttribute('aria-label',paused?'Start automatic reviews':'Pause automatic reviews');schedule()}
 function manual(next){show(next,true);schedule()}
 $('#review-prev').onclick=()=>manual(index-1);$('#review-next').onclick=()=>manual(index+1);
 dots.forEach((dot,i)=>dot.onclick=()=>manual(i));
 pause.onclick=()=>{paused=!paused;updatePause()};
 carousel.addEventListener('mouseenter',()=>{hovered=true;schedule()});carousel.addEventListener('mouseleave',()=>{hovered=false;schedule()});
 carousel.addEventListener('focusin',()=>{focused=true;schedule()});carousel.addEventListener('focusout',e=>{focused=carousel.contains(e.relatedTarget);schedule()});
 carousel.addEventListener('keydown',e=>{if(e.target.matches('input,textarea,select'))return;if(e.key==='ArrowRight'){e.preventDefault();manual(index+1)}if(e.key==='ArrowLeft'){e.preventDefault();manual(index-1)}});
 document.addEventListener('visibilitychange',schedule);
 reducedMotion.addEventListener('change',()=>{paused=reducedMotion.matches;updatePause()});
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;schedule()},{threshold:0.2}).observe(carousel);
 updatePause();
})();

const spaDetails={luxury:{title:'Luxury Spa Experience',description:'A little extra pampering for your beloved furry baby.',treatments:['Relaxing bath & soothing bubbles','Gentle massage','Coat hydration','Ozone treatment','Nail care & ear cleaning','Paw balm'],service:9},addon:{title:'Spa Add-On',description:'A sweet little upgrade to their grooming day. Add a touch of relaxation and care to a regular appointment.',treatments:['Choose suitable extras with your groomer','Ask about coat hydration, gentle massage & paw balm','Confirm treatments and pricing before your visit'],service:10}};
document.querySelectorAll('[data-spa]').forEach(button=>button.addEventListener('click',()=>{const spa=spaDetails[button.dataset.spa];$('#spa-dialog-heading').textContent=spa.title;$('#spa-dialog-description').textContent=spa.description;$('#spa-treatment-list').replaceChildren(...spa.treatments.map(text=>{const li=document.createElement('li');li.textContent=text;return li}));$('#spa-plan').onclick=()=>{$('#spa-dialog').close();openBooking(spa.service)};$('#spa-dialog').showModal()}));

// Decorative soap bubbles: native CSS animation, no GIFs or external libraries.
(()=>{
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
 const sectionObserver=new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.classList.toggle('bubbles-in-view',entry.isIntersecting)),{rootMargin:'80px'});
 const sizeObserver=new ResizeObserver(entries=>entries.forEach(entry=>{const layer=entry.target.querySelector('.ambient-bubbles');if(layer)layer.style.setProperty('--bubble-travel',`${Math.ceil(entry.contentRect.height)+220}px`)}));
 document.querySelectorAll('main>section').forEach((section,sectionIndex)=>{
  const layer=document.createElement('div');layer.className='ambient-bubbles';layer.setAttribute('aria-hidden','true');
  layer.style.setProperty('--bubble-travel',`${section.offsetHeight+220}px`);
  for(let i=0;i<16;i++){
   const bubble=document.createElement('span');const seed=(i*37+sectionIndex*19)%97;
   bubble.style.cssText=`--size:${22+seed%54}px;--left:${(i*13+sectionIndex*7)%96}%;--duration:${((18+seed%18)/1.15).toFixed(3)}s;--delay:-${(i*5+sectionIndex*3)%30}s;--drift:${i%2?'':'-'}${20+seed%65}px;`;
   layer.append(bubble);
  }
  section.prepend(layer);sectionObserver.observe(section);sizeObserver.observe(section);
 });
 const toggle=document.createElement('button');toggle.className='bubble-toggle';toggle.type='button';toggle.textContent='Ⅱ';toggle.setAttribute('aria-pressed','false');
 let paused=false;
 function update(){document.body.classList.toggle('bubbles-paused',paused||document.hidden);toggle.setAttribute('aria-pressed',String(paused));toggle.setAttribute('aria-label',paused?'Play background bubbles':'Pause background bubbles');toggle.title=paused?'Play background bubbles':'Pause background bubbles';toggle.textContent=paused?'▷':'Ⅱ';toggle.hidden=motion.matches}
 toggle.onclick=()=>{paused=!paused;update()};document.body.append(toggle);document.addEventListener('visibilitychange',update);motion.addEventListener('change',update);update();
})();

// Reveal content once as it enters the viewport; no scroll event loop.
(()=>{
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 if(!('IntersectionObserver' in window)||motion.matches)return;
 const targets=[...document.querySelectorAll('.hero-copy,.section-heading,.why-grid article,.spa-intro-copy,.spa-photo,.spa-card,.welcome>h2,.welcome-copy,.service-card,.special-grid article,.comfort-note,.price-layout>div,.gallery-heading,.gallery-featured,.gallery-thumbnails,.reviews-copy,.review-carousel,.about-photo,.about-full-copy,.booking-copy,.contact-card')];
 const reveal=element=>{element.classList.add('scroll-visible');observer.unobserve(element)};
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)reveal(entry.target)}),{threshold:0.08,rootMargin:'0px 0px -24px 0px'});
 targets.forEach(element=>{
  const siblings=[...element.parentElement.children].filter(child=>targets.includes(child));
  element.style.setProperty('--reveal-delay',`${Math.min(siblings.indexOf(element),3)*75}ms`);
  element.classList.add('scroll-reveal');observer.observe(element);
 });
 document.addEventListener('focusin',event=>{const element=event.target.closest('.scroll-reveal');if(element)reveal(element)});
 motion.addEventListener('change',()=>{if(motion.matches){targets.forEach(reveal);observer.disconnect()}});
})();
