/* MridhaToon language system: EN default, BN, HI. Popup first visit, remembers choice, stays on same page. */
(function(){
var KEY='mridha-lang';
var q=new URLSearchParams(location.search).get('lang');
var saved=null; try{saved=localStorage.getItem(KEY)}catch(e){}
var lang=(q&&['en','bn','hi'].indexOf(q)>-1)?q:(saved||'en');
var chosen=!!(saved||q);
function reorder(l){
  var wrap=document.querySelector('.wrap'); if(!wrap)return;
  var ids={en:['comics','stories','latest','horror','vote','tshirts','support','about'],
           bn:['latest','horror','comics','stories','vote','tshirts','support','about'],
           hi:['comics','stories','horror','latest','vote','tshirts','support','about']}[l];
  if(!ids)return;
  ids.forEach(function(id){var el=document.getElementById(id); if(el&&el.parentNode===wrap)wrap.appendChild(el);});
}
function apply(l,save){
  lang=l;
  if(save){try{localStorage.setItem(KEY,l)}catch(e){} chosen=true;}
  document.documentElement.lang=l;
  if(typeof window.setLang==='function'){try{window.setLang(l)}catch(e){}}
  document.querySelectorAll('.lang button').forEach(function(b){b.classList.toggle('on',b.dataset.lang===l)});
  reorder(l);
  /* wallpapers / tshirt pages have no setLang: translate main heading */
  var h=document.querySelector('h1');
  if(h&&typeof window.setLang!=='function'){
    var t={en:h.dataset.en||h.textContent,bn:h.dataset.bn,hi:h.dataset.hi};
    if(!h.dataset.en)h.dataset.en=h.textContent;
    if(t[l])h.textContent=t[l];
  }
}
window.mridhaSetLang=function(l){apply(l,true)};
document.addEventListener('DOMContentLoaded',function(){
  apply(lang,!!q);
  document.querySelectorAll('.lang button').forEach(function(b){
    b.addEventListener('click',function(){apply(b.dataset.lang,true)});
  });
  if(chosen)return;
  setTimeout(function(){
    if(chosen)return;
    var css=document.createElement('style');
    css.textContent='#mtLangPop{position:fixed;inset:0;z-index:9999;background:rgba(2,10,5,.78);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:18px;animation:mtFade .35s ease}'
    +'@keyframes mtFade{from{opacity:0}to{opacity:1}}'
    +'#mtLangCard{max-width:420px;width:100%;background:linear-gradient(160deg,#071a0e,#031007);border:1px solid #22c55e66;border-radius:24px;padding:26px 22px;text-align:center;box-shadow:0 24px 70px #000c,0 0 0 1px #ffffff10 inset;color:#ecfdf5;font-family:Inter,system-ui,sans-serif}'
    +'#mtLangCard .mtLogo{font-weight:900;letter-spacing:.05em;font-size:20px}#mtLangCard .mtLogo span{color:#22c55e}'
    +'#mtLangCard h2{font-size:21px;margin:12px 0 4px;line-height:1.25}#mtLangCard p{color:#a7c4b5;font-size:13px;margin-bottom:18px}'
    +'.mtOpt{display:flex;align-items:center;gap:14px;width:100%;text-align:left;border:1px solid #ffffff2a;border-radius:16px;padding:15px 17px;margin:10px 0;color:#fff;cursor:pointer;font:inherit;transition:transform .15s,box-shadow .15s}'
    +'.mtOpt:hover{transform:translateY(-2px);box-shadow:0 12px 28px #000a}.mtOpt b{font-size:19px;display:block}.mtOpt small{opacity:.88;font-size:12.5px}'
    +'.mtEn{background:linear-gradient(150deg,#1d4ed8,#0f172a)}.mtBn{background:linear-gradient(150deg,#059669,#022c22)}.mtHi{background:linear-gradient(150deg,#ea580c,#431407)}'
    +'.mtFlag{font-size:26px;line-height:1}';
    document.head.appendChild(css);
    var pop=document.createElement('div'); pop.id='mtLangPop';
    pop.innerHTML='<div id="mtLangCard" role="dialog" aria-label="Select language">'
      +'<div class="mtLogo">MRIDHA<span>TOON</span></div>'
      +'<h2>Please select your language to proceed</h2>'
      +'<p>আপনার ভাষা বেছে নিন &nbsp;•&nbsp; अपनी भाषा चुनें</p>'
      +'<button class="mtOpt mtEn" data-l="en"><span class="mtFlag">🇬🇧</span><span><b>English</b><small>Comics • Stories • Books</small></span></button>'
      +'<button class="mtOpt mtBn" data-l="bn"><span class="mtFlag">🇧🇩</span><span><b>বাংলা</b><small>ভূতের গল্প • কমিক • গল্প</small></span></button>'
      +'<button class="mtOpt mtHi" data-l="hi"><span class="mtFlag">🇮🇳</span><span><b>हिंदी</b><small>कॉमिक्स • कहानियाँ • हॉरर</small></span></button>'
      +'</div>';
    document.body.appendChild(pop);
    pop.querySelectorAll('.mtOpt').forEach(function(b){
      b.addEventListener('click',function(){
        apply(b.dataset.l,true); /* stay on this very page, just switch language */
        pop.remove();
      });
    });
  },2500);
});
})();
