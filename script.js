const viewer=document.getElementById('viewer');
const viewerImage=document.getElementById('viewerImage');
const viewerCaption=document.getElementById('viewerCaption');
document.querySelectorAll('.photo-button').forEach(button=>{
  button.addEventListener('click',()=>{
    const image=button.querySelector('img');
    viewerImage.src=button.dataset.photo;
    viewerImage.alt=image.alt;
    viewerCaption.textContent=button.dataset.caption;
    viewer.hidden=false;
    document.body.style.overflow='hidden';
  });
});
function closeViewer(){
  viewer.hidden=true;
  viewerImage.src='';
  document.body.style.overflow='';
}
document.getElementById('viewerClose').addEventListener('click',closeViewer);
viewer.addEventListener('click',event=>{if(event.target===viewer)closeViewer()});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!viewer.hidden)closeViewer()});
document.getElementById('hugButton').addEventListener('click',()=>{
  const reveal=document.getElementById('hugReveal');
  reveal.hidden=!reveal.hidden;
  document.getElementById('hugButton').textContent=reveal.hidden?'A little virtual hug? 🧸':'Sending you a warm hug 💗';
});
