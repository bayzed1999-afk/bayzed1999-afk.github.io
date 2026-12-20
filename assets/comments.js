// Lazy comment section (utterances / GitHub Issues) - loads only when scrolled near
(function(){var s=document.currentScript;var box=document.createElement('section');
box.style.cssText='max-width:760px;margin:28px auto;padding:18px;background:#fff;border-radius:16px;box-shadow:0 2px 14px #0001;color:#102a33;font-family:Inter,system-ui,Arial,sans-serif';
box.innerHTML='<h2 style="margin:0 0 6px;font-size:20px">💬 Comments / মন্তব্য / टिप्पणी</h2><p style="margin:0 0 10px;color:#55707a;font-size:14px">Share your opinion — A or B, which side are you on? Scroll a little, comments load here.</p><div class="cmt-slot"></div>';
s.parentNode.insertBefore(box,s);
var loaded=false;function load(){if(loaded)return;loaded=true;
var sc=document.createElement('script');sc.src='https://utteranc.es/client.js';
sc.setAttribute('repo','bayzed1999-afk/bayzed1999-afk.github.io');
sc.setAttribute('issue-term','pathname');sc.setAttribute('label','comment');
sc.setAttribute('theme','github-light');sc.setAttribute('crossorigin','anonymous');sc.async=true;
box.querySelector('.cmt-slot').appendChild(sc);}
if('IntersectionObserver' in window){new IntersectionObserver(function(e,o){if(e[0].isIntersecting){load();o.disconnect();}},{rootMargin:'400px'}).observe(box);}else{load();}
})();
