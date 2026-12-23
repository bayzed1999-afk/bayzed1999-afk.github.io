/* MridhaToon episode navigation + A/B vote.
   Dynamic: checks whether the next episode URL exists, so newly published
   episodes automatically light up the Next button on the previous episode.
   Include on every comic/story episode page:
   <script src="/assets/episode-nav.js"></script> */
(function(){
 var css=document.createElement('style');
 css.textContent='.nv-nav{display:flex;gap:10px;justify-content:space-between;margin:24px auto;max-width:760px;padding:0 12px}.nv-nav a{flex:1;text-align:center;background:#1e3a5f;color:#fff!important;padding:14px;border-radius:12px;font-weight:800;text-decoration:none}.nv-nav a.off{opacity:.35;pointer-events:none}.nv-vote button{cursor:pointer}.nv-vote button.picked{outline:3px solid #8fbf4a;background:#274018!important;color:#fff!important}.nv-msg{text-align:center;color:#8fbf4a;font-weight:700;min-height:1.4em}'
 +'.mt-head{position:sticky;top:0;z-index:60;background:rgba(3,16,7,.94);backdrop-filter:blur(12px);border-bottom:1px solid rgba(143,191,74,.35);font-family:Inter,system-ui,sans-serif}'
 +'.mt-strip{height:4px;background:linear-gradient(90deg,#3b82f6 0 33%,#22c55e 33% 66%,#f97316 66% 100%)}'
 +'.mt-bar{max-width:1100px;margin:auto;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 14px}'
 +'.mt-logo{color:#fff!important;text-decoration:none;font-weight:900;letter-spacing:.04em;font-size:17px;white-space:nowrap}.mt-logo span{color:#8fbf4a;text-shadow:0 0 14px rgba(143,191,74,.8)}'
 +'.mt-links{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}.mt-links a{color:#d9ddd8!important;text-decoration:none;font-weight:700;font-size:13px;padding:6px 10px;border:1px solid rgba(217,221,216,.25);border-radius:999px}.mt-links a:hover{border-color:#8fbf4a;color:#fff!important}'
 +'.mt-existing{position:sticky!important;top:0;z-index:60}'
 +'@media(max-width:560px){.mt-logo{font-size:15px}.mt-links a{font-size:12px;padding:5px 8px}}';
 document.head.appendChild(css);
 // Sticky site header on every inner page: logo/name clicks home.
 (function(){
   var links='<nav class="mt-links"><a href="/comics/">Comics</a><a href="/stories/">Stories</a><a href="/horror/">Horror</a></nav>';
   var head=document.querySelector('header');
   if(!head){
     var h=document.createElement('header');h.className='mt-head';
     h.innerHTML='<div class="mt-strip"></div><div class="mt-bar"><a class="mt-logo" href="/" aria-label="MridhaToon home">MRIDHA<span>TOON</span></a>'+links+'</div>';
     document.body.insertBefore(h,document.body.firstChild);
   }else if(!head.querySelector('.bar')){
     head.classList.add('mt-existing');
     var first=head.querySelector('a');
     if(first&&/BAYZID MRIDHA/.test(first.textContent)){first.href='/';first.innerHTML='MRIDHA<span style="color:#5b8c2a">TOON</span>';first.setAttribute('aria-label','MridhaToon home');}
     else if(!head.querySelector('a[href="/"]')){
       var home=document.createElement('a');home.href='/';home.className='mt-logo';home.style.color='#fff';
       home.innerHTML='MRIDHA<span>TOON</span>';home.setAttribute('aria-label','MridhaToon home');
       head.insertBefore(home,head.firstChild);
     }
     if(!head.querySelector('.mt-links')){
       var nav=document.createElement('span');nav.innerHTML=' · '+links.replace('class="mt-links"','class="mt-links" style="display:inline-flex;vertical-align:middle"');
       head.appendChild(nav);
     }
   }
 })();
 var path=location.pathname, prev=null, nextCand=null, m;
 if(/\/novel\/chapter-1\/?$/.test(path)){nextCand='../zombie-earth-fantasy/episode-2/';}
 else if(m=path.match(/\/novel\/([^\/]+)\/episode-(\d+)\/?$/)||path.match(/\/stories\/[^\/]+\/([^\/]+)\/episode-(\d+)\/?$/)){
   var slug=m[1], n=+m[2];
   if(slug=='zombie-earth-fantasy'&&n==2)prev='../../chapter-1/';
   else if(n>1)prev='../episode-'+(n-1)+'/';
   nextCand='../episode-'+(n+1)+'/';
 }
 var nextHref=null;
 var nav=document.createElement('div');nav.className='nv-nav';
 function btn(label,href){var a=document.createElement('a');a.textContent=label;if(href)a.href=href;else a.className='off';return a;}
 var prevBtn=btn('← Previous',prev), nextBtn=btn('Next Episode →',null);
 if(prev||nextCand){
   nav.appendChild(prevBtn);nav.appendChild(nextBtn);
   var foot=[...document.querySelectorAll('p')].find(function(p){return /Back to|Episode list/.test(p.textContent);});
   if(foot)foot.before(nav);else document.body.appendChild(nav);
 }
 if(nextCand){
   fetch(nextCand,{method:'HEAD'}).then(function(r){
     if(r.ok){nextHref=nextCand;nextBtn.href=nextCand;nextBtn.className='';nextBtn.textContent='Next Episode →';}
     else{nextBtn.textContent='Next coming soon';}
   }).catch(function(){nextBtn.textContent='Next coming soon';});
 }
 // A/B vote
 var key='vote:'+path, saved=null;
 try{saved=localStorage.getItem(key);}catch(e){}
 function mark(box,choice){box.querySelectorAll('button').forEach(function(b){b.classList.toggle('picked',b.dataset.choice==choice);});
   var msg=box.querySelector('.nv-msg');if(!msg){msg=document.createElement('p');msg.className='nv-msg';box.appendChild(msg);}
   msg.textContent=choice?('✓ Your vote saved: '+choice+' — next episode will follow the readers’ choice!'):'';}
 document.querySelectorAll('.vote, .card').forEach(function(box){
   if(!/A\s*[:—-]/.test(box.textContent)||!/B\s*[:—-]/.test(box.textContent))return;
   box.classList.add('nv-vote');
   var btns=[...box.querySelectorAll('button')];
   if(btns.length>=2){btns.slice(0,2).forEach(function(b,i){b.dataset.choice=i?'B':'A';
     b.onclick=function(){try{localStorage.setItem(key,b.dataset.choice);}catch(e){}mark(box,b.dataset.choice);};});
     var nb=btns[2]; if(nb)nb.onclick=function(){if(nextHref)location.href=nextHref;};
   }else{
     var p=[...box.querySelectorAll('p')].find(function(x){return /A\s*:/.test(x.textContent);});
     if(p){var parts=p.textContent.split(/\s{2,}|\s+B\s*:/);var aT=parts[0].trim(),bT='B: '+(parts[1]||'').trim();
       p.innerHTML='';['A','B'].forEach(function(c,i){var b=document.createElement('button');b.dataset.choice=c;
       b.textContent=i?bT:aT;b.style.cssText='display:block;width:100%;margin:8px 0;padding:14px;border-radius:12px;border:1px solid #1e3a5f;background:#0f172a;color:#eee;font-size:16px;text-align:left';
       b.onclick=function(){try{localStorage.setItem(key,c);}catch(e){}mark(box,c);};p.appendChild(b);});}
   }
   if(saved)mark(box,saved);
 });
})();
