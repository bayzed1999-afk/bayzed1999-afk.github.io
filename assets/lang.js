/* MridhaToon language: choice persists site-wide. Logo/home + all internal links respect it. /en/ /bn/ /hi/ set it. */
(function(){
var KEY='mridha-lang', LANGS=['en','bn','hi'];
var q=new URLSearchParams(location.search).get('lang');
var seg=location.pathname.split('/').filter(Boolean)[0];
var saved=null; try{saved=localStorage.getItem(KEY)}catch(e){}
var lang=(LANGS.indexOf(q)>-1)?q:(LANGS.indexOf(seg)>-1?seg:(LANGS.indexOf(saved)>-1?saved:'en'));
var chosen=!!(saved||q||LANGS.indexOf(seg)>-1);
function save(l){try{localStorage.setItem(KEY,l)}catch(e){} chosen=true;}
if(q||LANGS.indexOf(seg)>-1)save(lang);
function reorder(l){
  var wrap=document.querySelector('.wrap'); if(!wrap)return;
  var ids={en:['comics','stories','latest','horror','vote','tshirts','support','about'],
           bn:['latest','horror','comics','stories','vote','tshirts','support','about'],
           hi:['comics','stories','horror','latest','vote','tshirts','support','about']}[l];
  if(ids)ids.forEach(function(id){var el=document.getElementById(id); if(el&&el.parentNode===wrap)wrap.appendChild(el);});
}
function fixLinks(l){
  document.querySelectorAll('a[href]').forEach(function(a){
    var href=a.getAttribute('href'); if(!href)return;
    if(a.classList.contains('logo')){a.setAttribute('href','/'+l+'/');return;}
    if(/^(https?:)?\/\//.test(href)||href.charAt(0)==='#'||/^(mailto:|tel:|javascript:)/.test(href))return;
    try{
      var u=new URL(href,location.href);
      if(u.origin!==location.origin)return;
      if(u.pathname==='/'||u.pathname==='/index.html'){a.setAttribute('href','/'+l+'/');return;}
      u.searchParams.set('lang',l);
      a.setAttribute('href',u.pathname+u.search+u.hash);
    }catch(e){}
  });
}
function apply(l,doSave){
  lang=l; if(doSave)save(l);
  document.documentElement.lang=l;
  if(typeof window.setLang==='function'){try{window.setLang(l)}catch(e){}}
  document.querySelectorAll('.lang button').forEach(function(b){b.classList.toggle('on',b.dataset.lang===l)});
  reorder(l); fixLinks(l);
  var h=document.querySelector('h1');
  if(h&&typeof window.setLang!=='function'){
    if(!h.dataset.en)h.dataset.en=h.textContent;
    var t={en:h.dataset.en,bn:h.dataset.bn,hi:h.dataset.hi};
    if(t[l])h.textContent=t[l];
  }
}
window.mridhaSetLang=function(l){apply(l,true)};
function init(){
  apply(lang,false);
  document.querySelectorAll('.lang button').forEach(function(b){
    b.addEventListener('click',function(){apply(b.dataset.lang,true)});
  });
  document.querySelectorAll('.langCard').forEach(function(b){
    b.addEventListener('click',function(){
      var m=(b.getAttribute('onclick')||'').match(/setLang\('(\w+)'\)/);
      if(m)apply(m[1],true);
    });
  });
  if(chosen)return;
  setTimeout(function(){
    if(chosen)return;
    var css=document.createElement('style');
    css.textContent='#mtLangPop{position:fixed;inset:0;z-index:9999;background:rgba(2,10,5,.78);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:18px}'
    +'#mtLangCard{max-width:420px;width:100%;background:linear-gradient(160deg,#071a0e,#031007);border:1px solid #22c55e66;border-radius:24px;padding:26px 22px;text-align:center;color:#ecfdf5;font-family:Inter,system-ui,sans-serif}'
    +'#mtLangCard h2{font-size:21px;margin:12px 0 4px}#mtLangCard p{color:#a7c4b5;font-size:13px;margin-bottom:18px}'
    +'.mtOpt{display:flex;align-items:center;gap:14px;width:100%;text-align:left;border:1px solid #ffffff2a;border-radius:16px;padding:15px 17px;margin:10px 0;color:#fff;cursor:pointer;font:inherit}'
    +'.mtOpt b{font-size:19px;display:block}.mtOpt small{opacity:.88;font-size:12.5px}.mtFlag{font-size:26px}'
    +'.mtEn{background:linear-gradient(150deg,#1d4ed8,#0f172a)}.mtBn{background:linear-gradient(150deg,#059669,#022c22)}.mtHi{background:linear-gradient(150deg,#ea580c,#431407)}';
    document.head.appendChild(css);
    var pop=document.createElement('div'); pop.id='mtLangPop';
    pop.innerHTML='<div id="mtLangCard" role="dialog" aria-label="Select language"><div style="font-weight:900;font-size:20px">MRIDHA<span style="color:#22c55e">TOON</span></div>'
      +'<h2>Please select your language to proceed</h2><p>আপনার ভাষা বেছে নিন &nbsp;•&nbsp; अपनी भाषा चुनें</p>'
      +'<button class="mtOpt mtEn" data-l="en"><span class="mtFlag">🇬🇧</span><span><b>English</b><small>Comics • Stories • Books</small></span></button>'
      +'<button class="mtOpt mtBn" data-l="bn"><span class="mtFlag">🇧🇩</span><span><b>বাংলা</b><small>ভূতের গল্প • কমিক • গল্প</small></span></button>'
      +'<button class="mtOpt mtHi" data-l="hi"><span class="mtFlag">🇮🇳</span><span><b>हिंदी</b><small>कॉमिक्स • कहानियाँ • हॉरर</small></span></button></div>';
    document.body.appendChild(pop);
    pop.querySelectorAll('.mtOpt').forEach(function(b){
      b.addEventListener('click',function(){apply(b.dataset.l,true);pop.remove();});
    });
  },2500);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
window.addEventListener('load',function(){apply(lang,false)});
})();
