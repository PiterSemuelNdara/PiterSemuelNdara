const $=s=>document.querySelector(s),root=$('#root');
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DEF='Semoga sukacita dan damai Natal memenuhi setiap langkahmu dengan kasih dan kesehatan. Tuhan memberkati selalu.';
const tree=(x,s)=>`<g transform="translate(${x} 58) scale(${s})"><rect x="-3" y="-8" width="6" height="8" fill="#7a4a2a"/><polygon points="0,-56 16,-30 -16,-30" fill="#2a9d62"/><polygon points="0,-42 20,-14 -20,-14" fill="#1f8a55"/><polygon points="0,-30 24,-6 -24,-6" fill="#1b7a4b"/><circle cx="-6" cy="-20" r="2" fill="#e0b457"/><circle cx="8" cy="-12" r="2" fill="#a3283c"/></g>`;
const gift=(x,c,w)=>`<g transform="translate(${x} 58)"><rect y="-${w}" width="${w}" height="${w}" fill="${c}"/><rect x="${w/2-2}" y="-${w}" width="4" height="${w}" fill="#e0b457"/></g>`;
const DECO=`<svg class="deco" viewBox="0 0 340 62" aria-hidden="true">${tree(24,1)}${tree(66,.7)}${gift(98,'#a3283c',26)}${gift(132,'#2f6db5',32)}${gift(174,'#eba03a',28)}${gift(210,'#8e3a9d',24)}${tree(262,.7)}${tree(312,1)}</svg>`;
const SIL='<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#245240"/><circle cx="50" cy="36" r="16" fill="#e0b457"/><path d="M20 100a30 30 0 0 1 60 0z" fill="#e0b457"/></svg>';
const photoList=c=>(c.photos&&c.photos.length?c.photos:(c.photo?[c.photo]:[])).filter(p=>typeof p==='string'&&p.startsWith('data:image/'));
function endSlides(){clearInterval(window.__sl);if(window.__go)window.__go(0)}
function startSlides(){
  clearInterval(window.__sl);
  const ph=document.querySelector('.ph'),im=ph?[...ph.querySelectorAll('img')]:[];
  if(im.length<2)return;
  const dots=[...document.querySelectorAll('.dots span')];let i=Math.max(0,im.findIndex(x=>x.classList.contains('on')));
  const go=n=>{im[i].classList.remove('on');if(dots[i])dots[i].classList.remove('on');i=(n+im.length)%im.length;im[i].classList.add('on');if(dots[i])dots[i].classList.add('on')};
  window.__go=go;ph.onclick=()=>go(i+1);
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)window.__sl=setInterval(()=>go(i+1),3000);
}
function cardHTML(c){
  const L=photoList(c),p=L.length?L.map((s,i)=>`<img class="${i?'':'on'}" src="${s}" alt="">`).join(''):SIL,dots=L.length>1?`<div class="dots">${L.map((s,i)=>`<span class="${i?'':'on'}"></span>`).join('')}</div>`:'';
  return `<div class="card"><div class="bd"><h1>Selamat Natal</h1><div class="orn"><i></i><div class="ring"><div class="ph">${p}</div></div>${dots}</div><h2>${esc(c.name||'Nama Penerima')}</h2><p class="msg">${esc(c.message||DEF)}</p>${DECO}</div></div>`;
}
/* Musik: file natal.mp3 (letakkan di folder yang sama dengan index.html) */
let AUDIO=null,musicOn=false;
function au(){if(!AUDIO){AUDIO=new Audio('natal.mp3');AUDIO.loop=false;AUDIO.volume=.8;AUDIO.preload='auto';AUDIO.addEventListener('ended',()=>{musicOn=false;muBtn();endSlides()})}return AUDIO}
function startMusic(){musicOn=true;au().play().then(muBtn,()=>{musicOn=false;muBtn()})}
function stopMusic(){musicOn=false;if(AUDIO)AUDIO.pause()}
function muBtn(){const b=$('#mus');if(b)b.textContent=musicOn?'🔔':'🔇'}
