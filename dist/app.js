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
{name:'Luxury Spa Experience',image:'Img/New services/spa-luxury.webp',icon:'♡',short:'A little extra pampering for your beloved furry baby.',detail:"A complete spa experience with a warm bubble bath, ozone hydro spa, soothing LED lighting, premium shampoo and conditioner, Nourishing & Hydrating Coat Mask, gentle blow-dry, thorough brushing and nourishing paw and nose balm. Private, calming environment and personalised one-on-one care."},
{name:'Luxury Spa Upgrade',image:'Img/New services/spa-add-on.webp',icon:'♡',short:'A sweet little upgrade to their grooming day.',detail:"A spa add-on with a relaxing warm bubble bath, ozone hydro spa, soothing LED lighting and nourishing paw and nose balm. Available with Wash & Dry, Wash & Tidy and Full Groom. Additional $45 and approximately 20\u201330 minutes."}
);
// Keep the complete service copy and prices aligned with the supplied catalogue.
const catalogue=window.groomingCatalogue;
catalogue.forEach((entry,i)=>{services[i].name=entry.title;services[i].detail=(i===3?entry.rows.map(row=>`${row.label} — ${row.fromPrice?'From ':''}$${row.price}\n\n${row.note}`).join('\n\n')+'\n\n':'')+entry.description+(entry.notes.length?'\n\n'+entry.notes.join('\n\n'):'')});
services[8].detail='De-shedding: From $15. Helps reduce excess hair and manage seasonal shedding. De-matting: From $25. Gentle removal of tangles to keep your furry baby’s coat smooth and comfortable. Both services require a visual assessment to confirm the final price.';
services[9].detail="A complete spa experience for dogs who deserve some extra pampering without the need for a haircut.\n\nThis service does not include haircutting, sanitary trimming or nail trimming.";
services[10].detail="Enhance your dog\u2019s grooming appointment with a relaxing warm bubble bath, ozone hydro spa, soothing LED lighting and nourishing paw and nose balm, all in our specially designed spa environment. Available as an add-on to Wash & Dry, Wash & Tidy and Full Groom.";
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
document.querySelectorAll('[data-service]').forEach(b=>b.addEventListener('click',()=>{const i=Number(b.dataset.service);$('#service-title').textContent=services[i].name;$('#service-description').textContent=services[i].detail;$('#service-book').onclick=()=>{serviceDialog.close();openBooking(i)};$('#service-prices').onclick=()=>{serviceDialog.close();openPrices(i<4?i:5)};serviceDialog.showModal()}));
const tabNames=['Full Groom','Wash & Tidy','Wash & Dry','Cat Grooming','Spa','Extras'];
const priceEntries=[...catalogue.slice(0,4),{"title": "Spa", "rows": [{"label": "Luxury Spa Experience (XS)", "image": "Img/New services/spa-luxury.webp", "price": 95, "duration": "Approximately 60 minutes"}, {"label": "Luxury Spa Experience (S)", "image": "Img/New services/spa-luxury.webp", "price": 105, "duration": "Approximately 60 minutes"}, {"label": "Luxury Spa Experience (M)", "image": "Img/New services/spa-luxury.webp", "price": 120, "duration": "Approximately 60 minutes"}, {"label": "Luxury Spa Experience (L)", "image": "Img/New services/spa-luxury.webp", "price": 140, "duration": "Approximately 60 minutes"}, {"label": "Luxury Spa Experience (XL)", "image": "Img/New services/spa-luxury.webp", "price": 160, "duration": "Approximately 60 minutes"}, {"label": "Luxury Spa Upgrade", "image": "Img/New services/spa-add-on.webp", "price": 45, "additional": true, "duration": "Additional 20–30 minutes", "note": "Add-on to Wash & Dry, Wash & Tidy or Full Groom."}], "notes": ["All prices in AUD.", "This service does not include haircutting, sanitary trimming or nail trimming.", "Standalone duration depends on your dog’s size and coat condition."]},catalogue[4]];
function showPrices(index){
 const entry=priceEntries[index];
 $('.tabs').innerHTML=tabNames.map((n,i)=>`<button id="price-tab-${i}" role="tab" aria-controls="price-results" aria-selected="${i===index}" tabindex="${i===index?0:-1}" data-tab="${i}">${n}</button>`).join('');
 const grid=$('.price-grid');grid.classList.toggle('compact-prices',index>=3);grid.setAttribute('aria-labelledby',`price-tab-${index}`);
 grid.innerHTML=entry.rows.map(row=>{const parts=row.label.match(/^(.+?) \((.+)\)$/);return `<div class="price-item"><img src="${row.image||'Img/Or services/'+services[index===5?4:index].file}" alt=""><b>${parts?parts[1]:row.label}</b>${parts?`<small>(${parts[2]})</small>`:''}<strong>${row.additional?'+':''}${row.price===null?'Pricing on request':`${row.fromPrice?'From ':''}$${row.price}`}</strong>${row.duration?`<span class="price-duration">${row.duration}</span>`:''}${row.note?`<p class="price-row-note">${row.note}</p>`:''}</div>`}).join('');
 $('.price-note').textContent=[`Prices and appointment durations for ${entry.title}.`,...entry.notes.filter(note=>!/^De-shedding and de-matting(?: services)? require a visual assessment/.test(note)),"De-shedding and de-matting require a visual assessment to confirm the final price."].join(' ');
 document.querySelectorAll('[data-tab]').forEach(button=>{
  button.onclick=()=>{showPrices(Number(button.dataset.tab));$(`#price-tab-${button.dataset.tab}`).focus()};
  button.onkeydown=e=>{let next;if(e.key==='ArrowRight')next=(index+1)%tabNames.length;else if(e.key==='ArrowLeft')next=(index+tabNames.length-1)%tabNames.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabNames.length-1;else return;e.preventDefault();showPrices(next);$(`#price-tab-${next}`).focus()};
 });
}
function openPrices(index){showPrices(index);$('#prices').scrollIntoView({behavior:'smooth',block:'start'});$(`#price-tab-${index}`).focus({preventScroll:true})}
$('#spa-prices').onclick=()=>{$('#spa-dialog').close();openPrices(4)};
showPrices(0);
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

const spaDetails={"luxury": {"title": "Luxury Spa Experience", "description": "A complete spa experience for dogs who deserve some extra pampering without the need for a haircut.", "treatments": ["Relaxing warm bubble bath", "Ozone hydro spa", "Soothing LED lighting", "Premium shampoo and conditioner", "Nourishing & Hydrating Coat Mask", "Gentle blow-dry", "Thorough coat brushing", "Nourishing paw and nose balm", "Private and calming spa environment", "Personalised, one-on-one care"], "service": 9, "price": "From $95 · Approximately 60 minutes", "note": "This service does not include haircutting, sanitary trimming or nail trimming. Duration depends on your dog’s size and coat condition."}, "addon": {"title": "Luxury Spa Upgrade", "description": "Make their regular grooming appointment a little more special. Enhance your dog’s grooming appointment with a relaxing warm bubble bath, ozone hydro spa, soothing LED lighting and nourishing paw and nose balm, all in our specially designed spa environment.", "treatments": ["Relaxing warm bubble bath", "Ozone hydro spa", "Soothing LED lighting", "Nourishing paw and nose balm"], "service": 10, "price": "+$45 · Additional 20–30 minutes", "note": "Available as an add-on to Wash & Dry, Wash & Tidy and Full Groom."}};
document.querySelectorAll('[data-spa]').forEach(button=>button.addEventListener('click',()=>{const spa=spaDetails[button.dataset.spa];$('#spa-dialog-heading').textContent=spa.title;$('#spa-dialog-description').textContent=spa.description;$('#spa-dialog .spa-price').textContent=spa.price;$('#spa-dialog-note').textContent=spa.note;$('#spa-treatment-list').replaceChildren(...spa.treatments.map(text=>{const li=document.createElement('li');li.textContent=text;return li}));$('#spa-plan').onclick=()=>{$('#spa-dialog').close();openBooking(spa.service)};$('#spa-dialog').showModal()}));

// Decorative soap bubbles: native CSS animation, no GIFs or external libraries.
(()=>{
 // A single document-sized field scrolls with the page, never with the viewport.
 const main=document.querySelector('main');
 const layer=document.createElement('div');layer.className='ambient-bubbles ambient-bubbles-continuous';layer.setAttribute('aria-hidden','true');
 main.prepend(layer);
 const mobile=window.matchMedia('(max-width: 740px)');
 function populateBubbles(){
  const count=Math.max(25,Math.ceil(main.offsetHeight/900)*(mobile.matches?15:25));
  if(layer.childElementCount===count)return;
  const bubbles=document.createDocumentFragment();
  for(let i=0;i<count;i++){
   const bubble=document.createElement('span');const seed=(i*37)%97;
   const duration=(18+seed%18)/1.15;
   bubble.style.cssText=`--size:${22+seed%54}px;--left:${(i*13)%96}%;--top:${((i+.5)/count*100).toFixed(4)}%;--duration:${duration.toFixed(3)}s;--delay:-${(duration*((i*17)%count)/count).toFixed(3)}s;--drift:${i%2?'':'-'}${20+seed%65}px;`;
   bubbles.append(bubble);
  }
  layer.replaceChildren(bubbles);
 }
 new ResizeObserver(populateBubbles).observe(main);mobile.addEventListener('change',populateBubbles);populateBubbles();
 // Pause decorative animation only while the browser tab is hidden.
 function update(){document.body.classList.toggle('bubbles-paused',document.hidden)}
 document.addEventListener('visibilitychange',update);update();
})();
