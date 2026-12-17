/* Presentation adapter; only runs in copied prototypes with ?embed=1. */
(()=>{
if(new URLSearchParams(location.search).get('embed')!=='1'||!document.querySelector('#screen'))return;
const style=document.createElement('style');style.textContent=`html,body{width:402px!important;height:874px!important;min-height:0!important;margin:0!important;padding:0!important;overflow:hidden!important;background:#fff!important;display:block!important}.studio,.right-note,.icon-transition-controls,.bg-study-controls{display:none!important}.phone{width:402px!important;max-width:402px!important;height:874px!important;margin:0!important;box-shadow:none!important}.deck-paused *{animation-play-state:paused!important}.deck-reduced *{animation:none!important;transition:none!important;scroll-behavior:auto!important}`;if(new URLSearchParams(location.search).has('standalone'))style.textContent+=`html,body{height:180px!important;width:402px!important}.phone{height:180px!important;overflow:visible!important}#screen{height:180px!important;width:402px!important;overflow:visible!important;padding:0!important;background:white!important}#screen>*{display:none!important}#screen>.catalogue{display:block!important;padding:0!important;background:white!important;min-height:0!important}.catalogue>*{display:none!important}.catalogue>.pill-row{display:flex!important;width:402px!important;height:180px!important;align-items:center!important;justify-content:center!important;margin:0!important;padding:0!important;overflow:visible!important;position:static!important;background:white!important}.catalogue .pill-row>.pill{display:none!important}.catalogue .pill-row>.pill[data-go="baby"]{display:flex!important;transform:scale(2.5)!important;transform-origin:center!important;margin:0!important}#bottom,#chat,#overlay,.studio,.right-note,.icon-transition-controls{display:none!important}`;document.head.append(style);
let pendingIconTimer;
function chooseIcon(value){clearTimeout(pendingIconTimer);const apply=()=>{const option=document.querySelector(`[data-icon-style="${value}"]`);if(!option)return;if(option.disabled){pendingIconTimer=setTimeout(apply,60);return;}option.click();};apply();}
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
function motion(value){paused=value;document.body.classList.toggle('deck-paused',paused);document.querySelectorAll('video').forEach(v=>{v.muted=true;if(paused)v.pause();else v.play().catch(()=>{});});document.getAnimations().forEach(a=>paused?a.pause():a.play());}
function send(){parent.postMessage({type:'prototype-ready',route:location.hash},location.origin);}
function focusScenes(){const node=document.querySelector('.pdp-lifestyle'),sc=document.querySelector('#screen');if(node&&sc)sc.scrollTop+=node.getBoundingClientRect().top-sc.getBoundingClientRect().top-24;}
window.addEventListener('message',e=>{if(e.origin!==location.origin||e.source!==parent||e.data?.type!=='deck-command')return;const {action,value}=e.data;
if(action==='icon')chooseIcon(value);
if(action==='video'){const v=document.querySelector('video');if(v){const file=value==='claude'?'../../shared/claude-animation.mp4':'../../shared/baby-category-animation.mp4';if((v.currentSrc||v.querySelector('source')?.src||v.src)!==new URL(file,location.href).href){v.src=file;v.load();}v.muted=true;if(paused)v.pause();else v.play().catch(()=>{});}}
if(action==='background'){if(!document.querySelector('.catalogue'))location.hash='catalogue';document.querySelector(`button[data-study="${value}"]`)?.click();motion(paused);}
if(action==='motion')motion(value);
if(action==='scene'){const show=()=>{document.querySelector('#overlay .sheet-close')?.click();focusScenes();const id=['play','rest','out','travel'][Number(value)],order=typeof pdpSceneOrder==='function'?pdpSceneOrder():[];const index=order.findIndex(s=>s.id===id);document.querySelector(`[data-scene-index="${index<0?value:index}"]`)?.click();};if(!document.querySelector('.pdp-lifestyle')){location.hash='product/chair';setTimeout(show,200);}else show();}
if(action==='focus-scenes')focusScenes();
if(action==='pdp-top'){document.querySelector('#overlay .sheet-close')?.click();document.querySelector('#screen').scrollTop=0;}
if(action==='route')location.hash=value;
if(action==='reduced'){document.body.classList.toggle('deck-reduced',value);motion(value);}
});
function relayZoom(factor,x,y){parent.postMessage({type:'prototype-zoom',factor,x,y},location.origin);}
document.addEventListener('wheel',e=>{if(e.ctrlKey){e.preventDefault();relayZoom(Math.exp(-e.deltaY*.01),e.clientX,e.clientY)}},{passive:false,capture:true});
let gestureScale=1,pinchDistance=0;
document.addEventListener('gesturestart',e=>{e.preventDefault();gestureScale=1;},{passive:false});
document.addEventListener('gesturechange',e=>{e.preventDefault();relayZoom(e.scale/gestureScale,e.clientX,e.clientY);gestureScale=e.scale;},{passive:false});
document.addEventListener('touchstart',e=>{if(e.touches.length===2){e.preventDefault();pinchDistance=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);}},{passive:false});
document.addEventListener('touchmove',e=>{if(e.touches.length===2&&pinchDistance){e.preventDefault();const [a,b]=e.touches,d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);relayZoom(d/pinchDistance,(a.clientX+b.clientX)/2,(a.clientY+b.clientY)/2);pinchDistance=d;}},{passive:false});
document.addEventListener('touchend',()=>pinchDistance=0);
window.addEventListener('hashchange',()=>{setTimeout(()=>{motion(paused);send()},100)});
new MutationObserver(()=>{document.querySelectorAll('video').forEach(v=>{v.muted=true;if(paused)v.pause();});}).observe(document.querySelector('#screen'),{childList:true,subtree:true});
setTimeout(()=>{motion(paused);send()},180);
})();
