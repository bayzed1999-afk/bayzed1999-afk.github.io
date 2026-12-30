
/* MridhaToon house-ad unlock (reusable): watch full ad -> unlock a 5-episode block.
   Usage: HouseAdUnlock.isUnlocked('level-up-with-love',6) / .watch('level-up-with-love',6,'Chapters 6-10',cb)
   Unlock persists in localStorage per series+block-start on this device/browser. */
(function(){
  var scriptDir=(document.currentScript&&document.currentScript.src||'').replace(/[^/]*$/,'');
  function key(s,b){return 'mridha-unlock-'+s+'-'+b}
  function isUnlocked(s,b){try{return localStorage.getItem(key(s,b))==='1'}catch(e){return false}}
  function watch(series,block,label,onDone){
    /* Stay exactly where the reader was: remember scroll position before the
       ad, and restore it after unlock renders (gate hides + pages load change
       page height, which otherwise throws the reader back to the top). */
    var savedY=window.scrollY||window.pageYOffset||0;
    try{history.scrollRestoration='manual'}catch(e){}
    var ov=document.createElement('div');
    ov.style.cssText='position:fixed;inset:0;background:rgba(2,6,17,.97);z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:16px;color:#fff;font-family:Inter,system-ui,sans-serif;text-align:center';
    ov.innerHTML='<div style="font-weight:900;font-size:18px;margin-bottom:4px">📺 Watch this ad to unlock '+label+'</div>'
      +'<div id="haCount" style="opacity:.85;margin-bottom:10px">Ad starting…</div>'
      +'<video id="haVideo" playsinline style="max-height:72vh;max-width:min(92vw,420px);border-radius:16px;background:#000"></video>'
      +'<div style="opacity:.7;font-size:13px;margin-top:10px">Please watch till the end — no skip. Your unlock stays saved on this device.</div>';
    document.body.appendChild(ov);
    var v=ov.querySelector('#haVideo'), c=ov.querySelector('#haCount'), done=false;
    function finish(){ if(done)return; done=true;
      try{localStorage.setItem(key(series,block),'1')}catch(e){}
      ov.remove(); if(onDone)onDone();
      /* Render in place: keep restoring the saved position while episode
         pages/images load and page height settles; stop the moment the
         reader scrolls/touches themselves. */
      var userMoved=false;
      function mark(){userMoved=true}
      ['touchstart','wheel','keydown'].forEach(function(ev){
        window.addEventListener(ev,mark,{passive:true,once:true});});
      [0,50,150,350,700,1200,2000,3000].forEach(function(ms){
        setTimeout(function(){ if(!userMoved)window.scrollTo(0,savedY); },ms); });
    }
    v.addEventListener('timeupdate',function(){ var r=Math.max(0,Math.ceil(v.duration-v.currentTime));
      c.textContent='Unlocking '+label+' in '+r+'s…'; });
    v.addEventListener('ended',finish);
    v.addEventListener('error',function(){ c.textContent='Ad could not load. Tap to retry.'; });
    ov.addEventListener('click',function(){ if(v.paused)v.play().catch(function(){}); });
    function start(){ v.src=window.HOUSE_AD_VIDEO; v.play().catch(function(){ c.textContent='Tap the video to play the ad'; }); }
    if(window.HOUSE_AD_VIDEO) start();
    else { var s=document.createElement('script'); s.src=scriptDir+'house-ad-video.js';
      s.onload=start; s.onerror=function(){c.textContent='Ad could not load. Check connection and tap again.'};
      document.head.appendChild(s); }
  }
  window.HouseAdUnlock={isUnlocked:isUnlocked,watch:watch};
})();
