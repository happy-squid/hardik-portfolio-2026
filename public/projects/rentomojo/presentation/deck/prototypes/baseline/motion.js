/* Motion is separate so the baseline remains easy to modify. */
let galleryToken=0,coachShown=false,coachObserver,routeTimer;
const prefersReduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function enhanceView(){
 document.querySelectorAll('.card-image,.gallery-main').forEach(box=>{const image=box.querySelector('img');if(!image)return;if(image.complete&&image.naturalWidth)box.classList.add('loaded');else image.addEventListener('load',()=>box.classList.add('loaded'),{once:true})});
 document.querySelectorAll('.faq-item summary,.attribute summary').forEach(summary=>{if(!summary.querySelector('.summary-icon'))summary.insertAdjacentHTML('beforeend',`<span class="summary-icon">${icon(summary.closest('.attribute')?'down-white':'faq-down')}</span>`)});
 document.querySelectorAll('.features li').forEach(li=>{if(!li.querySelector('.rm-icon'))li.insertAdjacentHTML('afterbegin',icon('feature-check'))});
 if(coachObserver)coachObserver.disconnect();
 if(!coachShown&&state.route==='product/chair'){
  const target=document.querySelector('#plan-benefits');
  if(target){coachObserver=new IntersectionObserver(entries=>{const hit=entries[0];if(hit.isIntersecting&&hit.intersectionRatio>.7&&!state.modal&&!document.querySelector('.route-loader')){coachShown=true;coachObserver.disconnect();showPlanCoachmark(target)}},{root:screen,threshold:.75});coachObserver.observe(target)}
 }
}
function selectGalleryImage(index,inZoom=false){
 const p=current(),previous=state.image;if(index<0||index>=p.images.length)return;state.image=index;
 document.querySelectorAll('.thumbs button').forEach((b,i)=>b.classList.toggle('selected',i===index));
 const thumb=document.querySelectorAll('.thumbs button')[index];thumb?.scrollIntoView({behavior:prefersReduced()?'auto':'smooth',block:'nearest',inline:'nearest'});
 const main=document.querySelector('.gallery-main'),old=main?.querySelector('.gallery-asset');if(!old)return;
 const src=typeof galleryImageSource==='function'?galleryImageSource(p.images[index]):A+p.images[index]+(['chair-0','car-0'].includes(p.images[index])?'.webp':'.webp');
 if(inZoom){old.src=src;const zoomed=document.querySelector('.zoom-image');if(zoomed){zoomed.src=src;zoomed.getAnimations().forEach(a=>a.cancel());if(!prefersReduced())zoomed.animate([{opacity:.3},{opacity:1}],{duration:200,easing:'ease'})}document.querySelectorAll('.zoom-thumbs button').forEach((b,i)=>b.classList.toggle('selected',i===index));return}
 if(previous===index)return;
 const token=++galleryToken;
 main.querySelectorAll('.gallery-incoming').forEach(el=>el.remove());old.getAnimations().forEach(a=>a.cancel());
 if(prefersReduced()){old.src=src;old.alt=p.name+' — image '+(index+1);return}
 const incoming=new Image();incoming.src=src;incoming.alt=p.name+' — image '+(index+1);incoming.className='gallery-incoming';main.append(incoming);main.classList.add('is-sliding');
 const direction=index>previous?1:-1;
 old.animate([{transform:'translateX(0)'},{transform:`translateX(${-direction*100}%)`}],{duration:300,easing:'ease',fill:'forwards'});
 const animation=incoming.animate([{transform:`translateX(${direction*100}%)`},{transform:'translateX(0)'}],{duration:300,easing:'ease',fill:'forwards'});
 animation.finished.then(()=>{if(token!==galleryToken)return;old.src=src;old.alt=incoming.alt;old.getAnimations().forEach(a=>a.cancel());incoming.remove();main.classList.remove('is-sliding')}).catch(()=>{});
}
function routeTransition(previous,next){
 dismissCoachmark();clearTimeout(routeTimer);document.querySelector('.route-loader')?.remove();
 if(previous===next||prefersReduced())return;
 if(next.startsWith('product/')){
  const loader=document.createElement('div');loader.className='route-loader';loader.setAttribute('role','status');loader.setAttribute('aria-label','Loading product');loader.innerHTML=`<div class="loader-stage">${[0,1,2,3].map(i=>`<div class="loader-item">${assetImage(RM_ASSETS.site[i],'')}</div>`).join('')}</div><p>Your home, without the baggage..</p>`;document.querySelector('.phone').append(loader);
  routeTimer=setTimeout(()=>{loader.classList.add('hiding');setTimeout(()=>loader.remove(),110)},900);
 }else{screen.classList.remove('route-enter');void screen.offsetWidth;screen.classList.add('route-enter')}
}
function showPlanCoachmark(target){
 if(!target.isConnected)return;const section=target.closest('.section-pad'),phone=document.querySelector('.phone');section.classList.add('coach-spot');
 const shade=document.createElement('div');shade.className='coach-shade';shade.dataset.coachDismiss='';shade.setAttribute('aria-hidden','true');
 const tip=document.createElement('div');tip.className='coach-tip';tip.setAttribute('role','status');tip.innerHTML='Your plan includes extra benefits at no extra cost. Take a look. <button data-coach-dismiss>Got it</button>';
 phone.append(shade,tip);const top=section.getBoundingClientRect().bottom-phone.getBoundingClientRect().top+12;tip.style.top=Math.min(top,phone.clientHeight-120)+'px';
}
function dismissCoachmark(){document.querySelectorAll('.coach-shade,.coach-tip').forEach(e=>e.remove());document.querySelector('.coach-spot')?.classList.remove('coach-spot')}
document.addEventListener('click',event=>{
 if(event.target.closest('[data-coach-dismiss]')){dismissCoachmark();return}
 const summary=event.target.closest('.screen details>summary');if(!summary)return;
 const details=summary.parentElement;if(prefersReduced())return;
 event.preventDefault();if(details.dataset.animating)return;
 const wasOpen=details.open;const start=details.getBoundingClientRect().height;details.dataset.animating='true';
 if(!wasOpen)details.open=true;
 const end=wasOpen?summary.getBoundingClientRect().height+parseFloat(getComputedStyle(details).paddingTop||0)+parseFloat(getComputedStyle(details).paddingBottom||0):details.getBoundingClientRect().height;
 details.style.overflow='hidden';const animation=details.animate([{height:start+'px'},{height:end+'px'}],{duration:300,easing:'ease'});
 animation.finished.then(()=>{if(wasOpen)details.open=false;details.style.overflow='';delete details.dataset.animating}).catch(()=>{details.style.overflow='';delete details.dataset.animating});
});
let pointerStart=null,suppressClickUntil=0;
screen.addEventListener('pointerdown',e=>{if(e.target.closest('.gallery-main'))pointerStart={x:e.clientX,y:e.clientY}});
screen.addEventListener('pointerup',e=>{if(!pointerStart)return;const dx=e.clientX-pointerStart.x,dy=e.clientY-pointerStart.y;pointerStart=null;if(Math.abs(dx)>35&&Math.abs(dx)>Math.abs(dy)){suppressClickUntil=Date.now()+400;selectGalleryImage(Math.max(0,Math.min(current().images.length-1,state.image+(dx<0?1:-1))))}});
screen.addEventListener('pointercancel',()=>pointerStart=null);
screen.addEventListener('click',e=>{if(e.target.closest('.gallery-main')&&Date.now()<suppressClickUntil){e.preventDefault();e.stopImmediatePropagation()}},true);
document.querySelector('#reset').addEventListener('click',()=>{coachShown=false;dismissCoachmark();enhanceView()});
const reviewObserver=new MutationObserver(()=>enhanceView());reviewObserver.observe(document.querySelector('#review-section')||document.createElement('div'),{childList:true});
enhanceView();
