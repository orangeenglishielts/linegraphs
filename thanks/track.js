/* Orange English: record a sale in Google Analytics when Stripe sends a buyer to a thank-you page.
   Stripe adds ?item=...&value=...&currency=...&sid=<checkout session id>. Each session is counted once. */
(function(w,d){
  try{
    var q=new URLSearchParams(w.location.search),sid=q.get('sid')||'',item=q.get('item')||'unknown',val=parseFloat(q.get('value')||'0'),cur=(q.get('currency')||'USD').toUpperCase();
    if(!sid||/CHECKOUT_SESSION_ID/.test(sid))return;
    var key='oe-sale-'+sid;try{if(w.localStorage.getItem(key))return;w.localStorage.setItem(key,'1')}catch(e){}
    function fire(){try{w.gtag('event','purchase',{transaction_id:sid,value:val,currency:cur,items:[{item_id:item,item_name:item,price:val,quantity:1}]})}catch(e){}}
    if(w.gtag)fire();else{var s=d.createElement('script');s.src='https://learn.orangeenglish.nl/site-images/oe-ga.js';s.onload=fire;d.head.appendChild(s)}
    /* tidy the address bar so the session id isn't shared if the page is copied */
    try{w.history.replaceState(null,'',w.location.pathname)}catch(e){}
  }catch(e){}
})(window,document);
