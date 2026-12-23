// No-login comments (CommentBox.io) - readers post with just a name, no account.
// SETUP (one time): create free project at https://commentbox.io (Dashboard -> Create Project,
// domain bayzed1999-afk.github.io), enable "Anonymous posting" and manual comment approval
// in project settings, then paste the project ID between the quotes below.
var COMMENTBOX_PROJECT_ID = '';
(function(){var s=document.currentScript;var box=document.createElement('section');
box.style.cssText='max-width:760px;margin:28px auto;padding:18px;background:#0b1220;border:1px solid #1e293b;border-radius:16px;color:#e2e8f0;font-family:Inter,system-ui,Arial,sans-serif';
box.innerHTML='<h2 style="margin:0 0 6px;font-size:20px">💬 Comments / মন্তব্য / टिप्पणी</h2><p style="margin:0 0 10px;color:#94a3b8;font-size:14px">No login needed — just write your name and comment. A or B, which side are you on?</p><div class="commentbox"></div>';
s.parentNode.insertBefore(box,s);
if(!COMMENTBOX_PROJECT_ID){box.querySelector('.commentbox').innerHTML='<p style="color:#94a3b8;font-size:14px;margin:8px 0">Comments opening soon. / মন্তব্য শীঘ্রই চালু হচ্ছে।</p>';return;}
var loaded=false;function load(){if(loaded)return;loaded=true;
var sc=document.createElement('script');sc.src='https://unpkg.com/commentbox.io/dist/commentBox.min.js';
sc.onload=function(){window.commentBox(COMMENTBOX_PROJECT_ID,{backgroundColor:'#0b1220',textColor:'#e2e8f0',subtextColor:'#94a3b8'});};
box.querySelector('.commentbox').appendChild(sc);}
if('IntersectionObserver' in window){new IntersectionObserver(function(e,o){if(e[0].isIntersecting){load();o.disconnect();}},{rootMargin:'400px'}).observe(box);}else{load();}
})();
