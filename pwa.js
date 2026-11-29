const rootGame=document.getElementById('game');
rootGame.addEventListener('pointerdown',e=>{if(e.target===rootGame&&e.isPrimary&&mode==='play'&&performance.now()-lastTap>=70){e.preventDefault();lastTap=performance.now();jump()}},{passive:false});
for(const event of ['gesturestart','gesturechange','gestureend'])document.addEventListener(event,e=>e.preventDefault(),{passive:false});
window.addEventListener('resize',()=>{renderEpoch++});window.addEventListener('pagehide',()=>checkpoint());
if('serviceWorker' in navigator&&location.protocol!=='file:')window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(e=>console.warn('Offline cache unavailable:',e)));