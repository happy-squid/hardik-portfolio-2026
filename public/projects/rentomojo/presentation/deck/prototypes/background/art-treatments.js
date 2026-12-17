/* Background art controls live outside the shopping interface. */
(()=>{
 const descriptions={original:'Quiet nursery mobile. Moon, star and rainbow swing independently.',crayon:'Wax-crayon grain, a sunny rainbow and a wandering kite. A warm, energetic childhood cue.',watercolour:'A sleepy little dragon on a cloud. Translucent paint and a slow breathing rhythm.',papercut:'A bunny on the moon, cut from layered paper. Tactile edges and a tiny hanging sway.'};
 const names={original:'Original mobile',crayon:'Crayon',watercolour:'Watercolour',papercut:'Paper cutout'};
 const panel=document.querySelector('#art-direction-controls');
 let selected='watercolour',paused=false;
 try{const saved=localStorage.getItem('baby-art-treatment');if(saved in descriptions)selected=saved;}catch(_){}
 function apply(id){
  selected=id;document.body.dataset.art=id;
  panel.querySelectorAll('[data-art]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.art===id)));
  panel.querySelector('.art-description').textContent=descriptions[id];
  panel.querySelector('.art-current-name').textContent=names[id];
  try{localStorage.setItem('baby-art-treatment',id);}catch(_){}
 }
 panel.addEventListener('click',e=>{const option=e.target.closest('button[data-art]');if(option){apply(option.dataset.art);return;}if(e.target.closest('.art-motion-toggle')){paused=!paused;document.body.classList.toggle('art-motion-paused',paused);const b=panel.querySelector('.art-motion-toggle');b.setAttribute('aria-pressed',String(paused));b.textContent=paused?'Resume motion':'Pause motion';}});
 if(matchMedia('(max-width: 1180px)').matches)panel.querySelector('details').open=false;
 apply(selected);
})();
