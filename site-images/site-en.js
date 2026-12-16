/* Orange English: English labels and language for every orangeenglish.nl page.
   GoDaddy builds the site with a Dutch locale, so it adds a few built-in labels in Dutch
   ("Meer" in the menu, "Alle berichten") and marks pages as nl-NL.
   Loaded from a small HTML section on each page. Safe to load twice. */
(function(){
  if (window.__oeSiteEn) return; window.__oeSiteEn = true;
  var MAP = {'Meer':'More','MEER':'MORE','Alle berichten':'All articles'};
  function fix(){
    try{
      var d=document.documentElement;
      if(!/opleidingsbudget/.test(location.pathname) && d.getAttribute('lang')!=='en-GB') d.setAttribute('lang','en-GB');
      var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),n;
      while((n=w.nextNode())){
        var t=n.nodeValue.trim();
        if(MAP[t]) n.nodeValue=n.nodeValue.replace(t,MAP[t]);
      }
    }catch(e){}
  }
  fix();
  var q=null;
  new MutationObserver(function(){ if(q) return; q=setTimeout(function(){q=null;fix();},150); })
    .observe(document.documentElement,{childList:true,subtree:true,characterData:true});
})();
