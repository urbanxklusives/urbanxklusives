const UXK_POSTS=[{"slug": "post-jordan-english-hard-bajan-spotlight", "title": "Jordan English: Phat Fren, Hello, Keep Out"}, {"slug": "post-rihanna-65-billion-spotify-streams", "title": "Rihanna Passes 65 Billion Spotify Streams"}, {"slug": "post-shenseea-masicka-hit-and-run-gold-new-zealand", "title": "Shenseea & Masicka Strike Gold in New Zealand"}, {"slug": "post-rygin-king-maybe-comeback", "title": "Rygin King Is Home: Maybe"}, {"slug": "post-skillibeng-shenseea-lowkey", "title": "Skillibeng x Shenseea \u2014 Lowkey"}, {"slug": "post-popcaan-brings-drake-out-nassau", "title": "Popcaan Brought Drake Out in Nassau"}, {"slug": "post-vybz-kartel-hard-work-no1-the-sun", "title": "Vybz Kartel Hard Work Hits No. 1"}, {"slug": "post-squash-barbados-reggae-weekend-2027", "title": "Squash to Barbados 2027"}, {"slug": "post-toronto-holiday-season-artists-get-seen", "title": "Toronto Holiday Season: How Artists Get Seen"}, {"slug": "post-most-influential-jamaicans-in-canada", "title": "Most Influential Jamaicans in Canada"}, {"slug": "post-kardinal-offishall-raising-the-standard-summit", "title": "Kardinal: Trav Mane at Raising the Standard"}, {"slug": "post-kman-medz-boss-bad-juveniles-trinibad", "title": "Kman & Medz Boss: Trinibad History"}, {"slug": "post-keznamdi-bread-winner-trinibad", "title": "Keznamdi Bread Winner"}];
(function(){
 var slug=location.pathname.split('/').filter(Boolean).pop();
 var i=UXK_POSTS.findIndex(function(p){return p.slug===slug});
 if(i<0)return;
 var next=UXK_POSTS[i+1], prev=UXK_POSTS[i-1];
 var bar=document.createElement('div');bar.id='uxk-progress';document.body.appendChild(bar);
 var nav=document.createElement('nav');nav.id='uxk-mininav';nav.setAttribute('aria-label','Post navigation');
 nav.innerHTML='<a class="brand" href="/">UrbanXklusives</a><span><a href="/">Latest</a> '+(prev?'<a href="/posts/'+prev.slug+'/">← Newer</a> ':'')+(next?'<a href="/posts/'+next.slug+'/">Next post ↓</a>':'')+'</span>';
 var header=document.querySelector('header'); if(header&&header.nextSibling)header.parentNode.insertBefore(nav,header.nextSibling); else document.body.prepend(nav);
 var main=document.querySelector('main')||document.body;
 var sec=document.createElement('section');sec.className='uxk-next';sec.setAttribute('aria-label','More posts');
 var sugg=UXK_POSTS.filter(function(p,j){return j!==i&&j!==i+1}).slice(0,3);
 sec.innerHTML='<h2>Keep scrolling — more UrbanXklusives</h2><div class="uxk-grid">'
  +(next?'<a class="uxk-card uxk-nextbig" href="/posts/'+next.slug+'/"><small>Next post ↓</small><strong>'+next.title+'</strong></a>':'')
  +(prev?'<a class="uxk-card" href="/posts/'+prev.slug+'/"><small>← Newer post</small><strong>'+prev.title+'</strong></a>':'')
  +'<a class="uxk-card" href="/"><small>Past posts</small><strong>View all latest & past posts</strong></a></div>'
  +'<h2>More suggestions</h2><div class="uxk-grid">'+sugg.map(function(p){return '<a class="uxk-card" href="/posts/'+p.slug+'/"><small>Suggested</small><strong>'+p.title+'</strong></a>'}).join('')+'</div>';
 main.appendChild(sec);
 var top=document.createElement('button');top.id='uxk-top';top.textContent='↑ Top';top.onclick=function(){scrollTo({top:0,behavior:'smooth'})};document.body.appendChild(top);
 addEventListener('scroll',function(){var h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';},{passive:true});
 addEventListener('keydown',function(e){if(e.key==='ArrowRight'&&next)location.href='/posts/'+next.slug+'/';if(e.key==='ArrowLeft'&&prev)location.href='/posts/'+prev.slug+'/';});
})();
