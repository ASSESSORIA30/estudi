import { createRevealHero } from './engine.js';
const canvas=document.getElementById('scene-canvas');
const poster=document.getElementById('scene-poster');
const digital=document.getElementById('digital-image');
const explore=document.getElementById('button-reveal');
const full=document.getElementById('button-full');
const pause=document.getElementById('button-pause');
const stateText=document.getElementById('rail-state');
const status=document.getElementById('hero-status');
let hero=null;
function onState(s){
 const ready=!!(s.ready&&s.renderer==='canvas2d');
 canvas.dataset.ready=String(ready);
 explore.classList.toggle('active',!s.revealAll);full.classList.toggle('active',!!s.revealAll);
 explore.setAttribute('aria-pressed',String(!s.revealAll));full.setAttribute('aria-pressed',String(!!s.revealAll));
 pause.setAttribute('aria-pressed',String(!!s.paused));pause.textContent=s.paused?'▶':'Ⅱ';
 pause.setAttribute('aria-label',s.paused?'Reprendre animació':'Pausar animació');
 stateText.textContent=s.revealAll?'VISIÓ DIGITAL DEL PROJECTE':'ESPAI REAL ⇄ VISIÓ DIGITAL';
 status.textContent=s.loading?'Carregant visualització…':ready?'Visualització interactiva disponible':'La fotografia de reserva és visible';
 pause.disabled=!ready||s.reducedMotion;
}
try{hero=createRevealHero(canvas,{portraitSrc:poster.src,helmetSrc:digital.src,maxDpr:1.3,intensity:.79,auto:true,onState});}
catch(e){status.textContent='Visualització estàtica disponible';console.error(e)}
explore.addEventListener('click',()=>hero?.revealAll(false));
full.addEventListener('click',()=>hero?.revealAll(true));
pause.addEventListener('click',()=>hero?.setPaused(!hero.getState().paused));
window.addEventListener('pagehide',()=>{hero?.destroy();hero=null},{once:true});
