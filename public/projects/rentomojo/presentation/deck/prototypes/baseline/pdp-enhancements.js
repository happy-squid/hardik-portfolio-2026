/* Prototype A only: condition guidance and scene-based product discovery. */
const pdpScenes = [
 {id:'play',title:'A little space to make a lot',tag:'Play & create',image:'table-set.webp',alt:'Children and a parent around a white play table and chairs',products:['table-set','chair'],spots:[{id:'table-set',x:52,y:66},{id:'chair',x:80,y:74}]},
 {id:'rest',title:'Make room for quieter moments',tag:'Rest & recharge',image:'storage-cot.webp',alt:'A parent beside a white baby cot in a warm nursery',products:['storage'],spots:[{id:'storage',x:55,y:65}]},
 {id:'out',title:'Little outings, together',tag:'Out & about',image:'stroller.webp',alt:'A parent taking a baby outdoors in a stroller',products:['stroller'],spots:[{id:'stroller',x:44,y:66}]},
 {id:'travel',title:'Ready for the next little outing',tag:'On the move',image:'car-0.webp',alt:'A parent with a child seated in a car seat',products:['car'],spots:[{id:'car',x:43,y:66}]}
];
function pdpLineIcon(name,cls=''){
 const shapes={
  new:'<path d="m12 3 2.2 5.6L20 11l-5.8 2.4L12 19l-2.2-5.6L4 11l5.8-2.4Z"/><path d="M20 3v4m-2-2h4M4 18v3m-1.5-1.5h3"/>',
  renewed:'<path d="M4.5 9a8 8 0 0 1 13-4L20 7M20 3v4h-4M19.5 15a8 8 0 0 1-13 4L4 17m0 4v-4h4"/><path d="m9 10 3-2 3 2v5l-3 2-3-2Z"/>',
  care:'<path d="m5 7 12-3 3 13-12 3Z"/><path d="m5 7 4 3 8-2M8 20l1-10"/><path d="M4 3v3M2.5 4.5h3M20 8v3m-1.5-1.5h3"/>',
  exit:'<path d="M6 4h12a2 2 0 0 1 2 2v8M4 10V6a2 2 0 0 1 2-2M8 2v4m8-4v4M4 9h16"/><path d="M11 12v5m-2-4 2-1M19 15a4 4 0 1 1-5.5 1M13 13v3h3"/>',
  bag:'<path d="M5 7h14l1 14H4ZM9 8V6a3 3 0 0 1 6 0v2"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  arrow:'<path d="m9 5 7 7-7 7"/>',
  check:'<path d="m5 12 4 4L19 6"/>'
 };
 return '<svg class="pdp-line-icon '+cls+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(shapes[name]||shapes.arrow)+'</svg>';
}

function pdpSceneOrder(){
 const p=current();
 const first=p.id==='car'?'travel':p.id==='stroller'?'out':['cot','storage','swing','sundvik','solgul','crib'].includes(p.id)?'rest':'play';
 return [...pdpScenes].sort((a,b)=>(a.id===first?-1:b.id===first?1:0));
}
function pdpLifestyle(){
 const scenes=pdpSceneOrder();
 return `<section class="pdp-lifestyle" aria-labelledby="pdp-lifestyle-title"><div class="pdp-lifestyle-heading"><h2 id="pdp-lifestyle-title">Explore little spaces</h2><p>See a scene you like? Explore what’s in it.</p></div><div class="pdp-lifestyle-track" tabindex="0" role="region" aria-label="Lifestyle scenes">${scenes.map((scene,i)=>`<article class="pdp-scene-card" aria-label="${i+1} of ${scenes.length}: ${scene.tag}"><div class="pdp-scene-photo"><img src="../../shared/${scene.image}" alt="${scene.alt}" loading="lazy">${scene.spots.map(spot=>`<button type="button" class="pdp-scene-hotspot" style="--spot-x:${Math.max(7,Math.min(93,(spot.x-12.5)/.75)).toFixed(2)}%;--spot-y:${spot.y}%" data-scene-open="${scene.id}" data-scene-focus="${spot.id}" aria-label="Explore ${products.find(p=>p.id===spot.id).name}"><span></span></button>`).join('')}</div></article>`).join('')}</div><div class="pdp-scene-pagination" role="group" aria-label="Choose a lifestyle scene">${scenes.map((scene,i)=>`<button type="button" data-scene-index="${i}" aria-label="Show ${scene.tag}" aria-pressed="${i===0}"><span></span></button>`).join('')}</div></section>`;
}
let pdpSceneBackground=null;
function pdpLockSceneBackground(){
 if(pdpSceneBackground)return;
 const page=document.querySelector('#screen'),phone=document.querySelector('.phone');
 pdpSceneBackground={page,phone,route:location.hash,y:page.scrollTop,phoneY:phone.scrollTop,inert:page.inert};
 page.classList.add('pdp-scene-background-locked');page.inert=true;
}
function pdpRestoreSceneBackground(){
 if(!pdpSceneBackground)return;
 const saved=pdpSceneBackground;pdpSceneBackground=null;
 saved.page.classList.remove('pdp-scene-background-locked');saved.page.inert=saved.inert;
 if(location.hash===saved.route){saved.page.scrollTop=saved.y;saved.phone.scrollTop=saved.phoneY;}
}
new MutationObserver(()=>{
 const overlay=document.querySelector('#overlay');
 if(pdpSceneBackground&&!overlay.querySelector('.pdp-scene-dialog'))pdpRestoreSceneBackground();
}).observe(document.querySelector('#overlay')||document.createElement('div'),{childList:true});
function pdpOpenScene(sceneId,focusId){
 const scene=pdpScenes.find(scene=>scene.id===sceneId);if(!scene)return;
 const ids=[...scene.products].sort((a,b)=>a===focusId?-1:b===focusId?1:0);
 pdpLockSceneBackground();
 showModal(`<div class="pdp-scene-sheet"><header><h2 id="pdp-scene-dialog-title">Explore this scene</h2></header><div class="pdp-scene-products">${ids.map(id=>{const p=products.find(p=>p.id===id);return `<article class="pdp-scene-product"><button type="button" class="pdp-scene-product-image" data-go="product/${id}" aria-label="View ${p.name}">${img(p.images[0],'',p.name)}</button><div class="pdp-scene-product-copy"><button type="button" class="pdp-scene-product-name" data-go="product/${id}">${p.name}</button><small>Monthly rent</small><strong>₹${p.price}<em>/mo</em></strong><button type="button" class="red pdp-scene-add" data-scene-add="${id}" aria-label="Add ${p.name} to mock cart">ADD TO CART</button></div></article>`}).join('')}</div></div>`,'pdp-scene-dialog');
 const dialog=document.querySelector('#overlay .pdp-scene-dialog');
 dialog.setAttribute('aria-labelledby','pdp-scene-dialog-title');
 const saved=pdpSceneBackground;if(saved&&location.hash===saved.route){saved.page.scrollTop=saved.y;saved.phone.scrollTop=saved.phoneY;}
}
function pdpMoveScene(index){
 const track=document.querySelector('.pdp-lifestyle-track');if(!track)return;
 const cards=track.querySelectorAll('.pdp-scene-card');index=Math.max(0,Math.min(cards.length-1,index));
 track.scrollTo({left:cards[index].offsetLeft-cards[0].offsetLeft,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
}
document.addEventListener('click',event=>{
 const button=event.target.closest('button');if(!button)return;
 if(button.dataset.sceneOpen){event.preventDefault();event.stopImmediatePropagation();pdpOpenScene(button.dataset.sceneOpen,button.dataset.sceneFocus);return;}
 if(button.dataset.sceneAdd){
  event.preventDefault();event.stopImmediatePropagation();
  const track=document.querySelector('.pdp-lifestyle-track'),x=track?track.scrollLeft:0;
  const y=document.querySelector('#screen').scrollTop;
  add(button.dataset.sceneAdd);
  const newTrack=document.querySelector('.pdp-lifestyle-track');if(newTrack)newTrack.scrollLeft=x;
  document.querySelector('#screen').scrollTop=y;
  button.textContent='ADDED ✓';button.setAttribute('aria-label','Added to mock cart');button.disabled=true;return;
 }
 if(button.dataset.sceneIndex!==undefined){event.preventDefault();event.stopImmediatePropagation();pdpMoveScene(+button.dataset.sceneIndex);}
},true);
document.addEventListener('scroll',event=>{
 const track=event.target;if(!(track instanceof Element)||!track.matches('.pdp-lifestyle-track'))return;
 const width=track.querySelector('.pdp-scene-card').getBoundingClientRect().width+12;
 const index=Math.round(track.scrollLeft/width);
 document.querySelectorAll('[data-scene-index]').forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.sceneIndex)===index)));
},true);
