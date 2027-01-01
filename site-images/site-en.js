/* Orange English: English labels and language for every orangeenglish.nl page.
   GoDaddy builds the site with a Dutch locale, so it adds a few built-in labels in Dutch
   ("Meer" in the menu, "Alle berichten") and marks pages as nl-NL.
   Loaded from a small HTML section on each page. Safe to load twice. */
(function(){
  if (window.__oeSiteEn) return; window.__oeSiteEn = true;
  var MAP = {'Meer':'More','MEER':'MORE','Alle berichten':'All articles',
    'Ondersteund door':'Powered by','Naam':'Name','Bestanden toevoegen':'Add files','Verzenden':'Send',
    'E-mail':'Email','Bericht':'Message','Telefoon':'Phone'};
  /* Blog dates come out in Dutch ("27 oktober 2026"). */
  var MM={januari:'January',februari:'February',maart:'March',april:'April',mei:'May',juni:'June',juli:'July',augustus:'August',september:'September',oktober:'October',november:'November',december:'December'};
  var MON=/\b(\d{1,2}) (januari|februari|maart|april|mei|juni|juli|augustus|september|oktober|november|december) (\d{4})\b/i;
  /* Pages written in Dutch keep a Dutch language tag. */
  var NL = /opleidingsbudget|ielts-amsterdam/.test(location.pathname);
  function fix(){
    try{
      var d=document.documentElement;
      var want = NL ? 'nl-NL' : 'en-GB';
      if(d.getAttribute('lang')!==want) d.setAttribute('lang',want);
      var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),n;
      while((n=w.nextNode())){
        var t=n.nodeValue.trim();
        /* Dutch pages keep their Dutch text, but the menu is English everywhere, so its 'Meer' still becomes 'More'. */
        if(NL && !(t==='Meer'||t==='MEER')) continue;
        if(MAP[t]) n.nodeValue=n.nodeValue.replace(t,MAP[t]);
        else if(/^Bijlagen \(\d+\)$/.test(t)) n.nodeValue=n.nodeValue.replace('Bijlagen','Attachments');
        else if(MON.test(n.nodeValue)) n.nodeValue=n.nodeValue.replace(MON,function(m,dd,mm,yy){return dd+' '+MM[mm.toLowerCase()]+' '+yy});
      }
      /* The cookie banner title is an <h1> ("Cookies"). On pages whose main heading sits inside an
         HTML section, it became the page's only H1. Make it a plain paragraph with the same look. */
      [].forEach.call(document.querySelectorAll('h1'),function(h){
        if(h.textContent.trim()!=='Cookies'||h.getAttribute('data-oe-demoted')) return;
        var p=document.createElement('p');
        for(var i=0;i<h.attributes.length;i++) p.setAttribute(h.attributes[i].name,h.attributes[i].value);
        p.setAttribute('data-oe-demoted','1');p.setAttribute('role','heading');p.setAttribute('aria-level','2');
        p.innerHTML=h.innerHTML;h.parentNode.replaceChild(p,h);
      });
    }catch(e){}
  }

  /* Menu highlight on hover (17 Dec 2026): the same orange swipe for every menu item, including
     the drop-down ones (IELTS Courses, Examiner Feedback...), on every page, even pages without the older oe-nav style. */
  try{
    if(!document.getElementById('oe-nav-all')){
      var A='[data-ux="NavLink"],[data-ux="NavLinkActive"],[data-ux="NavLinkDropdown"]',H=function(x){return A.split(',').map(function(s){return s+x}).join(',')};
      var css='@media (hover:hover) and (pointer:fine){'+A+'{position:relative;isolation:isolate}'
        +H('::before')+'{content:"";position:absolute;background:#F6D9C3;border-radius:3px 9px 4px 8px;z-index:-1;transform:scaleX(0) rotate(-1.5deg);transform-origin:left center;transition:transform .3s cubic-bezier(.2,.7,.2,1)}'
        +'[data-ux="NavLink"]::before{left:1px;right:1px;top:8px;bottom:8px}[data-ux="NavLinkActive"]::before,[data-ux="NavLinkDropdown"]::before{left:-5px;right:-5px;top:2px;bottom:2px}'
        +H(':hover::before')+'{transform:scaleX(1) rotate(-1.5deg)}'
        +'[data-ux="NavLink"]:hover,[data-ux="NavLinkDropdown"]:hover{color:#1B1B1B!important}[data-ux="NavLinkActive"]:hover{color:#B4501A!important}}'
        +'@media (hover:none),(pointer:coarse){'+A+'{transition:background .15s ease,box-shadow .15s ease,color .15s ease}'+H(':hover')+'{background:#F6D9C3!important;box-shadow:0 0 0 5px #F6D9C3;border-radius:999px;color:#C4521E!important}}'
        +'@media (prefers-reduced-motion:reduce){'+H('::before')+'{transition:none}}';
      var st=document.createElement('style');st.id='oe-nav-all';st.textContent=css;document.head.appendChild(st);
    }
  }catch(e){}
  /* Homepage only (1 Jan 2027): one line under "Get the free course" with quick links to the paid one-off services.
     It sits in the empty space below the button (position:absolute), so nothing on the page moves when it appears.
     Phones have a 48px gap there, so they get a shorter one-line version. */
  function quickLinks(){
    try{
      if(!/^\/(index\.html)?$/.test(location.pathname)||document.getElementById('oe-quick')) return;
      var b=[].filter.call(document.querySelectorAll('[data-aid="CTA_BUTTON_RENDERED"]'),function(a){return /get the free course/i.test(a.textContent)})[0];
      if(!b) return;
      if(!document.getElementById('oe-quick-css')){
        var s=document.createElement('style');s.id='oe-quick-css';
        s.textContent='#oe-quick{position:absolute;left:0;right:0;top:100%;margin:16px 0 0;font:400 16px/1.5 "DM Sans",sans-serif;color:#4A4A4A}#oe-quick a{color:#B4501A;text-decoration:underline;padding:6px 0}#oe-quick .s{display:none}@media (max-width:1439px){#oe-quick{white-space:nowrap;margin:6px 0 0;font-size:15px;line-height:22px}#oe-quick .l{display:none}#oe-quick .s{display:inline}}@media (max-width:767px){#oe-quick{margin:8px 0 0;font-size:14px;line-height:20px;white-space:nowrap}#oe-quick .l{display:none}#oe-quick .s{display:inline}}';
        document.head.appendChild(s);
      }
      var w='<a href="/ielts-writing-feedback">',k='<a href="/ielts-speaking-mock-test">',p=document.createElement('p');p.id='oe-quick';
      p.innerHTML='<span class="l">Test coming up soon? '+w+'Get your writing marked</a> or '+k+'take a Speaking mock test</a>.</span><span class="s">Test soon? '+w+'Writing feedback</a> or '+k+'mock test</a></span>';
      b.parentElement.style.position='relative';b.parentElement.appendChild(p);
    }catch(e){}
  }
  quickLinks();setTimeout(quickLinks,600);setTimeout(quickLinks,2000);
  /* Structured data (search details) for Google and AI assistants.
     The page copy lives in GoDaddy HTML sections (iframes), so this puts the facts in the real page's <head>.
     Lindsey's surname is deliberately left out (she doesn't want it on the website). No street address. */
  try{
    if(!document.getElementById('oe-site-ld')){
      var P=location.pathname.replace(/\/+$/,'')||'/', U='https://orangeenglish.nl', ORG={'@id':U+'/#org'}, ME={'@id':U+'/about#lindsey'};
      var g=[
        {'@type':['EducationalOrganization','LocalBusiness'],'@id':U+'/#org',name:'Orange English',url:U+'/',
         logo:'https://learn.orangeenglish.nl/waitlist/logo-no-ielts.png',image:'https://learn.orangeenglish.nl/waitlist/logo-no-ielts.png',
         description:'IELTS preparation, examiner-marked IELTS Writing feedback, Speaking mock tests and English lessons, online and in Amsterdam, from a former IELTS examiner.',
         email:'hello@orangeenglish.nl',founder:ME,foundingDate:'2017-10-27',
         identifier:{'@type':'PropertyValue',propertyID:'KvK',value:'69940223'},
         address:{'@type':'PostalAddress',addressLocality:'Amsterdam',addressCountry:'NL'},
         areaServed:['Amsterdam','Worldwide'],priceRange:'$18 to $179',
         sameAs:['https://www.youtube.com/@Orange-English-IELTS','https://www.instagram.com/orange_english_ielts/','https://www.facebook.com/orangeenglish123','https://www.tiktok.com/@orangeenglishielts','https://www.linkedin.com/company/orange-english/']},
        {'@type':'Person','@id':U+'/about#lindsey',name:'Lindsey',url:U+'/about',image:'https://learn.orangeenglish.nl/site-images/lindsey-avatar.jpg',
         jobTitle:'IELTS teacher and former IELTS examiner',worksFor:ORG,nationality:'British',
         knowsAbout:['IELTS','IELTS Academic Writing','IELTS Speaking','Cambridge English exams','English language teaching','Instructional design'],
         hasCredential:['DELTA','CELTA','PGCHE (Postgraduate Certificate in Higher Education)'].map(function(n){return {'@type':'EducationalOccupationalCredential',name:n}})}
      ];
      var offer=function(price,cur,name,url){var o={'@type':'Offer',price:String(price),priceCurrency:cur,url:url||U+P};if(name)o.name=name;return o};
      var lessons={'@type':'Service','@id':U+P+'#service',provider:ORG,serviceType:'English lessons',areaServed:['Amsterdam','Online'],offers:[offer(65,'EUR','60-minute one-to-one lesson, online'),offer(75,'EUR','60-minute one-to-one lesson, face to face in Amsterdam')]};
      if(P==='/free-ielts-practice'){try{document.title='Free IELTS Practice Activities for Writing and Speaking | Orange English';var md=document.querySelector('meta[name=description]');if(!md){md=document.createElement('meta');md.name='description';document.head.appendChild(md)}md.content='Free interactive IELTS practice made by a former IELTS examiner: Writing Task 1 charts and maps, Task 2 language, Speaking games and topic vocabulary. No sign-up needed.'}catch(e){}}
      if(P==='/'){g.push({'@type':'WebSite','@id':U+'/#site',name:'Orange English',url:U+'/',inLanguage:'en-GB',publisher:ORG})}
      else if(P==='/about'){g.push({'@type':'AboutPage',url:U+'/about',mainEntity:ME,about:ORG})}
      else if(P==='/ielts-writing-feedback'){g.push({'@type':'Service','@id':U+P+'#service',name:'IELTS Writing feedback from a former examiner',serviceType:'IELTS Writing marking and feedback',provider:ORG,areaServed:'Worldwide',
        description:'Every error corrected, a predicted band for each criterion, a video walkthrough and worksheets on your own mistakes, within 3 working days.',
        offers:[offer(18,'USD','Task 1'),offer(29,'USD','Task 2'),offer(39,'USD','Task 1 and Task 2')]})}
      else if(P==='/free-ielts-course'){g.push({'@type':'Course','@id':U+P+'#course',name:'Mastering Line Graphs: free IELTS Writing Task 1 course',
        description:'Six short chapters on IELTS Academic Writing Task 1 line graphs, with videos, practice and a timed task, from a former IELTS examiner.',
        provider:ORG,inLanguage:'en',isAccessibleForFree:true,educationalLevel:'Intermediate to advanced',
        offers:offer(0,'USD',null,'https://orangeenglishielts.thinkific.com/enroll/3922279?et=free'),
        hasCourseInstance:{'@type':'CourseInstance',courseMode:'online',courseWorkload:'PT20M',instructor:ME}})}
      else if(P==='/ielts-writing-course'){g.push({'@type':'Course','@id':U+P+'#course',name:'Complete IELTS Writing Course (Academic)',
        description:'Every IELTS Academic Writing question type for Task 1 and Task 2, with examiner-annotated model answers, practice, timed tasks and a mock exam. Opens in stages: Task 1 in spring 2027, then Task 2.',
        provider:ORG,inLanguage:'en',
        offers:[offer(39,'USD','Complete Course (founding member pre-order)'),offer(99,'USD','Course plus feedback on 3 answers (founding member pre-order)'),offer(139,'USD','Course plus feedback on 5 answers (founding member pre-order)')].map(function(o){o.availability='https://schema.org/PreOrder';return o}),
        hasCourseInstance:{'@type':'CourseInstance',courseMode:'online',instructor:ME}})}
      else if(P==='/free-ielts-practice'){g.push({'@type':'CollectionPage','@id':U+P+'#page',url:U+P,name:'Free IELTS practice activities',
        description:'Free interactive IELTS practice for Writing Task 1, Writing Task 2, Speaking and topic vocabulary, made by a former IELTS examiner.',
        isAccessibleForFree:true,inLanguage:'en-GB',publisher:ORG,author:ME,
        mainEntity:{'@type':'ItemList',itemListElement:[['What\'s your Task 1 band? quiz','https://learn.orangeenglish.nl/quiz/'],['Free Task 1 line graphs course',U+'/free-ielts-course'],
          ['Practise your line graph overview',U+'/blog/f/practise-your-ielts-line-graph-overview-3-interactive-activities'],['Don\'t Say Umm: an IELTS Speaking game',U+'/blog/f/dont-say-umm-an-ielts-speaking-game-for-class-or-a-study-buddy'],
          ['F and V pronunciation practice',U+'/blog/f/f-and-v-in-english-minimal-pairs-pronunciation-practice']].map(function(x,i){return {'@type':'ListItem',position:i+1,name:x[0],url:x[1]}})}})}
      else if(P==='/ielts-preparation'){lessons.name='One-to-one IELTS preparation';lessons.serviceType='IELTS preparation lessons';g.push(lessons)}
      else if(P==='/english-tutor-amsterdam'){lessons.name='English tutor in Amsterdam';g.push(lessons)}
      else if(P==='/business-english'){lessons.name='Business English lessons';lessons.serviceType='Business English lessons';g.push(lessons)}
      var ld=document.createElement('script');ld.type='application/ld+json';ld.id='oe-site-ld';
      ld.textContent=JSON.stringify({'@context':'https://schema.org','@graph':g});document.head.appendChild(ld);
    }
  }catch(e){}
  /* Give each embedded section a title for screen readers, taken from its own heading. */
  function titles(){
    try{[].forEach.call(document.querySelectorAll('iframe:not([title])'),function(f){
      var h=null;try{h=f.contentDocument&&f.contentDocument.querySelector('h1,h2,h3')}catch(e){}
      var t=h&&h.textContent.replace(/\s+/g,' ').trim();
      if(t)f.setAttribute('title',t.slice(0,80));
    })}catch(e){}
  }
  /* Alt text for images that GoDaddy gives no alt box for (section images) and blog images uploaded without one. */
  var PAGE_ALT={
    '/business-english':'Example Business English lesson card on disagreeing politely in meetings, with phrases to avoid and better ones to use',
    '/ielts-preparation':'Example IELTS Writing feedback with a band for each criterion: Task response 7, Coherence and cohesion 7, Lexical resource 6.5, Grammatical range and accuracy 5.5',
    '/free-ielts-course':'A page from the free line graph course: an activity asking which statements to include in a Task 1 answer'
  };
  var BLOG_ALT=[
    ['task2-opinion-cover','Cover: Band 7, 8 or 9? IELTS Writing Task 2 opinion essay on phones at school, three answers compared'],
    ['task2-discussion-cover','Cover: Band 7, 8 or 9? IELTS Writing Task 2 discussion essay on learning to cook, three answers compared'],
    ['task2-advantages-disadvantages-cover','Cover: Band 7, 8 or 9? IELTS Writing Task 2 advantages and disadvantages essay on free fares and fewer buses'],
    ['task2-problem-solution-cover','Cover: Band 7, 8 or 9? IELTS Writing Task 2 problem and solution essay on repairing or replacing appliances'],
    ['task2-two-part-cover','Cover: Band 7, 8 or 9? IELTS Writing Task 2 two-part question on the history of your home'],
    ['header-ielts-changes-2027','Cover image: IELTS changes in 2027, what\u2019s new and what stays the same'],
    ['ielts-writing-task-2-topics-2027-featured','Cover image: 15 IELTS Writing Task 2 essay topics for 2027, with opinion, discussion and problem-solution questions'],
    ['ielts-speaking-topics-2027-featured','Cover image: 15 IELTS Speaking topics to practise for 2027, with Parts 1 and 2'],
    ['f-and-v-cover','F and V pronunciation practice: top teeth on the bottom lip, with the minimal pairs fan, van, safe and save'],
    ['ielts-speaking-game-dont-say-umm','Cover image: Don\u2019t Say \u201cUmm\u201d, a fluency game for class or a study buddy'],
    ['blob-b24de09','A bright Amsterdam study with a laptop, an orange chair and a canal view'],
    ['IELTS Courses amsterdam and online','A desk with a laptop and an orange chair by a window overlooking an Amsterdam canal'],
    ['stock/6211','A budget spreadsheet with charts, a calculator and a pen'],
    ['Cambridge exam preparation','A student studying at a desk with books'],
    ['orange-english-speaking-part-2','IELTS Speaking Part 2: how to keep talking for two minutes, a simple plan for the long turn'],
    ['Conversational English Amsterdam','Three people chatting in English over coffee and laptops in a bright Amsterdam room'],
    ['orange-english-true-false-not-given','IELTS Reading True, False, Not Given: why it catches everyone out'],
    ['orange-english-task-2-essay-types','IELTS Writing Task 2: how to recognise all five essay types'],
    ['orange-english-academic-or-general','IELTS Academic or General Training: which test do you need?'],
    ['orange-english-band-score-calculation','How your IELTS band score is calculated and rounded'],
    ['ielts practice with buddy 1','Two people practising an IELTS Speaking test together at a table'],
    ['Practice IELTS with a buddy','A study buddy plays the examiner in a practice IELTS Speaking test'],
    ['on location business english training-6c3a730','A Business English trainer working one-to-one with a client in an Amsterdam office'],
    ['on location business english training amsterd','A professional at a desk in an Amsterdam office with a canal view'],
    ['articles in IELTS 1','A notebook and pen with the title Using Articles (a, an, the) Accurately in IELTS Writing'],
    ['a the zero article ielts writing 2','Abstract glass shapes standing for a, an, the and the zero article'],
    ['Mastering prepositions for IELTS writing task','A laptop showing an article on prepositions for describing data in IELTS Writing Task 1'],
    ['Line graphs IELTS 3','A laptop on a desk showing a rising line graph'],
    ['Line graphs IELTS','A simple line graph drawn over a bar chart'],
    ['of or in prepositions IELTS data','Two glass jars filled to different levels, showing proportions'],
    ['7 mistakes with business english','Cover image: 7 mistakes you\u2019re making with Business English and how to fix them'],
    ['business english confidence','Two professionals talking in a meeting'],
    ['business english clarity','A phone showing the word Clarity beside notes on a desk'],
    ['modal verbs ielts 1','A student at a laptop working on IELTS Writing Task 2']
  ];
  function alts(){
    try{
      var P2=location.pathname.replace(/\/+$/,''),pa=PAGE_ALT[P2];
      if(pa)[].forEach.call(document.querySelectorAll('img[data-aid="FLEX_IMG"]'),function(i){if(!(i.getAttribute('alt')||'').trim())i.setAttribute('alt',pa)});
      [].forEach.call(document.querySelectorAll('img'),function(i){if(!(i.getAttribute('alt')||'').trim()&&/lindsey-hero/.test(i.getAttribute('src')||i.currentSrc||''))i.setAttribute('alt','Lindsey, a former IELTS examiner and the teacher behind Orange English')});
      if(/^\/blog\/f\//.test(P2)){
        var h=document.querySelector('[data-ux=BlogMainHeading]'),tt=h?h.textContent.trim():'';
        [].forEach.call(document.querySelectorAll('[data-ux=BlogContent] img'),function(i){
          if((i.getAttribute('alt')||'').trim())return;
          var s='';try{s=decodeURIComponent(i.getAttribute('src')||i.currentSrc||'')}catch(e){s=i.getAttribute('src')||''}
          var a='';for(var k=0;k<BLOG_ALT.length;k++){if(s.indexOf(BLOG_ALT[k][0])>-1){a=BLOG_ALT[k][1];break}}
          if(!a&&tt)a='Illustration for '+tt;
          if(a)i.setAttribute('alt',a);
        });
      }
    }catch(e){}
  }
  /* Smaller cookie banner (1 Jan 2027). On phones it waits for the first scroll, so it doesn't cover the
     main button on arrival. Nothing is switched on until someone clicks Accept, whether or not they have seen it. */
  try{
    var H=document.documentElement,B='[data-aid="FOOTER_COOKIE_BANNER_RENDERED"]';
    var cs=document.createElement('style');cs.id='oe-cookie-css';
    cs.textContent=B+'{padding:12px 16px!important;min-height:0!important}'+B+'>[data-aid="FOOTER_COOKIE_TITLE_RENDERED"]{display:none!important}'
      +B+'>[data-aid="FOOTER_COOKIE_MESSAGE_RENDERED"]{margin:0 0 10px!important;padding:0!important;font-size:14px!important;line-height:20px!important;max-height:none!important}'+B+' span,'+B+' span a{font-size:14px!important;line-height:20px!important}'
      +B+'>[data-ux="Block"]{display:flex!important;gap:10px!important;margin:0!important;padding:0!important}'
      +B+'>[data-ux="Block"]>a{flex:1 1 0!important;width:auto!important;min-width:0!important;min-height:44px!important;margin:0!important;padding:0 12px!important;display:flex!important;align-items:center;justify-content:center}'
      +'@media (min-width:768px){'+B+'{width:330px!important'+(/^\/(index\.html)?$/.test(location.pathname)?';right:auto!important;left:24px!important':'')+'}}'
      +'@media (max-width:767px){html.oe-cookie-wait '+B+'{visibility:hidden!important}}';
    document.head.appendChild(cs);
    var show=function(){H.classList.remove('oe-cookie-wait');window.removeEventListener('scroll',onS);setTimeout(cookie,50)},onS=function(){if(window.pageYOffset>40)show()};
    if(window.pageYOffset<=40){H.classList.add('oe-cookie-wait');window.addEventListener('scroll',onS,{passive:true});
      /* A page too short to scroll shows it straight away. */
      setTimeout(function(){if(H.scrollHeight<=window.innerHeight+80)show()},2500)}
  }catch(e){}
  function cookie(){
    try{
      var b=document.querySelector('[data-aid="FOOTER_COOKIE_BANNER_RENDERED"]');
      if(!b){if(document.body.style.paddingBottom)document.body.style.paddingBottom='';return}
      var acc=b.querySelector('[data-aid="FOOTER_COOKIE_CLOSE_RENDERED"]'),dec=b.querySelector('[data-aid="FOOTER_COOKIE_DECLINE_RENDERED"]');
      if(acc&&dec&&acc.parentElement===dec.parentElement&&(dec.compareDocumentPosition(acc)&4))dec.parentElement.insertBefore(acc,dec);
      var m=b.querySelector('[data-aid="FOOTER_COOKIE_MESSAGE_RENDERED"] span');
      if(m&&!b.getAttribute('data-oe-short')){b.setAttribute('data-oe-short','1');b.setAttribute('role','region');b.setAttribute('aria-label','Cookies');
        m.innerHTML='Orange English uses analytics and marketing cookies. Is that OK? <a href="/privacy-policy" style="color:inherit;text-decoration:underline">Privacy policy</a>'}
      var br=b.getBoundingClientRect(),vis=br.height>0&&br.top<window.innerHeight-5&&br.bottom>5&&getComputedStyle(b).display!=='none'&&getComputedStyle(b).visibility!=='hidden';
      var pb=vis?Math.ceil(br.height)+'px':'';
      if(document.body.style.paddingBottom!==pb)document.body.style.paddingBottom=pb;
    }catch(e){}
  }
  /* Screen readers (1 Jan 2027). Nothing changes visually.
     1. Social icons: GoDaddy reads them out in Dutch ("Sociale Facebook-link").
     2. Logo: read out as "Orange English, undefined".
     3. Headings that skip a level (H2 then H4) get the right level, and small labels above a heading (H6) stop counting as headings. */
  /* Footer copyright always shows the current year */
  function year(){
    try{
      var y=Math.max(2027,new Date().getFullYear()),f=document.querySelectorAll('footer,[data-aid*=FOOTER],[data-ux*=Footer]');
      [].forEach.call(f,function(r){
        var t=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),n;
        while(n=t.nextNode()){var v=n.nodeValue.replace(/(Copyright\s*©\s*)20\d\d/,'$1'+y);if(v!==n.nodeValue)n.nodeValue=v}
      });
    }catch(e){}
  }
  function a11y(){
    try{
      var NET=['Facebook','Instagram','TikTok','YouTube','LinkedIn','Pinterest'],put=function(e,k,v){if(e.getAttribute(k)!==v)e.setAttribute(k,v)};
      [].forEach.call(document.querySelectorAll('[aria-label],[alt],[title]'),function(e){
        ['aria-label','alt','title'].forEach(function(k){
          var v=e.getAttribute(k);if(!v)return;
          if(/,\s*undefined$/.test(v)){put(e,k,'Orange English home');return}
          var m=/^Sociale (.+?)-link$/.exec(v)||(e.tagName==='A'&&NET.indexOf(v)>-1?[v,v]:null);
          if(m)put(e,k,'Orange English '+(NL?'op ':'on ')+m[1]);
        });
      });
      if(/^\/blog(\/|$)/.test(location.pathname)) return;
      var st=[];
      [].forEach.call(document.querySelectorAll('h1,h2,h3,h4,h5,h6'),function(h){
        var n=+h.tagName.charAt(1);
        if(h.closest('[data-aid="FOOTER_COOKIE_BANNER_RENDERED"]')) return;
        if(n===6){put(h,'role','paragraph');if(h.hasAttribute('aria-level'))h.removeAttribute('aria-level');return}
        while(st.length&&st[st.length-1][0]>=n) st.pop();
        var want=n<=2?n:Math.min(n,(st.length?st[st.length-1][1]:1)+1);
        st.push([n,want]);
        if(want!==n||h.hasAttribute('aria-level')) put(h,'aria-level',String(want));
        if(want!==n) put(h,'role','heading');
      });
    }catch(e){}
  }
  fix();titles();alts();cookie();a11y();year();
  var q=null;document.addEventListener('click',function(){setTimeout(cookie,400);setTimeout(cookie,1200)},true);setTimeout(cookie,1500);setTimeout(cookie,4000);
  new MutationObserver(function(){ if(q) return; q=setTimeout(function(){q=null;fix();titles();alts();cookie();a11y();year();},150); })
    .observe(document.documentElement,{childList:true,subtree:true,characterData:true});
})();
