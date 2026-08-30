const intro=document.querySelector('#intro'), show=document.querySelector('#show'), ending=document.querySelector('#ending');
const music=document.querySelector('#music'), photo=document.querySelector('#photo'), caption=document.querySelector('#caption'), count=document.querySelector('#count'), progress=document.querySelector('#progress');
let media, index=0, timer, started=false;
const duration=8500;
async function load(){ media=await fetch('/api/media').then(r=>r.json()); music.src='/uploads/'+encodeURIComponent(media.song); }
function setSlide(i){ const p=media.photos[i]; photo.src='/uploads/'+encodeURIComponent(p.file); caption.textContent=p.caption; count.textContent=`Memory ${String(i+1).padStart(2,'0')} — ${String(media.photos.length).padStart(2,'0')}`; progress.style.width=`${((i+1)/media.photos.length)*100}%`; }
function next(){ clearTimeout(timer); index++; if(index>=media.photos.length){ finish(); return; } setSlide(index); timer=setTimeout(next,duration); }
function finish(){ show.classList.remove('active'); ending.classList.add('active'); progress.style.width='100%'; }
document.querySelector('#startBtn').onclick=async()=>{ if(!media) return; intro.classList.remove('active'); show.classList.add('active'); index=0; setSlide(index); try{await music.play()}catch(e){} started=true; timer=setTimeout(next,duration); };
document.querySelector('#nextBtn').onclick=next;
document.querySelector('#replayBtn').onclick=()=>{ ending.classList.remove('active'); intro.classList.add('active'); music.currentTime=0; index=0; progress.style.width='0'; };
load().catch(()=>{caption.textContent='Memories are getting ready…'});
