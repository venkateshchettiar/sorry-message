const grid=document.getElementById('photoGrid');
const photos=[...grid.querySelectorAll('.photo')];
const dots=document.getElementById('galleryDots');
const currentLabel=document.createElement('span');
let current=0,playing=true,timer=null,startX=0,showingAll=false;
photos.forEach((photo,i)=>{
  const dot=document.createElement('button');
  dot.setAttribute('aria-label',`Show photo ${i+1}`);
  dot.addEventListener('click',()=>show(i,true));
  dots.append(dot);
  photo.querySelector('img').addEventListener('click',()=>openLightbox(i));
});
function show(index,reset=false){
  current=(index+photos.length)%photos.length;
  photos.forEach((p,i)=>p.classList.toggle('active',i===current));
  [...dots.children].forEach((d,i)=>d.classList.toggle('active',i===current));
  if(reset&&playing)startAuto();
}
function startAuto(){clearInterval(timer);if(playing&&!showingAll)timer=setInterval(()=>show(current+1),4200)}
function pauseAuto(){playing=false;clearInterval(timer);document.getElementById('autoplay').textContent='▶ Play slideshow'}
function resumeAuto(){playing=true;document.getElementById('autoplay').textContent='Ⅱ Pause slideshow';startAuto()}
document.getElementById('previous').onclick=()=>show(current-1,true);
document.getElementById('next').onclick=()=>show(current+1,true);
document.getElementById('autoplay').onclick=()=>playing?pauseAuto():resumeAuto();
document.getElementById('showAll').onclick=()=>{
  showingAll=!showingAll;grid.classList.toggle('show-all',showingAll);
  document.getElementById('showAll').textContent=showingAll?'Show slideshow ↗':'View all photos ▦';
  if(showingAll)clearInterval(timer);else startAuto();
};
grid.addEventListener('touchstart',e=>startX=e.changedTouches[0].screenX,{passive:true});
grid.addEventListener('touchend',e=>{const dx=e.changedTouches[0].screenX-startX;if(Math.abs(dx)>45&&!showingAll)show(current+(dx<0?1:-1),true)},{passive:true});
const lightbox=document.getElementById('lightbox');
function openLightbox(i){show(i,true);const img=photos[current].querySelector('img');document.getElementById('lightImage').src=img.src;document.getElementById('lightImage').alt=img.alt;document.getElementById('lightCaption').textContent=photos[current].querySelector('figcaption').textContent;lightbox.hidden=false;pauseAuto()}
function closeLightbox(){lightbox.hidden=true;document.getElementById('lightImage').src='';resumeAuto()}
document.getElementById('closeLightbox').onclick=closeLightbox;
document.getElementById('lightPrev').onclick=()=>openLightbox(current-1);
document.getElementById('lightNext').onclick=()=>openLightbox(current+1);
lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox()});
document.addEventListener('keydown',e=>{if(lightbox.hidden)return;if(e.key==='Escape')closeLightbox();if(e.key==='ArrowRight')openLightbox(current+1);if(e.key==='ArrowLeft')openLightbox(current-1)});
show(0);startAuto();
