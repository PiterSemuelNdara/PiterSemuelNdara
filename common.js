const $=s=>document.querySelector(s),root=$('#root');
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DEF='Semoga sukacita Natal dan berkat di hari ulang tahunmu membuat setiap langkahmu penuh damai, sehat, dan kasih. Tuhan memberkati selalu.';
const tree=(x,s)=>`<g transform="translate(${x} 58) scale(${s})"><rect x="-3" y="-8" width="6" height="8" fill="#7a4a2a"/><polygon points="0,-56 16,-30 -16,-30" fill="#2a9d62"/><polygon points="0,-42 20,-14 -20,-14" fill="#1f8a55"/><polygon points="0,-30 24,-6 -24,-6" fill="#1b7a4b"/><circle cx="-6" cy="-20" r="2" fill="#e0b457"/><circle cx="8" cy="-12" r="2" fill="#a3283c"/></g>`;
const gift=(x,c,w)=>`<g transform="translate(${x} 58)"><rect y="-${w}" width="${w}" height="${w}" fill="${c}"/><rect x="${w/2-2}" y="-${w}" width="4" height="${w}" fill="#e0b457"/></g>`;
const DECO=`<svg class="deco" viewBox="0 0 340 62" aria-hidden="true">${tree(24,1)}${tree(66,.7)}${gift(98,'#a3283c',26)}${gift(132,'#2f6db5',32)}${gift(174,'#eba03a',28)}${gift(210,'#8e3a9d',24)}${tree(262,.7)}${tree(312,1)}</svg>`;
const SIL='<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#245240"/><circle cx="50" cy="36" r="16" fill="#e0b457"/><path d="M20 100a30 30 0 0 1 60 0z" fill="#e0b457"/></svg>';
function cardHTML(c){
  const p=c.photo&&c.photo.startsWith('data:image/')?`<img src="${c.photo}" alt="">`:SIL;
  return `<div class="card"><div class="bd"><div class="sn">Selamat Natal</div><h1>&amp; Selamat Ulang Tahun</h1><div class="orn"><i></i><div class="ring"><div class="ph">${p}</div></div></div><h2>${esc(c.name||'Nama Penerima')}</h2><p class="msg">${esc(c.message||DEF)}</p>${DECO}</div></div>`;
}
/* Musik: Jingle Bells (domain publik), dibuat dengan Web Audio */
const NOTE={C4:261.63,D4:293.66,E4:329.63,F4:349.23,G4:392};
const TUNE=[['E4',1],['E4',1],['E4',2],['E4',1],['E4',1],['E4',2],['E4',1],['G4',1],['C4',1.5],['D4',.5],['E4',4],['F4',1],['F4',1],['F4',1.5],['F4',.5],['F4',1],['E4',1],['E4',1],['E4',.5],['E4',.5],['D4',1],['D4',1],['E4',1],['D4',1],['G4',4]];
let AC=null,master=null,musicOn=false,loopT=null;
function tone(f,t,d){const o=AC.createOscillator(),o2=AC.createOscillator(),g=AC.createGain();o.type='triangle';o2.type='sine';o.frequency.value=f;o2.frequency.value=f*2;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.22,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);o2.connect(g);g.connect(master);o.start(t);o2.start(t);o.stop(t+d+.05);o2.stop(t+d+.05)}
function playLoop(){if(!musicOn)return;const b=.42;let t=AC.currentTime+.1;TUNE.forEach(([n,l])=>{tone(NOTE[n],t,Math.max(l*b*.95,.3));t+=l*b});loopT=setTimeout(playLoop,(t-AC.currentTime+1.2)*1000)}
function startMusic(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume();master=AC.createGain();master.gain.value=.5;master.connect(AC.destination);musicOn=true;playLoop()}catch(e){musicOn=false}}
function stopMusic(){musicOn=false;clearTimeout(loopT);try{master&&master.disconnect()}catch(e){}}
function muBtn(){const b=$('#mus');if(b)b.textContent=musicOn?'🔔':'🔇'}
