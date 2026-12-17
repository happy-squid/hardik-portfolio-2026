/* C: continuous vector morph; the same paths form both icons. */
const babyPillSelector='.catalogue .pill-row .pill[data-go="baby"]';
let strollerSelected=false;
let babyCategorySelected=false;
function applyCategorySelection(){document.querySelectorAll('.catalogue .pill-row .pill').forEach(pill=>{pill.classList.toggle('active',babyCategorySelected?pill.matches(babyPillSelector):pill.dataset.info==='Appliances');});}
const iconNS='http://www.w3.org/2000/svg';
const morphParts=[
 {id:'left-head-to-canopy',delay:35,from:[6.5,.55,3.9,.55,2.1,2.3,1.7,4.9,.2,5,.2,7.6,1.8,7.6],to:[2,6.2,2,3.6,4,1.4,6.3,1.4,6.3,1.4,6.3,4.1,6.3,6.2]},
 {id:'right-head-to-handle',delay:80,from:[6.5,.55,9.1,.55,10.9,2.3,11.3,4.9,12.8,5,12.8,7.6,11.2,7.6],to:[8.3,6.2,8.8,4.8,9.2,3.4,9.8,1.9,10.3,1.9,10.8,1.9,11.4,1.9]},
 {id:'face-to-basket',delay:0,from:[1.8,7.6,2.5,9.3,4.5,10.8,6.5,10.8,8.5,10.8,10.5,9.3,11.2,7.6],to:[2,6.2,2.1,8,3.6,9.3,5.2,9.3,6.9,9.3,8.2,8,8.3,6.2]},
 {id:'curl-to-rim',delay:100,from:[6.5,.55,4.3,.55,4.3,3.8,6.5,3.8,7.4,3.8,8,3.3,8.1,2.5],to:[2,6.2,3.1,6.2,4.1,6.2,5.2,6.2,6.2,6.2,7.2,6.2,8.3,6.2]},
 {id:'smile-to-axle',delay:65,from:[5.25,8.6,5.6,9.1,7.4,9.1,7.75,8.6],to:[3.5,10.4,4.8,10.4,6.8,10.4,8.5,10.4]},
 {id:'left-body-to-strut',delay:40,from:[3.9,10.2,3,10.9,2.8,11.6,2.7,12.4],to:[4.3,9.2,4,9.6,3.7,10,3.5,10.4]},
 {id:'right-body-to-strut',delay:60,from:[9.1,10.2,10,10.9,10.2,11.6,10.3,12.4],to:[6.5,9.1,7.3,9.4,8,9.9,8.5,10.4]}
];
const eyeParts=[{from:[5.145,6.23,.813],to:[3.5,11.4,.9]},{from:[7.854,6.23,.813],to:[8.5,11.4,.9]}];
const clamp=t=>Math.min(1,Math.max(0,t));
const ease=t=>{t=clamp(t);return t*t*t*(t*(t*6-15)+10)};
const mix=(a,b,t)=>a+(b-a)*t;
function pathD(values){return 'M'+values.slice(0,2).join(' ')+' C'+values.slice(2,8).join(' ')+(values.length>8?' C'+values.slice(8).join(' '):'')}
function makeMorphIcon(){
 const svg=document.createElementNS(iconNS,'svg');
 Object.entries({class:'rm-icon baby-stroller-morph',viewBox:'0 0 13 13',fill:'none',stroke:'currentColor','stroke-width':'1.083','stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true'}).forEach(([k,v])=>svg.setAttribute(k,v));
 morphParts.forEach(part=>{const path=document.createElementNS(iconNS,'path');path.dataset.part=part.id;svg.append(path)});
 eyeParts.forEach((_,i)=>{const circle=document.createElementNS(iconNS,'circle');circle.dataset.eye=i;svg.append(circle)});
 drawMorph(svg,strollerSelected?1:0);return svg;
}
function drawMorph(svg,progress,elapsed){
 const paths=svg.querySelectorAll('path');
 morphParts.forEach((part,i)=>{const t=elapsed===undefined?progress:ease((elapsed-part.delay)/780);paths[i].setAttribute('d',pathD(part.from.map((a,j)=>mix(a,part.to[j],t))))});
 const t=elapsed===undefined?progress:ease((elapsed-65)/780);
 svg.querySelectorAll('circle').forEach((circle,i)=>{const eye=eyeParts[i];circle.setAttribute('cx',mix(eye.from[0],eye.to[0],t));circle.setAttribute('cy',mix(eye.from[1],eye.to[1],t));circle.setAttribute('r',mix(eye.from[2],eye.to[2],t));circle.setAttribute('fill','currentColor');circle.setAttribute('fill-opacity',1-t);circle.setAttribute('stroke-width',mix(0,1.083,t))});
}
/* Both treatments share the same catalogue pill and preserve their own icon artwork. */
let transitionStyle='morph';
try{const saved=localStorage.getItem('baby-icon-transition-style');if(['morph','fade','slide'].includes(saved))transitionStyle=saved;}catch(_){}
const previousStroller='<svg class="rm-icon stroller-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10a8 8 0 0 1 8-8v8M3 10h12a6 6 0 0 1-12 0ZM15 10l3-7h3M7 16v2M13 15l2 3"/><circle cx="6.5" cy="20" r="1.5"/><circle cx="15.5" cy="20" r="1.5"/></svg>';
const transitionPanel=document.querySelector('.icon-transition-controls');
let transitionBusy=false;
function makeFadeIcon(){const template=document.createElement('template');template.innerHTML=strollerSelected?previousStroller:icon('baby');return template.content.firstElementChild;}
function installMorphIcon(force=false){
 const button=document.querySelector(babyPillSelector);if(!button||button.dataset.playing)return;
 if(!button.querySelector('.baby-pill-label')){const label=document.createElement('span');label.className='baby-pill-label';Array.from(button.childNodes).filter(node=>node.nodeType===3).forEach(node=>label.append(node));button.append(label);}
 const old=button.querySelector('.rm-icon');
 if(!old)return;
 if(force||old.dataset.transitionStyle!==transitionStyle||old.dataset.selected!==String(strollerSelected)){
  const svg=transitionStyle==='morph'?makeMorphIcon():makeFadeIcon();
  svg.dataset.transitionStyle=transitionStyle;svg.dataset.selected=String(strollerSelected);old.replaceWith(svg);
 }
 applyCategorySelection();
}
new MutationObserver(()=>installMorphIcon()).observe(document.querySelector('#screen')||document.createElement('div'),{childList:true});
function animateMorph(svg){
 return new Promise(resolve=>{let start;function frame(now){if(!svg.isConnected){resolve(false);return;}if(start===undefined)start=now;const elapsed=now-start;drawMorph(svg,0,elapsed);if(elapsed<900)requestAnimationFrame(frame);else{drawMorph(svg,1);resolve(true)}}requestAnimationFrame(frame)});
}
async function animateFade(logo){
 const stage=document.createElement('span');stage.className='baby-icon-transition';
 logo.replaceWith(stage);stage.append(logo);stage.insertAdjacentHTML('beforeend',previousStroller);
 const incoming=stage.querySelector('.stroller-icon');incoming.style.opacity='0';
 try{
 const outgoing=logo.animate([{opacity:1,transform:'rotate(0) scale(1)'},{opacity:0,transform:'rotate(-22deg) scale(.55)'}],{duration:270,easing:'ease-in',fill:'forwards'});
 const entering=incoming.animate([{opacity:0,transform:'rotate(16deg) scale(.6)'},{opacity:1,transform:'rotate(-5deg) scale(1.08)',offset:.72},{opacity:1,transform:'rotate(0) scale(1)'}],{duration:390,delay:150,easing:'ease-out',fill:'forwards'});
 await Promise.all([outgoing.finished,entering.finished]);
 return stage.isConnected;
 }finally{if(stage.isConnected){incoming.style.opacity='1';stage.replaceWith(incoming);}}
}
async function animateSlide(logo){
 const stage=document.createElement('span');stage.className='baby-icon-transition stroller-slide-stage';
 logo.replaceWith(stage);stage.append(logo);stage.insertAdjacentHTML('beforeend',previousStroller);
 const incoming=stage.querySelector('.stroller-icon');incoming.style.transform='translateX(-24px)';
 try{
 const exiting=logo.animate([{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale(.7)'}],{duration:130,easing:'ease-out',fill:'forwards'});
 const entering=incoming.animate([
  {transform:'translateX(-24px) rotate(0deg)',offset:0,easing:'linear'},
  {transform:'translateX(-2px) rotate(0deg)',offset:.45,easing:'cubic-bezier(.15,.65,.25,1)'},
  {transform:'translateX(1px) rotate(10deg)',offset:.72,easing:'cubic-bezier(.25,.1,.25,1)'},
  {transform:'translateX(0) rotate(-2deg)',offset:.86,easing:'ease-out'},
  {transform:'translateX(0) rotate(0deg)',offset:1}
 ],{duration:720,delay:30,fill:'forwards'});
 await Promise.all([exiting.finished,entering.finished]);return stage.isConnected;
 }finally{if(stage.isConnected){incoming.getAnimations().forEach(a=>a.cancel());incoming.style.transform='';stage.replaceWith(incoming);}}
}
function animateLabelLetters(label){
 if(!label.querySelector('.baby-letter')){
  const text=label.textContent.trim();label.textContent='';label.setAttribute('aria-label',text);
  for(const character of text){const letter=document.createElement('span');letter.className='baby-letter';letter.setAttribute('aria-hidden','true');letter.textContent=character===' '?'\u00a0':character;label.append(letter);}
 }
 const palette=['#6386a8','#639582','#b08b49','#9b79ab','#bf785f'];
 let index=0;const animations=[];
 label.querySelectorAll('.baby-letter').forEach(letter=>{
  if(letter.textContent==='\u00a0')return;
  const colour=palette[index%palette.length];const tilt=index%2?-4:4;
  animations.push(letter.animate([
   {transform:'translateY(0) rotate(0deg)',color:'#222222',offset:0},
   {transform:'translateY(1px) rotate(0deg)',color:colour,offset:.14},
   {transform:'translateY(-3.5px) rotate('+tilt+'deg)',color:colour,offset:.4},
   {transform:'translateY(.6px) rotate(0deg)',color:colour,offset:.7},
   {transform:'translateY(0) rotate(0deg)',color:'#dc241b',offset:1}
  ],{duration:540,delay:index*30,easing:'ease-in-out',fill:'backwards'}));index++;
 });
 return Promise.all(animations.map(animation=>animation.finished));
}
function updateTransitionPanel(){
 transitionPanel.querySelectorAll('[data-icon-style]').forEach(button=>{button.setAttribute('aria-pressed',String(button.dataset.iconStyle===transitionStyle));button.disabled=transitionBusy;});
 transitionPanel.querySelector('.icon-replay').disabled=transitionBusy;
 transitionPanel.querySelector('.icon-current-style').textContent=({morph:'Line morph',fade:'Fade & pop',slide:'Slide from left'})[transitionStyle];
 transitionPanel.querySelector('.icon-style-description').textContent=({morph:'The same lines reshape continuously. Eyes travel into wheels.',fade:'The original baby icon fades out as the stroller rotates and pops in.',slide:'The baby quickly shrinks away. The stroller rolls in, brakes with a rightward tilt and settles as colourful letters hop back to red.'})[transitionStyle];
}
document.addEventListener('click',async event=>{
 const button=event.target.closest(babyPillSelector);if(!button)return;
 event.preventDefault();event.stopImmediatePropagation();if(transitionBusy||button.dataset.playing)return;
 installMorphIcon();const svg=button.querySelector('.rm-icon');if(!svg)return;
 document.querySelectorAll('.catalogue .pill-row .pill').forEach(p=>p.classList.remove('active'));
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('deck-reduced')){babyCategorySelected=true;strollerSelected=true;installMorphIcon(true);return;}
 button.dataset.playing='true';transitionBusy=true;updateTransitionPanel();
 const mode=transitionStyle;
 const colorFeedback=button.animate([{color:'#222222',borderColor:'#c6c6c6'},{color:'#dc241b',borderColor:'#dc241b'}],{duration:mode==='morph'?900:mode==='slide'?750:540,fill:'forwards',easing:'ease-out'});
 try{
 const label=button.querySelector('.baby-pill-label');
 const feedback=animateLabelLetters(label);
 if(!strollerSelected){const completed=mode==='morph'?await animateMorph(svg):mode==='slide'?await animateSlide(svg):await animateFade(svg);if(completed)strollerSelected=true;}
 else{await svg.animate([{transform:'translateX(0)'},{transform:'translateX(1px)',offset:.4},{transform:'translateX(0)'}],{duration:350,easing:'ease-in-out'}).finished;}
 await feedback;
 }catch(_){/* Navigation can remove an element during its animation. */}
 finally{colorFeedback.cancel();delete button.dataset.playing;transitionBusy=false;babyCategorySelected=true;installMorphIcon(true);applyCategorySelection();updateTransitionPanel();}
},true);
function resetIcon(){strollerSelected=false;babyCategorySelected=false;installMorphIcon(true);applyCategorySelection();}
transitionPanel.addEventListener('click',event=>{
 if(transitionBusy)return;
 const option=event.target.closest('[data-icon-style]');
 if(option){transitionStyle=option.dataset.iconStyle;try{localStorage.setItem('baby-icon-transition-style',transitionStyle);}catch(_){}resetIcon();updateTransitionPanel();return;}
 if(event.target.closest('.icon-replay')){if(state.route!=='catalogue')go('catalogue');resetIcon();requestAnimationFrame(()=>{installMorphIcon(true);document.querySelector(babyPillSelector)?.click();});}
});
document.querySelector('#reset').addEventListener('click',resetIcon);
updateTransitionPanel();installMorphIcon();
if(matchMedia('(max-width:1180px)').matches)transitionPanel.querySelector('details').open=false;
if(!location.hash)go('catalogue');
