/* Slide 10: supplied Mammut gallery sequence, scoped to this entry file. */
function galleryImageSource(name){return A+name+(/\.(?:png|webp|jpg|jpeg)$/i.test(name)?'':name.startsWith('category-')||name.startsWith('home-')||name.startsWith('store-')||name==='chair-0'||name==='car-0'?'.webp':'.webp');}
function img(name,cls='',alt=''){return `<img class="${cls}" src="${galleryImageSource(name)}" alt="${alt}" ${cls==='gallery-asset'?'':'loading="lazy"'}>`;}
products.find(p=>p.id==='chair').images=['chair-0','mammut-gallery-use.webp','mammut-gallery-detail.webp','mammut-gallery-features.webp','mammut-gallery-dimensions.webp'];
render();
