const $=s=>document.querySelector(s),root=$('#root');
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DEF='Semoga sukacita dan damai Natal memenuhi setiap langkahmu dengan kasih dan kesehatan. Tuhan memberkati selalu.';
const tree=(x,s)=>`<g transform="translate(${x} 58) scale(${s})"><rect x="-3" y="-8" width="6" height="8" fill="#7a4a2a"/><polygon points="0,-56 16,-30 -16,-30" fill="#2a9d62"/><polygon points="0,-42 20,-14 -20,-14" fill="#1f8a55"/><polygon points="0,-30 24,-6 -24,-6" fill="#1b7a4b"/><circle cx="-6" cy="-20" r="2" fill="#e0b457"/><circle cx="8" cy="-12" r="2" fill="#a3283c"/></g>`;
const gift=(x,c,w)=>`<g transform="translate(${x} 58)"><rect y="-${w}" width="${w}" height="${w}" fill="${c}"/><rect x="${w/2-2}" y="-${w}" width="4" height="${w}" fill="#e0b457"/></g>`;
const flake=(x,y,r)=>`<g transform="translate(${x} ${y})" stroke="#fff" stroke-width="1.8" stroke-linecap="round">${[0,60,120].map(a=>`<line x1="0" y1="-${r}" x2="0" y2="${r}" transform="rotate(${a})"/>`).join('')}</g>`;
const star=(x,y,r,c)=>{let p='';for(let k=0;k<10;k++){const a=Math.PI*k/5-Math.PI/2,d=k%2?r*.45:r;p+=(x+Math.cos(a)*d).toFixed(1)+','+(y+Math.sin(a)*d).toFixed(1)+' '}return `<polygon points="${p}" fill="${c}"/>`};
const bx=(x,y,w,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${w}" rx="2" fill="${c}"/><rect x="${x+w/2-2}" y="${y}" width="4" height="${w}" fill="#f1b53d"/><rect x="${x}" y="${y+w*.3}" width="${w}" height="4" fill="#f1b53d" opacity=".9"/>`;
const DECO=`<svg class="deco" viewBox="0 0 340 130" aria-hidden="true">
<rect x="293" y="116" width="8" height="14" fill="#7a4a2a"/>
<polygon points="297,30 322,62 272,62" fill="#46b160"/><polygon points="297,46 328,88 266,88" fill="#3aa055"/><polygon points="297,64 334,114 260,114" fill="#2f8f4a"/>
<path d="M276 62 Q297 70 318 62 M270 88 Q297 98 324 88 M264 114 Q297 124 330 114" stroke="#f1c75b" stroke-width="2" fill="none"/>
<circle cx="286" cy="76" r="4.5" fill="#d92b2b"/><circle cx="312" cy="100" r="4.5" fill="#f1c75b"/><circle cx="278" cy="102" r="4.5" fill="#3f9d5a" stroke="#fff" stroke-width=".6"/>
${star(297,24,13,'#f6c342')}
${bx(14,106,24,'#f2f2f2')}${bx(40,98,32,'#2f6db5')}${bx(74,108,22,'#f1a73a')}
<path d="M114 124 Q118 100 156 100 Q194 100 198 124 L198 130 L114 130Z" fill="#d81f26"/>
<path d="M118 56 Q118 10 158 10 Q196 10 194 56Z" fill="#d81f26"/>
<rect x="112" y="46" width="86" height="17" rx="8.5" fill="#f2f5f8"/><circle cx="198" cy="22" r="9" fill="#f2f5f8"/>
<ellipse cx="155" cy="68" rx="30" ry="12" fill="#fbd3c4"/>
<path d="M122 66 Q114 106 155 118 Q196 106 188 66 Q172 82 155 78 Q138 82 122 66Z" fill="#f2f5f8"/>
<ellipse cx="144" cy="76" rx="13" ry="8" fill="#fff"/><ellipse cx="166" cy="76" rx="13" ry="8" fill="#fff"/>
<circle cx="155" cy="68" r="6.5" fill="#e53030"/><circle cx="134" cy="69" r="6" fill="#f4a0a0" opacity=".85"/><circle cx="176" cy="69" r="6" fill="#f4a0a0" opacity=".85"/>
<path d="M136 60 q6 -6 12 0 M162 60 q6 -6 12 0" stroke="#2a1a1a" stroke-width="2.6" fill="none" stroke-linecap="round"/>
<circle cx="129" cy="118" r="10" fill="#3a3a3a"/><circle cx="181" cy="118" r="10" fill="#3a3a3a"/>
<rect x="132" y="108" width="46" height="22" rx="2" fill="#c41e2a"/><rect x="153" y="108" width="4" height="22" fill="#f1b53d"/>
<ellipse cx="143" cy="104" rx="11" ry="5" fill="#3d9b4f" transform="rotate(-25 143 104)"/><ellipse cx="167" cy="104" rx="11" ry="5" fill="#3d9b4f" transform="rotate(25 167 104)"/>
<circle cx="150" cy="102" r="3.6" fill="#d92b2b"/><circle cx="158" cy="102" r="3.6" fill="#d92b2b"/><circle cx="154" cy="97" r="3.6" fill="#d92b2b"/>
</svg>`;
const HANG=`<svg class="hang" viewBox="0 0 170 90" aria-hidden="true"><g stroke="#f6c342" stroke-width="1.2"><line x1="40" y1="0" x2="40" y2="30"/><line x1="105" y1="0" x2="105" y2="52"/><line x1="148" y1="0" x2="148" y2="22"/></g>${star(40,36,8,'#f6c342')}${star(105,60,11,'#f6c342')}${star(148,28,7,'#f6c342')}${flake(14,18,7)}</svg>`;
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
  return `<div class="card">${HANG}<div class="bd"><h1>Selamat<br>Hari Natal</h1><div class="orn"><i></i><div class="ring"><div class="ph">${p}</div></div>${dots}</div><h2>${esc(c.name||'Nama Penerima')}</h2><p class="msg">${esc(c.message||DEF)}</p>${DECO}</div></div>`;
}
/* Musik: file natal.mp3 (letakkan di folder yang sama dengan index.html) */
let AUDIO=null,musicOn=false;
function au(){if(!AUDIO){AUDIO=new Audio('natal.mp3');AUDIO.loop=false;AUDIO.volume=.8;AUDIO.preload='auto';AUDIO.addEventListener('ended',()=>{musicOn=false;muBtn();endSlides()})}return AUDIO}
function startMusic(){musicOn=true;au().play().then(muBtn,()=>{musicOn=false;muBtn()})}
function stopMusic(){musicOn=false;if(AUDIO)AUDIO.pause()}
function muBtn(){const b=$('#mus');if(b)b.textContent=musicOn?'🔔':'🔇'}
