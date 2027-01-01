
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
  /* Device memory: remember HOW FAR this device has unlocked per series
     (highest episode), restored on every load, website + app same origin.
     Stored in localStorage with a 1-year cookie mirror as backup. This is
     per device/browser — clearing site data or another browser re-locks;
     IP cannot be used (shared/changing, and static hosting has no server). */
  function uptoKey(s){return 'mridha-unlocked-upto-'+s}
  function cookieGet(s){var m=document.cookie.match(new RegExp('(?:^|; )mridha_unlock_'+s.replace(/-/g,'_')+'=(\\d+)'));return m?parseInt(m[1],10):0}
  function highest(s){var h=0;try{h=parseInt(localStorage.getItem(uptoKey(s))||'0',10)||0}catch(e){}
    if(!h){for(var b=6;b<=200;b+=5){try{if(localStorage.getItem(key(s,b))==='1')h=Math.max(h,b+4)}catch(e){}}}
    var c=cookieGet(s); if(c>h){h=c;try{localStorage.setItem(uptoKey(s),String(h))}catch(e){}}
    return h}
  function remember(s,block){var h=Math.max(highest(s),block+4);
    try{localStorage.setItem(key(s,block),'1');localStorage.setItem(uptoKey(s),String(h))}catch(e){}
    try{document.cookie='mridha_unlock_'+s.replace(/-/g,'_')+'='+h+';path=/;max-age=31536000;SameSite=Lax'}catch(e){}
    return h}
  function isUnlocked(s,b){try{if(localStorage.getItem(key(s,b))==='1')return true}catch(e){}
    return highest(s)>=b+4}
  function track(ev,series,block,meta){try{if(window.gtag){var p={surface:(meta&&meta.surface)||'website',ad_type:'house',series:series,block:block};if(meta){for(var k in meta)p[k]=meta[k]}gtag('event',ev,p)}}catch(e){}}
  /* Per-wallpaper 4K unlock (HD free / 4K house-ad rule): unlock is remembered
     per wallpaper on this device/browser (localStorage + 1-year cookie). */
  function isKeyUnlocked(k){try{if(localStorage.getItem(k)==='1')return true}catch(e){}
    return document.cookie.indexOf(k.replace(/-/g,'_')+'=1')>=0}
  function rememberKey(k){try{localStorage.setItem(k,'1')}catch(e){}
    try{document.cookie=k.replace(/-/g,'_')+'=1;path=/;max-age=31536000;SameSite=Lax'}catch(e){}}
  function watchKey(k,label,onDone,meta){watchInternal(k,0,label,onDone,{key:k,meta:meta})}
  function watch(series,block,label,onDone){watchInternal(series,block,label,onDone,null)}
  function watchInternal(series,block,label,onDone,custom){track('ad_start',series,block,custom&&custom.meta);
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
      if(custom&&custom.key)rememberKey(custom.key); else remember(series,block);
      ov.remove(); track('ad_complete',series,block,custom&&custom.meta); if(onDone)onDone();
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
  window.HouseAdUnlock={isUnlocked:isUnlocked,watch:watch,highest:highest,
    isKeyUnlocked:isKeyUnlocked,watchKey:watchKey};
})();
