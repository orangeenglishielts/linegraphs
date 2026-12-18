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
        if(NL) continue;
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
  fix();
  var q=null;
  new MutationObserver(function(){ if(q) return; q=setTimeout(function(){q=null;fix();},150); })
    .observe(document.documentElement,{childList:true,subtree:true,characterData:true});
})();
