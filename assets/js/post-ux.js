const UXK_POSTS=[{"slug": "post-dyltwosix-krazy-audio-toronto", "title": "DYLTWOSIX \u2014 Krazy Audio Video Out Now", "img": "https://i.ytimg.com/vi/HK3TeZWsIUE/hqdefault.jpg"},{"slug": "post-roney-best-rapper-in-toronto", "title": "Roney \u2014 Best Rapper in Toronto Video Out Now", "img": "https://i.ytimg.com/vi/GW3iq5MbRf4/hqdefault.jpg"},{"slug": "post-chronic-law-badness-upgrade-agen", "title": "Chronic Law \u2014 Badness Upgrade Agen Video Out Now", "img": "https://i.ytimg.com/vi/RdFjrsVMBno/hqdefault.jpg"},{"slug": "post-valiant-satisfy-video", "title": "Valiant \u2014 Satisfy Video Out Now", "img": "https://i.ytimg.com/vi/03YcSJ3h2yw/hqdefault.jpg"},{"slug": "post-iwaata-caribbean-girl-video", "title": "Iwaata \u2014 Caribbean Girl Video Out Now", "img": "https://i.ytimg.com/vi/90fOM1ADfyw/hqdefault.jpg"},{"slug": "post-4numbas-nah-fr-toronto", "title": "4NUMBAS \u2014 Nah Fr Is Toronto Talking", "img": "https://i.ytimg.com/vi/wAKFSQQ0Bv4/maxresdefault.jpg"}, {"slug": "post-murda-beatz-keep-god-first-10-years", "title": "Murda Beatz \u2014 Keep God First at 10 Years", "img": "https://i.ytimg.com/vi/hMAC-zrUo9Q/maxresdefault.jpg"}, {"slug": "post-shy-glizzy-pray-for-em", "title": "Shy Glizzy \u2014 Pray For Em Video Out Now", "img": "https://i.ytimg.com/vi/lF67rgyb5oo/sddefault.jpg?v=20261217"}, {"slug": "post-beres-hammond-reggae-fest-grenada-2027", "title": "Beres Hammond to Headline Reggae Fest Grenada 2027", "img": "https://static.wixstatic.com/media/10f2e2_2891d00dd431483d8e7f7f3aa65cb53e~mv2.jpeg/v1/fill/w_980,h_1255,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/10f2e2_2891d00dd431483d8e7f7f3aa65cb53e~mv2.jpeg"}, {"slug": "post-buju-banton-sun-splash-2027-europe", "title": "Buju Banton to Headline Sun Splash 2027", "img": "https://static.wixstatic.com/media/10f2e2_bb53c75e2a3246d3a8a50b79e8f8cda3~mv2.jpg/v1/fill/w_980,h_1225,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/10f2e2_bb53c75e2a3246d3a8a50b79e8f8cda3~mv2.jpg"}, {"slug": "post-jordan-english-hard-bajan-spotlight", "title": "Jordan English: Phat Fren, Hello, Keep Out", "img": "https://i.ytimg.com/vi/UsKBtPr8dOg/maxresdefault.jpg"}, {"slug": "post-rihanna-65-billion-spotify-streams", "title": "Rihanna Passes 65 Billion Spotify Streams", "img": "https://i.ytimg.com/vi/yd8jh9QYfEs/maxresdefault.jpg"}, {"slug": "post-shenseea-masicka-hit-and-run-gold-new-zealand", "title": "Shenseea & Masicka Strike Gold in New Zealand", "img": "https://i.ytimg.com/vi/rJwEphsNVH8/maxresdefault.jpg"}, {"slug": "post-rygin-king-maybe-comeback", "title": "Rygin King Is Home: Maybe", "img": "https://i.ytimg.com/vi/ihn8qCT8b2o/maxresdefault.jpg"}, {"slug": "post-skillibeng-shenseea-lowkey", "title": "Skillibeng x Shenseea \u2014 Lowkey", "img": "https://i.ytimg.com/vi/IKQdGHYRu5k/maxresdefault.jpg"}, {"slug": "post-popcaan-brings-drake-out-nassau", "title": "Popcaan Brought Drake Out in Nassau", "img": "https://i.ytimg.com/vi/eTdzHt6SUJo/maxresdefault.jpg"}, {"slug": "post-vybz-kartel-hard-work-no1-the-sun", "title": "Vybz Kartel Hard Work Hits No. 1", "img": "https://i.ytimg.com/vi/swb67oqZUDA/maxresdefault.jpg"}, {"slug": "post-squash-barbados-reggae-weekend-2027", "title": "Squash to Barbados 2027", "img": "https://static.wixstatic.com/media/10f2e2_962b9b17123e47be9b93e1fca27b96ef~mv2.jpg/v1/fill/w_2000,h_1638,al_c,q_90,usm_0.66_1.00_0.01/10f2e2_962b9b17123e47be9b93e1fca27b96ef~mv2.jpg"}, {"slug": "post-toronto-holiday-season-artists-get-seen", "title": "Toronto Holiday Season: How Artists Get Seen", "img": "/assets/img/cards/toronto-holiday-season-artists-get-seen.svg?v=20261217"}, {"slug": "post-most-influential-jamaicans-in-canada", "title": "Most Influential Jamaicans in Canada", "img": "/assets/img/cards/most-influential-jamaicans-in-canada.svg?v=20261216"}, {"slug": "post-kardinal-offishall-raising-the-standard-summit", "title": "Kardinal: Trav Mane at Raising the Standard", "img": "/assets/img/cards/kardinal-offishall-raising-the-standard-summit.svg?v=20261216"}, {"slug": "post-kman-medz-boss-bad-juveniles-trinibad", "title": "Kman & Medz Boss: Trinibad History", "img": "/assets/img/cards/kman-medz-boss-bad-juveniles-trinibad.svg?v=20261216"}, {"slug": "post-keznamdi-bread-winner-trinibad", "title": "Keznamdi Bread Winner", "img": "/assets/img/cards/keznamdi-bread-winner-trinibad.svg?v=20261216"}];
(function(){
 var slug=location.pathname.split('/').filter(Boolean).pop();
 var i=UXK_POSTS.findIndex(function(p){return p.slug===slug});
 // Lightbox (hero + thumbnails)
 var lb=document.createElement('div');lb.id='uxk-lightbox';lb.setAttribute('role','dialog');lb.setAttribute('aria-label','Image zoom');
 lb.innerHTML='<button id="uxk-lb-close" aria-label="Close">×</button><img alt=""><figcaption></figcaption><a id="uxk-lb-open" href="#" style="display:none">READ THE POST →</a>';
 document.body.appendChild(lb);
 var lbImg=lb.querySelector('img'),lbCap=lb.querySelector('figcaption'),lbOpen=lb.querySelector('#uxk-lb-open');
 function openLB(src,cap,href){lbImg.src=src;lbImg.alt=cap||'';lbCap.textContent=cap||'';if(href){lbOpen.href=href;lbOpen.style.display='inline-block'}else{lbOpen.style.display='none'}lb.classList.remove('zoomed');lb.classList.add('open');document.body.style.overflow='hidden'}
 function closeLB(){lb.classList.remove('open','zoomed');document.body.style.overflow=''}
 lb.querySelector('#uxk-lb-close').onclick=closeLB;
 lbImg.onclick=function(e){e.stopPropagation();lb.classList.toggle('zoomed')};
 lb.onclick=function(e){if(e.target===lb)closeLB()};
 addEventListener('keydown',function(e){if(e.key==='Escape')closeLB()});
 document.querySelectorAll('img.hero').forEach(function(im){im.title='Tap to zoom';im.addEventListener('click',function(){openLB(im.src,im.alt,null)})});
 if(i<0)return;
 var next=UXK_POSTS[i+1], prev=UXK_POSTS[i-1];
 var bar=document.createElement('div');bar.id='uxk-progress';document.body.appendChild(bar);
 var nav=document.createElement('nav');nav.id='uxk-mininav';nav.setAttribute('aria-label','Post navigation');
 nav.innerHTML='<a class="brand" href="/">UrbanXklusives</a><span><a href="/">Latest Posts</a> '+(prev?'<a href="/posts/'+prev.slug+'/">← Newer</a> ':'')+(next?'<a href="/posts/'+next.slug+'/">Next Post ↓</a>':'')+'</span>';
 var header=document.querySelector('header'); if(header&&header.nextSibling)header.parentNode.insertBefore(nav,header.nextSibling); else document.body.prepend(nav);
 function card(p,label,big){
   return '<div class="uxk-card'+(big?' uxk-nextbig':'')+'">'
   +'<button type="button" class="uxk-thumb" data-src="'+p.img+'" data-cap="'+p.title.replace(/"/g,'&quot;')+'" data-href="/posts/'+p.slug+'/" aria-label="Zoom image: '+p.title.replace(/"/g,'&quot;')+'"><img loading="lazy" src="'+p.img+'" alt="'+p.title.replace(/"/g,'&quot;')+'"></button>'
   +'<span class="uxk-card-body"><small>'+label+'</small><strong><a href="/posts/'+p.slug+'/">'+p.title+'</a></strong></span></div>';
 }

 document.querySelectorAll('main p').forEach(function(p){if(/exclusive connect/i.test(p.textContent))p.textContent='Ur Xklusive Konnect. UrbanXklusives, Home of the $50 Submissions.'});
 document.querySelectorAll('main h2').forEach(function(h){var t=h.textContent.trim();if(t==='Next Post'||t==='More Posts'){var n=h.nextElementSibling;h.style.display='none';if(n&&n.tagName==='P')n.style.display='none';}});
 var main=document.querySelector('main')||document.body;
 var sec=document.createElement('section');sec.className='uxk-next';sec.setAttribute('aria-label','More posts');
 var sugg=UXK_POSTS.filter(function(p,j){return j!==i&&j!==i+1}).slice(0,3);
 sec.innerHTML='<h2>Next Post</h2><div class="uxk-grid">'
  +(next?card(next,'Next Post ↓',true):'')
  +(prev?card(prev,'← Newer Post',false):'')
  +'<div class="uxk-card"><span class="uxk-card-body"><small>Latest Posts</small><strong><a href="/">View all posts</a></strong></span></div></div>'
  +'<h2>More Posts</h2><div class="uxk-grid">'+sugg.map(function(p){return card(p,'More Posts',false)}).join('')+'</div>';
 main.appendChild(sec);
 sec.querySelectorAll('.uxk-thumb').forEach(function(b){b.addEventListener('click',function(){openLB(b.dataset.src,b.dataset.cap,b.dataset.href)})});
 var top=document.createElement('button');top.id='uxk-top';top.textContent='↑ Top';top.onclick=function(){scrollTo({top:0,behavior:'smooth'})};document.body.appendChild(top);
 addEventListener('scroll',function(){var h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';},{passive:true});
 addEventListener('keydown',function(e){if(lb.classList.contains('open'))return;if(e.key==='ArrowRight'&&next)location.href='/posts/'+next.slug+'/';if(e.key==='ArrowLeft'&&prev)location.href='/posts/'+prev.slug+'/';});
})();
