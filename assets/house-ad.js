
/* MridhaToon house-ad unlock (reusable): watch full ad -> unlock a 5-episode block.
   Usage: HouseAdUnlock.isUnlocked('level-up-with-love',6) / .watch('level-up-with-love',6,'Chapters 6-10',cb)
   Unlock persists in localStorage per series+block-start on this device/browser. */
(function(){
  /* ===== House-ad talk button config (Bayzed approved number for this ad) ===== */
  var TALK_WHATSAPP_NUMBER='966595380849'; /* wa.me format: country code + number, no + */
  var TALK_EMAIL='info@mridhatoon.com';
  var TALK_MESSAGE='Hi, I saw your ad on MridhaToon. I want a website like this. Please tell me the details.';
  var TALK_SUBJECT='I want a website like MridhaToon';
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
    ov.innerHTML='<div style="font-weight:900;font-size:18px;margin-bottom:10px">📺 Watch this ad to unlock '+label+'</div>'
      +'<div style="position:relative;line-height:0">'
      +'<video id="haVideo" playsinline style="max-height:72vh;max-width:min(92vw,420px);border-radius:16px;background:#000"></video>'
      /* Corner countdown like regular rewarded ads: top-right pill over the
         video edge, never centre — reader sees time left, ad stays clear. */
      +'<div id="haCount" style="position:absolute;top:10px;right:10px;background:rgba(0,0,0,.72);color:#fff;font-weight:800;font-size:14px;line-height:1;padding:8px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.35);pointer-events:none">Ad · …</div>'
      +'</div>'
      +'<button id="haTalk" style="margin-top:14px;background:#25d366;color:#fff;font-weight:900;font-size:17px;border:0;border-radius:999px;padding:14px 30px;cursor:pointer">💬 Click here to talk</button>'
      +'<div id="haChoice" style="display:none;margin-top:10px;gap:10px;justify-content:center">'
      +'<a id="haWa" target="_blank" rel="noopener" style="background:#128c7e;color:#fff;font-weight:800;text-decoration:none;border-radius:999px;padding:12px 22px">WhatsApp</a>'
      +'<a id="haMail" style="background:#0284c7;color:#fff;font-weight:800;text-decoration:none;border-radius:999px;padding:12px 22px">Email</a></div>'
      +'<div style="opacity:.7;font-size:13px;margin-top:10px">Please watch till the end — no skip. Your unlock stays saved on this device.</div>';
    document.body.appendChild(ov);
    var v=ov.querySelector('#haVideo'), c=ov.querySelector('#haCount'), done=false;
    var talkBtn=ov.querySelector('#haTalk'), choice=ov.querySelector('#haChoice');
    ov.querySelector('#haWa').href='https://wa.me/'+TALK_WHATSAPP_NUMBER+'?text='+encodeURIComponent(TALK_MESSAGE);
    ov.querySelector('#haMail').href='mailto:'+TALK_EMAIL+'?subject='+encodeURIComponent(TALK_SUBJECT)+'&body='+encodeURIComponent(TALK_MESSAGE);
    talkBtn.addEventListener('click',function(e){ e.stopPropagation();
      choice.style.display=(choice.style.display==='flex'?'none':'flex'); });
    choice.addEventListener('click',function(e){ e.stopPropagation(); });
    /* Opening WhatsApp/Email must not cancel the reward: if the browser
       pauses the ad while away, resume it on return; unlock still only
       happens when the video truly ends. */
    document.addEventListener('visibilitychange',function(){
      if(!document.hidden&&!done&&v.paused&&v.currentTime>0&&!v.ended)v.play().catch(function(){}); });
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
    function fmt(r){ return 'Reward in 0:'+(r<10?'0':'')+r; }
    v.addEventListener('loadedmetadata',function(){ c.textContent=fmt(Math.ceil(v.duration)); });
    v.addEventListener('timeupdate',function(){ var r=Math.max(0,Math.ceil(v.duration-v.currentTime));
      c.textContent=fmt(r); });
    v.addEventListener('ended',finish);
    v.addEventListener('error',function(){ c.textContent='Tap to retry'; });
    ov.addEventListener('click',function(){ if(v.paused)v.play().catch(function(){}); });
    function start(){ v.src=window.HOUSE_AD_VIDEO; v.play().catch(function(){ c.textContent='▶ Tap to play'; }); }
    if(window.HOUSE_AD_VIDEO) start();
    else { var s=document.createElement('script'); s.src=scriptDir+'house-ad-video.js';
      s.onload=start; s.onerror=function(){c.textContent='Tap to retry'};
      document.head.appendChild(s); }
  }
  window.HouseAdUnlock={isUnlocked:isUnlocked,watch:watch};
})();
