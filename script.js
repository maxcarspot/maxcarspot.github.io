const photos = [
  {file:'_DSC1465.jpg',title:'Bugatti — deux générations',category:'supercars',wide:true,position:'50% 62%',alt:'Deux Bugatti bleues exposées côte à côte'},
  {file:'_DSC1272.jpg',title:'Rosso Ferrari',category:'details',position:'50% 54%',alt:'Cheval cabré chromé sur carrosserie rouge Ferrari'},
  {file:'_DSC1318.jpg',title:'Bugatti Chiron',category:'supercars',position:'50% 55%',alt:'Bugatti Chiron blanche et bleue de face'},
  {file:'_DSC1190.webp',title:'Scuderia Ferrari',category:'details',position:'50% 57%',alt:'Écusson Ferrari jaune sur carrosserie bleu métallisé'},
  {file:'_DSC0434.webp',title:'Porsche GT3 — en course',category:'motorsport',wide:true,position:'50% 55%',alt:'Porsche de compétition sur une route bordée de verdure'},
  {file:'_DSC2100.webp',title:'Lamborghini Gallardo',category:'supercars',position:'50% 60%',alt:'Lamborghini Gallardo Spyder noire sur une route'},
  {file:'_DSC0617.webp',title:'Ferrari F355',category:'supercars',position:'50% 61%',alt:'Ferrari F355 jaune photographiée de face'},
  {file:'_DSC2046.webp',title:'Bugatti — héritage',category:'details',position:'50% 62%',alt:'Calandre et emblème rouge de Bugatti ancienne'},
  {file:'_DSC0958.jpg',title:'Lamborghini Huracán',category:'supercars',wide:true,position:'50% 57%',alt:'Lamborghini Huracán violette en rassemblement automobile'},
  {file:'_DSC1408.jpg',title:'Formule 1 — légendes',category:'motorsport',position:'50% 53%',alt:'Monoplaces Renault et McLaren de Formule 1 exposées'},
  {file:'_DSC1543.webp',title:'Ferrari 12Cilindri',category:'supercars',position:'50% 63%',alt:'Ferrari 12Cilindri blanche stationnée dans une rue'},
  {file:'_DSC2240.webp',title:'Porsche — après la course',category:'motorsport',position:'50% 63%',alt:'Porsche de rallye noire et jaune dans un parc de nuit'},
  {file:'_DSC1163.webp',title:'Toyota Supra — cockpit',category:'details',position:'50% 54%',alt:'Volant et intérieur sombre de Toyota Supra'},
  {file:'_DSC2243.webp',title:'BMW M4',category:'supercars',position:'50% 60%',alt:'BMW M4 noire face à un ciel couvert'}
];
const categoryLabels={supercars:'Supercars',motorsport:'Motorsport',details:'Détails'};
const gallery=document.getElementById('gallery');
const galleryCount=document.getElementById('gallery-count');
let currentFilter='all', activePhotos=photos, activeIndex=0, previousFocus=null;
const dialog=document.getElementById('lightbox'), viewerImage=document.getElementById('viewer-image'), viewerTitle=document.getElementById('viewer-title'), viewerCount=document.getElementById('viewer-count');
function renderGallery(){
 activePhotos=photos.filter(photo=>currentFilter==='all'||photo.category===currentFilter);
 galleryCount.textContent=activePhotos.length+' '+(activePhotos.length===1?'photo':'photos');
 gallery.replaceChildren(...activePhotos.map((photo,index)=>{
  const button=document.createElement('button');button.type='button';button.className='photo'+(photo.wide?' wide':'');button.style.setProperty('--pos',photo.position);button.setAttribute('aria-label','Agrandir : '+photo.title);
  const img=document.createElement('img');img.src='media/'+photo.file;img.alt=photo.alt;img.loading='lazy';img.decoding='async';
  const cap=document.createElement('span');cap.className='photo-caption';const text=document.createElement('span');const title=document.createElement('strong');title.textContent=photo.title;const sub=document.createElement('small');sub.textContent=categoryLabels[photo.category];text.append(title,sub);const expand=document.createElement('span');expand.className='expand';expand.setAttribute('aria-hidden','true');expand.textContent='+';cap.append(text,expand);button.append(img,cap);button.addEventListener('click',()=>openImage(index));return button;
 }));
}
function showImage(){
 const p=activePhotos[activeIndex];viewerImage.src='media/'+p.file;viewerImage.alt=p.alt;viewerTitle.textContent=p.title;viewerCount.textContent=(activeIndex+1)+' / '+activePhotos.length;
}
function openImage(index){previousFocus=document.activeElement;activeIndex=index;showImage();dialog.showModal();document.body.classList.add('modal-open');document.getElementById('viewer-close').focus();}
function step(direction){activeIndex=(activeIndex+direction+activePhotos.length)%activePhotos.length;showImage();}
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{currentFilter=button.dataset.filter;document.querySelectorAll('.filter').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});renderGallery();}));
document.getElementById('viewer-prev').addEventListener('click',()=>step(-1));
document.getElementById('viewer-next').addEventListener('click',()=>step(1));
document.getElementById('viewer-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');previousFocus?.focus();});
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}if(e.key==='ArrowRight'){e.preventDefault();step(1)}});
let touchX=0;viewerImage.addEventListener('touchstart',e=>touchX=e.changedTouches[0].screenX,{passive:true});viewerImage.addEventListener('touchend',e=>{const delta=e.changedTouches[0].screenX-touchX;if(Math.abs(delta)>50)step(delta>0?-1:1)},{passive:true});
document.getElementById('play-film').addEventListener('click',()=>{const player=document.getElementById('film-player');player.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});player.play().catch(()=>player.focus());});
const socialDescriptions=['Photographies & carspotting','Montages & vidéos courtes','Films automobiles'];
document.querySelectorAll('.hero-socials a').forEach((a,i)=>{const card=a.cloneNode(true);card.className='social-card';const title=card.querySelector('span:last-child');const name=title.textContent;title.replaceChildren();const strong=document.createElement('strong');strong.textContent=name;const small=document.createElement('small');small.textContent=socialDescriptions[i];title.append(strong,small);document.getElementById('social-grid').append(card);});
renderGallery();
