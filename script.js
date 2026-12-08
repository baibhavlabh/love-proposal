// Anniversary keepsake interactions. Edit the date and copy in index.html.
const counter = document.querySelector('#love-counter');
function updateCounter(){
  const start = new Date(`${counter.dataset.startDate}T00:00:00`);
  if(Number.isNaN(start.getTime())) return;
  let elapsed = Math.max(0, Date.now() - start.getTime());
  const units = {days:86400000,hours:3600000,minutes:60000,seconds:1000};
  for(const [name,size] of Object.entries(units)){
    const node = counter.querySelector(`[data-unit="${name}"]`);
    node.textContent = name === 'days' ? Math.floor(elapsed/size).toLocaleString() : String(Math.floor(elapsed/size)% (name==='hours'?24:60)).padStart(2,'0');
    elapsed %= size;
  }
}
updateCounter(); setInterval(updateCounter,1000);

document.querySelectorAll('.read-more').forEach(button=>button.addEventListener('click',()=>{
  const card=button.closest('.timeline-card'); const open=card.classList.toggle('expanded');
  button.firstChild.textContent=open?'A little less ':'A little more ';
}));
document.querySelectorAll('.love-note').forEach(note=>note.addEventListener('click',()=>note.classList.toggle('revealed')));
document.querySelector('#surprise-button').addEventListener('click',()=>{
  const message=document.querySelector('#surprise-message'); message.classList.toggle('visible');
  document.querySelector('#surprise-button').setAttribute('aria-expanded',String(message.classList.contains('visible')));
});
const lightbox=document.querySelector('#lightbox');
document.querySelectorAll('.gallery-item').forEach(item=>item.addEventListener('click',()=>{
  const image=item.querySelector('img'); lightbox.querySelector('img').src=image.src; lightbox.querySelector('img').alt=image.alt; lightbox.showModal();
}));
lightbox.querySelector('.lightbox-close').addEventListener('click',()=>lightbox.close());
lightbox.addEventListener('click',event=>{if(event.target===lightbox)lightbox.close()});
const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target)}
}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(element=>revealObserver.observe(element));
// Soft notes are synthesized locally; no audio file or third-party player is needed.
let audioContext=null,oscillators=[],gainNode=null,isPlaying=false;
const soundButton=document.querySelector('#sound-toggle');
soundButton.addEventListener('click',async()=>{
  const label=document.querySelector('#sound-label');
  if(!isPlaying){
    audioContext ||= new (window.AudioContext||window.webkitAudioContext)(); await audioContext.resume();
    gainNode=audioContext.createGain(); gainNode.gain.value=.018; gainNode.connect(audioContext.destination);
    [261.63,329.63,392].forEach((frequency,index)=>{const oscillator=audioContext.createOscillator();const voiceGain=audioContext.createGain();oscillator.type='sine';oscillator.frequency.value=frequency;voiceGain.gain.value=[.45,.28,.18][index];oscillator.connect(voiceGain);voiceGain.connect(gainNode);oscillator.start();oscillators.push(oscillator)});
    isPlaying=true;label.textContent='Pause the little tune';soundButton.classList.add('playing');
  }else{oscillators.forEach(oscillator=>oscillator.stop());oscillators=[];gainNode?.disconnect();isPlaying=false;label.textContent='A little soundtrack';soundButton.classList.remove('playing')}
});
// A tiny sprinkle of hearts when the page is clicked; reduced motion is respected by CSS.
document.addEventListener('click',event=>{
  if(event.target.closest('button,a,nav'))return;
  const heart=document.createElement('span');heart.className='floating-heart';heart.textContent=Math.random()>.5?'♡':'✦';heart.style.left=`${event.clientX}px`;heart.style.top=`${event.clientY}px`;document.body.append(heart);setTimeout(()=>heart.remove(),1200);
});
