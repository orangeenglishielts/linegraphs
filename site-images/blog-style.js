/* Orange English blog styling for orangeenglish.nl (GoDaddy). Loaded by an HTML section on the homepage.
   GoDaddy rebuilds that section's iframe after the page loads, so this file re-adds itself to the main page and runs there. */
(function(){try{
if(location.href==='about:srcdoc'){var pd=window.parent.document;if(!/godaddy\.com/.test(window.parent.location.hostname)&&!pd.getElementById('oe-blog-js')){var sc=pd.createElement('script');sc.id='oe-blog-js';sc.src=(document.currentScript&&document.currentScript.src)||'https://learn.orangeenglish.nl/site-images/blog-style.js';pd.head.appendChild(sc)}return}
var w=window,d=document;
if(w.__oeBlog)return; w.__oeBlog=1;
/* Blog pages don't have the site-wide English fix section, so load it here (Meer, Ondersteund door, Dutch dates) */
try{if(!w.__oeSiteEn&&!d.getElementById('oe-site-en')){var se=d.createElement('script');se.id='oe-site-en';se.src='https://learn.orangeenglish.nl/site-images/site-en.js';d.head.appendChild(se)}}catch(e){}
/* Layout shift: keep the post hidden until run() has restyled it (at most 1 s), so the title, byline and contents box don't make the text jump */
try{if(/^\/(blog\/)?f\//.test(w.location.pathname)){var hs=d.createElement('style');hs.id='oe-wait-css';hs.textContent='html.oe-wait [data-ux=BlogMain]{visibility:hidden!important}';d.head.appendChild(hs);d.documentElement.classList.add('oe-wait');setTimeout(function(){d.documentElement.classList.remove('oe-wait')},1000)}}catch(e){}
/* Old /f/ post addresses: GoDaddy serves them with the homepage title and canonical, so send them to the /blog/f/ address with a real redirect (drops ?blogcategory). */
try{var nav0=w.performance&&performance.getEntriesByType&&performance.getEntriesByType('navigation')[0];var p0=nav0?new URL(nav0.name).pathname:w.location.pathname;if(/^\/f\/[^\/]+/.test(p0)){w.location.replace(w.location.origin+'/blog'+p0);return}}catch(e){}
/* Orange English interactive blog exercises.
   Loaded by blog-style.js on post pages. The plain exercise stays in the post text,
   so search engines and readers without JavaScript still get it. */
(function(){
var w=window,d=document;
var DRILLS=[
{title:/speaking questions 2027/i,head:/^Test yourself/i,until:/^Be ready for the conversation/i,steps:[
 {type:'sort',title:'Step 1: Too short, overprepared or natural?',intro:'Read each Part 1 answer. What kind of answer is it?',opts:['Too short','Overprepared','Natural'],items:[
  {t:'Do you like reading? “Yes.”',a:0,why:'A direct answer is good, but give the examiner something more: a reason, an example or a contrast.'},
  {t:'Do you like reading? “Reading constitutes an indispensable pastime that enriches the intellect.”',a:1,why:'This sounds like a memorised essay sentence, not a reply to a friendly question.'},
  {t:'Do you like reading? “I do, mostly on the train to work. It’s about the only time I get to read without interruptions.”',a:2,why:'A direct answer plus a real detail, in natural spoken English.'},
  {t:'How often do you use public transport? “Public transport is an essential component of urban infrastructure.”',a:1,why:'It doesn’t answer “how often”, and nobody talks like this in conversation.'},
  {t:'How often do you use public transport? “Most days, actually. I take the tram to work because parking in the city centre is so expensive.”',a:2,why:'It answers the question first, then adds a reason.'},
  {t:'How often do you use public transport? “Not often.”',a:0,why:'Fine as a start. Now say why, or when you do use it.'}]},
 {type:'tap',title:'Step 2: Find the word that claims too much',intro:'In Part 3, tap the word that would be hard to defend.',items:[
  {s:'Everyone uses AI to do their homework now.',a:'Everyone',why:'Can you defend “everyone”? “Many students” or “some students” is easier to support.'},
  {s:'Older people never learn new technology.',a:'never',why:'One exception breaks “never”. Try “may find it harder to learn”.'},
  {s:'Working from home is always more productive.',a:'always',why:'It depends on the person and the job. Try “can be” or “is often”.'}]},
 {type:'pick',title:'Step 3: Which Part 3 answer is better developed?',intro:'Choose the answer that explains the idea best.',items:[
  {q:'Why do some people prefer flexible working?',o:[['Because it is flexible.',0,'This repeats the question and explains nothing.'],['One reason is that it lets parents fit work around school times. That said, it may not suit people who need a clear routine.',1,'A reason, a specific group of people and a qualification.'],['Flexible working is the best thing in the modern world for everyone.',0,'A big claim with no reason or example.']]},
  {q:'What can younger and older people learn from each other?',o:[['Older people can learn technology and younger people can learn things.',0,'“Things” is too vague to tell the examiner anything.'],['Everyone can learn everything from everyone.',0,'This sounds positive but says nothing specific.'],['Quite a lot, I think. Younger people might help grandparents use video calls, while older people often have practical skills, like cooking or repairing things, that younger people may never have learned.',1,'Both directions, with a clear example of each.']]}]},
 {type:'write',title:'Step 4: Make this Part 1 answer more natural',intro:'Question: Do you prefer making plans or being spontaneous? Answer: “I prefer making plans.” Write a better answer.',model:'I usually like to plan, especially for things like holidays, because I don’t enjoy last-minute stress. But at weekends I’m happy to see what happens.',note:'Your answer will be different, and that’s the point. Check it against the list below.',check:['I answered the question directly','I added a reason, example or contrast','It sounds like speech, not an essay']}]},

{title:/don.t know what to say/i,head:/^Try it/i,until:/^Notice how the answer/i,imgs:[{before:/^You don.t need a statistic/,src:'ideas-room-to-grow.png',alt:'Three growing cards showing a claim about cycling developed by asking how, who and when'},{before:/^For cycling, you might consider/,src:'ideas-zoom-out.png',alt:'Nested circles from individual through community, regional and national to global'}],steps:[
 {type:'sort',title:'Step 1: Repeated or developed?',intro:'Does each sentence explain the idea, or just say it again?',opts:['Repeated','Developed'],items:[
  {t:'Exercise is healthy because it is good for your body.',a:0,why:'"Healthy" and "good for your body" say the same thing, so we learn nothing new.'},
  {t:'Walking to school can help children stay active because it builds exercise into their day.',a:1,why:'This explains how the benefit happens.'},
  {t:'Libraries are useful because they are helpful places.',a:0,why:'"Useful" and "helpful" repeat each other. What can people do there?'},
  {t:'Public libraries can support students who have no quiet place to study at home.',a:1,why:'This names a group of people and a reason the library matters to them.'}]},
 {type:'build',title:'Step 2: Build your own idea',intro:'Start with this statement: Public parks are useful for communities. Make a quick note for each question.',qs:['What can people do in a park?','Who might particularly benefit?','Why does that matter?'],
  out:'Now turn your notes into two or three connected sentences.',model:'Public parks provide space for people to exercise and spend time outdoors without paying an entrance fee. This can be particularly useful for families who do not have a garden, as children have somewhere to play close to home.',
  check:['I named a specific benefit','I said who benefits','I explained why it matters','I didn’t need a statistic']}]},
{title:/sound more academic/i,head:/^Try it/i,until:/^These are possible rewrites/i,steps:[
 {type:'pick',title:'Step 1: Choose the best broader version',intro:'Keep the meaning, but avoid suggesting that everyone has the same experience.',items:[
  {q:'My sister studies online because she needs to fit her course around her job.',o:[['Everyone who works should study online.',0,'That turns one person’s situation into a rule for everyone.'],['Online study can help people fit education around their work commitments.',1,'The personal detail has gone, and "can" keeps the claim careful.'],['My sister finds online study very convenient for her job.',0,'This is still about your sister, not the wider issue.']]},
  {q:'My dad drives to work because there isn’t a bus early enough.',o:[['Workers may depend on cars when public transport does not operate at the times they need.',1,'This keeps the idea and shows when it applies.'],['Buses are useless.',0,'One missing early bus doesn’t show that.'],['My dad has to use his car every day.',0,'This is still a personal detail.']]},
  {q:'My friend gets distracted by notifications when she’s doing homework.',o:[['Phones destroy every student’s concentration.',0,'"Destroy" and "every" claim far more than your example shows.'],['My friend is always on her phone.',0,'This moves away from the point and stays personal.'],['Phone notifications can interrupt students’ concentration while they are studying.',1,'The idea is the same, and now it’s about a wider issue.']]}]},
 {type:'write',title:'Step 2: Now write your own',intro:'Rewrite this one yourself: My grandmother finds shopping apps difficult to use.',model:'Some older adults may find shopping apps difficult to use, particularly if they are unfamiliar with the technology.',note:'You could also write "people who are unfamiliar with the technology" if age is not relevant to your argument.',check:['I removed the personal detail','I didn’t claim it’s true of everyone','I kept the original meaning']}]},
{title:/careful language/i,head:/^Try it/i,until:/^Notice that the rewrites/i,steps:[
 {type:'tap',title:'Step 1: Find the word that claims too much',intro:'Tap the word you would find hardest to defend.',items:[
  {s:'All teenagers spend too much time online.',a:'All',why:'Can you defend "all"? "Many" or "some" is easier to support, if it fits what you mean.'},
  {s:'Online courses are always cheaper than classroom courses.',a:'always',why:'One exception breaks "always". Try "can be" or "are often".'},
  {s:'Nobody reads printed newspapers now.',a:'Nobody',why:'You don’t have to look far for an exception. "Fewer people" is more accurate.'}]},
 {type:'pick',title:'Step 2: Pick the most careful claim',intro:'Which sentence gives the reader a claim you could defend?',items:[
  {q:'Social media makes teenagers anxious.',o:[['Social media always makes every teenager anxious.',0,'This makes the claim even larger.'],['Social media can contribute to anxiety among some teenagers.',1,'"Can" and "some" keep the claim proportionate.'],['It might perhaps be possible that social media could potentially affect some teenagers.',0,'This is so cautious that the point gets lost.']]},
  {q:'Free public transport will stop people driving.',o:[['Free public transport may encourage some drivers to switch, especially if services are reliable and convenient.',1,'It adds a condition as well as a hedge, so the idea goes further.'],['Free public transport will stop everyone driving.',0,'"Everyone" makes this easier to disprove.'],['Free public transport is good.',0,'This is vague, and we lose the actual claim.']]}]},
 {type:'write',title:'Step 3: Now write your own',intro:'Rewrite this statement: University graduates earn more money than people without degrees.',model:'A university degree can improve earning prospects in some occupations, although earnings also depend on factors such as experience and industry.',check:['I used a word such as can, may or some','I added a condition or explanation','My point is still clear']}]},
{title:/nowadays/i,head:/^Try it/i,until:/^Neither needs/i,steps:[
 {type:'sort',title:'Step 1: Specific or rehearsed?',intro:'Could this opening fit almost any essay, or does it start with a particular topic?',opts:['Rehearsed','Specific'],items:[
  {t:'In today’s modern world, technology is very important.',a:0,why:'This could open hundreds of essays, and it tells us very little.'},
  {t:'Heavy traffic can make city centres noisy and difficult for pedestrians to navigate.',a:1,why:'We immediately know the topic and the problem.'},
  {t:'Nowadays, there are many advantages and disadvantages to everything.',a:0,why:'It doesn’t tell us what the essay is about.'},
  {t:'Online courses allow people to study without travelling to a classroom.',a:1,why:'This gives us something specific to build on.'}]},
 {type:'pick',title:'Step 2: Match the opening',intro:'Which starting point has the writer used?',items:[
  {q:'Digital technology has expanded the ways in which university courses can be delivered.',o:[['A change over time',1,'The present perfect links a development to the present.'],['A practical issue',0,'Look at what the sentence describes: something that has changed.'],['The debate itself',0,'Nobody is disagreeing yet.']]},
  {q:'Attending university in person can be difficult for students who live far from campus.',o:[['A change over time',0,'Nothing here describes a change.'],['A practical issue',1,'It shows why the topic matters to real people.'],['The debate itself',0,'It raises a problem, but not a disagreement.']]},
  {q:'Whether online courses can fully replace classroom teaching remains a subject of debate.',o:[['A current situation',0,'It does describe now, but look at what it focuses on.'],['A practical issue',0,'It names the disagreement, not a problem people face.'],['The debate itself',1,'It introduces what people disagree about.']]}]},
 {type:'write',title:'Step 3: Write two openings',intro:'Some people think city centres should have fewer private cars. To what extent do you agree or disagree? Write one sentence that introduces a problem, and one that introduces the debate.',model:'1. Heavy traffic can make city centres noisy and difficult for pedestrians to navigate.\n2. Restricting private cars in city centres raises questions about convenience, accessibility and the quality of public spaces.',check:['Neither sentence needs "Nowadays"','Each is about city centres and cars','I could build an introduction on it']}]},
{title:/countable and uncountable/i,head:/^Practice: correct the mistakes/i,until:/^Next time you check your writing/i,steps:[
 {type:'tap',title:'Step 1: Find the mistake',intro:'Each sentence has one mistake. Tap the word that is wrong.',items:[
  {s:'She gave me many useful advices.',a:'advices',why:'"Advice" is uncountable, so it has no plural: "a lot of useful advice" or "some useful advice".'},
  {s:'The amount of cars increased sharply.',a:'amount',why:'Cars are countable, so use "the number of cars".'},
  {s:'There were less people in the city centre in 2020.',a:'less',why:'"People" is countable, so use "fewer people".'},
  {s:'The new equipments were expensive.',a:'equipments',why:'"Equipment" is uncountable: "The new equipment was expensive."'},
  {s:'The information were not reliable.',a:'were',why:'Uncountable nouns take a singular verb: "The information was not reliable."'},
  {s:'He has an experience of working in hospitals.',a:'an',why:'Here "experience" means experience in general, so it is uncountable: "He has experience of working in hospitals."'}]},
 {type:'sort',title:'Step 2: The number or the amount?',intro:'Choose the right phrase for each noun.',opts:['the number of','the amount of'],items:[
  {t:'______ students',a:0,why:'You can count students, so use "the number of".'},
  {t:'______ energy',a:1,why:'Energy is uncountable, so use "the amount of".'},
  {t:'______ rubbish',a:1,why:'Rubbish is uncountable. You could count "bags of rubbish", though.'},
  {t:'______ flights',a:0,why:'Flights are countable: one flight, two flights.'},
  {t:'______ traffic',a:1,why:'Traffic is uncountable. To count it, talk about "the number of vehicles".'},
  {t:'______ tourists',a:0,why:'Tourists are countable, so use "the number of".'}]}]},
{title:/comparatives and superlatives/i,head:/^Practice: complete the sentences/i,until:/^Keep practising/i,steps:[
 {type:'pick',title:'Step 1: Complete the sentences',intro:'Use these fictional figures for one city in 2020. Commuters travelling by car: 48%. By bus: 24%. By bicycle: 16%. By train: 12%.',items:[
  {q:'The car was ______ popular form of transport.',o:[['more',0,'"More" compares two things. The car is the top of the whole group.'],['the most',1,'The car had the highest figure, 48%, so we need the superlative with "the".'],['most',0,'A superlative needs "the" here: "the most popular".']]},
  {q:'Buses were ______ popular than bicycles.',o:[['the most',0,'"Than" tells you this is a comparison of two things, so use a comparative.'],['more',1,'24% is higher than 16%, and "than" needs a comparative.'],['most',0,'"Than" needs a comparative, not a superlative.']]},
  {q:'Twice ______ many commuters travelled by car ______ by bus.',o:[['as … as',1,'48% is twice 24%, and multiples use "twice as many … as".'],['more … than',0,'"Twice more than" is a common mistake. Use "twice as many … as".'],['so … as',0,'"So … as" isn’t used for multiples.']]},
  {q:'The train was ______ popular option.',o:[['the least',1,'12% is the lowest figure, so use "the least popular".'],['less',0,'There is no "than", and the train is the lowest of the whole group.'],['the fewest',0,'"Fewest" goes with countable nouns ("the fewest commuters"), not adjectives like "popular".']]}]},
 {type:'tap',title:'Step 2: Find the mistake',intro:'Each sentence has one mistake. Tap the word that is wrong, or the word where something is missing.',items:[
  {s:'The figure for men was more higher than the figure for women.',a:'more',why:'Don’t double up: "higher" is already a comparative.'},
  {s:'Japan had highest rate in the group.',a:'highest',why:'A superlative needs "the": "Japan had the highest rate in the group."'},
  {s:'Sales in 2020 were lower than 2010.',a:'2010',why:'Compare like with like: "lower than in 2010", so you compare sales in 2020 with sales in 2010.'},
  {s:'Less people cycled than drove.',a:'Less',why:'"People" is countable, so use "fewer people".'}]}]},
];
var CSS=".oe-d{font-family:'DM Sans',Arial,sans-serif;display:grid;gap:22px;margin:14px 0 8px}"
+".oe-ds{background:#fff;border-radius:16px;padding:18px;display:grid;gap:12px}"
+".oe-post .oe-ds h3.oe-dt{margin:0!important;font-size:20px!important;line-height:1.25!important}"
+".oe-post .oe-ds p{margin:0!important;font-size:17px!important;line-height:1.5!important}"
+".oe-post .oe-ds .oe-qt{font-weight:700;color:#292929!important}"
+".oe-di{display:grid;gap:8px;border-top:1px solid #E7DFD3;padding-top:12px}.oe-di:first-of-type{border-top:0;padding-top:0}"
+".oe-dr{display:flex;flex-wrap:wrap;gap:8px}"
+".oe-db{font:700 15.5px 'DM Sans',Arial,sans-serif;line-height:1.3;text-align:left;padding:10px 16px;border-radius:14px;border:2px solid #E7DFD3;background:#fff;color:#292929;cursor:pointer;min-height:44px}"
+".oe-db:hover:not([disabled]){border-color:#C4521E}.oe-db:focus-visible{outline:3px solid #292929;outline-offset:2px}"
+".oe-db[disabled]{cursor:default;color:#292929}.oe-db.ok{border-color:#3F8A57;background:#EEF6F0}.oe-db.no{border-color:#B8392B;background:#FBEDEA}"
+".oe-dw{display:block;width:100%}.oe-db.oe-go{background:#C4521E;border-color:#C4521E;color:#fff;border-radius:999px;justify-self:start}"
+".oe-post .oe-df{font-size:16px!important;padding:10px 14px;border-radius:12px;background:#FBF1E8}.oe-post .oe-df b{color:#2F6A40}.oe-post .oe-df.no b{color:#A3361A}"
+".oe-dta{width:100%;box-sizing:border-box;min-height:72px;padding:12px 14px;border:2px solid #E7DFD3;border-radius:12px;font:16px/1.5 'DM Sans',Arial,sans-serif;color:#292929;background:#FBF6EF;resize:vertical}"
+".oe-dta:focus{outline:0;border-color:#C4521E}"
+".oe-dl{font-weight:700;font-size:16px;color:#292929;display:block;margin-bottom:6px}"
+".oe-dc{display:flex;gap:10px;align-items:flex-start;font-size:16px;line-height:1.4;color:#3A3530;cursor:pointer}.oe-dc input{width:20px;height:20px;margin:1px 0 0;accent-color:#3F8A57;flex:none}"
+".oe-dw2{display:inline-block;padding:2px 4px;margin:0 1px;border:0;border-radius:6px;background:transparent;font:inherit;font-size:18px;line-height:1.6;color:#292929;cursor:pointer;border-bottom:2px dotted #D9C9B7}"
+".oe-dw2:hover:not([disabled]){background:#FBF1E8}.oe-dw2:focus-visible{outline:3px solid #292929}.oe-dw2[disabled]{cursor:default;border-bottom-color:transparent}.oe-dw2.ok{background:#EEF6F0;color:#2F6A40;font-weight:700}.oe-dw2.no{background:#FBEDEA;text-decoration:line-through}"
+".oe-post .oe-dsc{font-weight:700;color:#8A5A3C!important;font-size:15px!important}";
function el(t,c,x){var e=d.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function ev(n){try{if(w.gtag)w.gtag('event',n,{page_path:w.location.pathname})}catch(e){}}
function fb(box,good,txt){var f=el('p','oe-df'+(good?'':' no'));var b=el('b','',good?'You’re right. ':'Not quite. ');f.appendChild(b);f.appendChild(d.createTextNode(txt));box.appendChild(f);ev('blog_exercise_answer')}
function score(s,total){var p=el('p','oe-dsc');p.hidden=true;s.appendChild(p);var got=0,done=0;return function(ok){done++;if(ok)got++;if(done===total){p.hidden=false;p.textContent='You got '+got+' out of '+total+'.'}}}
function btnBox(s,labels,right,cls,onDone,why){var r=el('div','oe-dr');var box=s;var bs=labels.map(function(l,i){var b=el('button','oe-db'+(cls||''),l);b.type='button';b.addEventListener('click',function(){bs.forEach(function(x){x.disabled=true});var ok=right(i);b.classList.add(ok?'ok':'no');if(!ok)bs.forEach(function(x,j){if(right(j))x.classList.add('ok')});fb(box,ok,why(i));onDone(ok)});r.appendChild(b);return b});box.appendChild(r)}
function sort(s,st){var sc;st.items.forEach(function(it){var i=el('div','oe-di');i.appendChild(el('p','oe-qt',it.t));btnBox(i,st.opts,function(k){return k===it.a},'',function(ok){sc(ok)},function(){return it.why});s.appendChild(i)});sc=score(s,st.items.length)}
function pick(s,st){var sc;st.items.forEach(function(it){var i=el('div','oe-di');i.appendChild(el('p','oe-qt',it.q));btnBox(i,it.o.map(function(o){return o[0]}),function(k){return it.o[k][1]===1},' oe-dw',function(ok){sc(ok)},function(k){return it.o[k][2]});s.appendChild(i)});sc=score(s,st.items.length)}
function tap(s,st){var sc;st.items.forEach(function(it){var i=el('div','oe-di');var p=el('p');var bs=it.s.split(' ').map(function(raw){var wd=raw.replace(/[.,]$/,'');var b=el('button','oe-dw2',raw);b.type='button';b.dataset.w=wd;b.addEventListener('click',function(){bs.forEach(function(x){x.disabled=true});var ok=wd===it.a;b.classList.add(ok?'ok':'no');if(!ok)bs.forEach(function(x){if(x.dataset.w===it.a)x.classList.add('ok')});fb(i,ok,it.why);sc(ok)});p.appendChild(b);p.appendChild(d.createTextNode(' '));return b});i.appendChild(p);s.appendChild(i)});sc=score(s,st.items.length)}
function area(id,label,ph){var w0=el('div');var l=el('label','oe-dl',label);l.htmlFor=id;var t=el('textarea','oe-dta');t.id=id;if(ph)t.placeholder=ph;w0.appendChild(l);w0.appendChild(t);return [w0,t]}
function finish(s,st,uid){var b=el('button','oe-db oe-go','Show a possible answer');b.type='button';s.appendChild(b);var c=el('div','oe-di');c.hidden=true;c.appendChild(el('p','oe-qt','Check your answer'));(st.check||[]).forEach(function(x,i){var l=el('label','oe-dc');var k=el('input');k.type='checkbox';k.id=uid+'c'+i;l.appendChild(k);l.appendChild(d.createTextNode(x));c.appendChild(l)});c.appendChild(el('p','oe-qt','One possible answer'));String(st.model).split('\n').forEach(function(m){c.appendChild(el('p','',m))});if(st.note)c.appendChild(el('p','',st.note));s.appendChild(c);b.addEventListener('click',function(){c.hidden=false;b.hidden=true;ev('blog_exercise_reveal')})}
function write(s,st,uid){var a=area(uid+'t','Your version','Type here. Nothing is saved or sent.');s.appendChild(a[0]);finish(s,st,uid)}
function build(s,st,uid){var ts=st.qs.map(function(q,i){var a=area(uid+'q'+i,q);s.appendChild(a[0]);return a[1]});s.appendChild(el('p','',st.out));var a=area(uid+'o','Your two or three sentences');s.appendChild(a[0]);finish(s,st,uid)}
/* Task 1 activities added 15 Dec 2026: order, spot, chartpick, stack, buildpie */
/* ---------- shared drawing helpers ---------- */
var OE_COLS=['#C4521E','#3F8A57','#E3A15C','#8A5A3C','#6E8FB0','#D9C9B7'];
function svgEl(t,a){var e=d.createElementNS('http://www.w3.org/2000/svg',t);for(var k in a)e.setAttribute(k,a[k]);return e}
function pieSvg(slices,opt){/* slices: [[name,value,colour?]] values in % */
 opt=opt||{};var r=opt.r||70,pad=8,W=opt.w||(2*r+2*pad),H=2*r+2*pad+(opt.label?26:0);
 var s=svgEl('svg',{viewBox:'0 0 '+W+' '+H,width:'100%',role:'img'});s.style.maxWidth=(opt.max||W)+'px';
 var cx=W/2,cy=pad+r+(opt.label?26:0),a0=-Math.PI/2,tot=0;slices.forEach(function(x){tot+=x[1]});
 if(opt.label){var tl=svgEl('text',{x:cx,y:17,'text-anchor':'middle','font-size':15,'font-weight':700,fill:'#292929'});tl.textContent=opt.label;s.appendChild(tl)}
 slices.forEach(function(x,i){var v=x[1];if(v<=0)return;var a1=a0+2*Math.PI*v/Math.max(tot,100);var col=x[2]||OE_COLS[i%OE_COLS.length];
  var p;if(v>=99.999){p=svgEl('circle',{cx:cx,cy:cy,r:r,fill:col})}else{var lg=(a1-a0)>Math.PI?1:0;
  p=svgEl('path',{d:'M'+cx+' '+cy+'L'+(cx+r*Math.cos(a0))+' '+(cy+r*Math.sin(a0))+'A'+r+' '+r+' 0 '+lg+' 1 '+(cx+r*Math.cos(a1))+' '+(cy+r*Math.sin(a1))+'Z',fill:col,stroke:'#fff','stroke-width':2})}
  s.appendChild(p);if(opt.labels!==false&&v>=7){var am=(a0+a1)/2,tx=svgEl('text',{x:cx+r*0.62*Math.cos(am),y:cy+r*0.62*Math.sin(am)+5,'text-anchor':'middle','font-size':13,'font-weight':700,fill:'#fff'});tx.textContent=Math.round(v)+'%';s.appendChild(tx)}
  a0=a1});
 return s}
function legend(names){var l=el('div','oe-lg');names.forEach(function(n,i){var k=el('span','oe-lk');var sw=el('i');sw.style.background=OE_COLS[i%OE_COLS.length];k.appendChild(sw);k.appendChild(d.createTextNode(n));l.appendChild(k)});return l}

/* ---------- order: tap the items from weakest to strongest (or first to last) ---------- */
function order(s,st){
 var it=st.items,next=0,miss=0,list=el('ol','oe-ol');
 var pool=el('div','oe-di');pool.appendChild(el('p','oe-qt',st.prompt||'Tap them in order.'));
 var shown=(st.show||it.map(function(_,i){return i}));
 shown.forEach(function(k){var b=el('button','oe-db oe-dw',it[k].t);b.type='button';b.addEventListener('click',function(){
  if(k===next){b.disabled=true;b.classList.add('ok');b.hidden=true;var li=el('li','oe-oli');li.appendChild(el('p','oe-qt',it[k].t));li.appendChild(el('p','oe-ow',it[k].why));list.appendChild(li);next++;ev('blog_exercise_answer');
   if(next===it.length){var f=el('p','oe-df');var bb=el('b','',miss?'Done. ':'Perfect. ');f.appendChild(bb);f.appendChild(d.createTextNode(miss?('You needed '+miss+' extra '+(miss>1?'tries':'try')+'. '+(st.done||'')):(st.done||'')));s.appendChild(f);pool.hidden=true;hint.hidden=true}}
  else{miss++;b.classList.add('no');setTimeout(function(){b.classList.remove('no')},700);hint.textContent=st.hint||'Not that one yet. Which is weaker?';hint.hidden=false}
 });pool.appendChild(b)});
 var hint=el('p','oe-hn');hint.hidden=true;pool.appendChild(hint);
 s.appendChild(pool);s.appendChild(list)}

/* ---------- spot: read a description, tap the place on the map ---------- */
function spot(s,st){
 var box=el('div','oe-map');box.innerHTML=st.svg;s.appendChild(box);
 var svg=box.querySelector('svg'),hot=[].slice.call(svg.querySelectorAll('[data-id]'));
 var q=el('div','oe-di');s.appendChild(q);var n=0,sc=score(s,st.items.length);
 function ask(){q.innerHTML='';hot.forEach(function(h){h.classList.remove('ok','no')});
  var it=st.items[n];q.appendChild(el('p','oe-dsc','Description '+(n+1)+' of '+st.items.length));q.appendChild(el('p','oe-qt',it.q));
  var live=true;function pickId(id,h){if(!live)return;live=false;var ok=id===it.a;h.classList.add(ok?'ok':'no');if(!ok)hot.forEach(function(x){if(x.getAttribute('data-id')===it.a)x.classList.add('ok')});fb(q,ok,it.why);sc(ok);
   if(++n<st.items.length){var b=el('button','oe-db oe-go','Next description');b.type='button';b.addEventListener('click',ask);q.appendChild(b)}}
  hot.forEach(function(h){h.onclick=function(){pickId(h.getAttribute('data-id'),h)};h.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pickId(h.getAttribute('data-id'),h)}}})}
 hot.forEach(function(h){h.setAttribute('tabindex','0');h.setAttribute('role','button');h.setAttribute('aria-label','Building '+h.getAttribute('data-id'))});
 ask()}

/* ---------- chartpick: draw the pie charts, choose the sentence that fits ---------- */
function chartpick(s,st){var sc;st.items.forEach(function(it){var i=el('div','oe-di');i.appendChild(el('p','oe-qt',it.q));
 var row=el('div','oe-pr');it.pies.forEach(function(p){var c=el('div','oe-pc');c.appendChild(pieSvg(p.slices,{r:62,label:p.label,max:170}));row.appendChild(c)});i.appendChild(row);
 i.appendChild(legend(it.pies[0].slices.map(function(x){return x[0]})));
 btnBox(i,it.o.map(function(o){return o[0]}),function(k){return it.o[k][1]===1},' oe-dw',function(ok){sc(ok)},function(k){return it.o[k][2]});s.appendChild(i)});sc=score(s,st.items.length)}

/* ---------- stack: read the size of a stacked-bar segment ---------- */
function stack(s,st){
 var W=560,H=300,L=110,R=20,T=20,B=40,cw=W-L-R,bh=46,gap=(H-T-B-bh*st.bars.length)/(st.bars.length+1);
 var svg=svgEl('svg',{viewBox:'0 0 '+W+' '+H,width:'100%',role:'img','aria-label':st.alt||'Stacked bar chart'});svg.style.maxWidth=W+'px';
 for(var g=0;g<=100;g+=10){var x=L+cw*g/100;svg.appendChild(svgEl('line',{x1:x,x2:x,y1:T,y2:H-B,stroke:g%50?'#EFE7DC':'#D9C9B7','stroke-width':1}));var t=svgEl('text',{x:x,y:H-B+18,'text-anchor':'middle','font-size':12,fill:'#5A524B'});t.textContent=g+'%';svg.appendChild(t)}
 var segEls={};
 st.bars.forEach(function(b,bi){var y=T+gap+bi*(bh+gap),acc=0;var lb=svgEl('text',{x:L-10,y:y+bh/2+5,'text-anchor':'end','font-size':14,'font-weight':700,fill:'#292929'});lb.textContent=b.label;svg.appendChild(lb);
  b.segs.forEach(function(sg,si){var r=svgEl('rect',{x:L+cw*acc/100,y:y,width:cw*sg[1]/100,height:bh,fill:OE_COLS[si%OE_COLS.length],stroke:'#fff','stroke-width':1.5});svg.appendChild(r);segEls[bi+'-'+si]=r;acc+=sg[1]})});
 var wrap=el('div','oe-map');wrap.appendChild(svg);s.appendChild(wrap);s.appendChild(legend(st.bars[0].segs.map(function(x){return x[0]})));
 var sc=score(s,st.items.length);
 st.items.forEach(function(it,k){var i=el('div','oe-di');i.appendChild(el('p','oe-qt',it.q));var row=el('div','oe-dr');
  var inp=el('input','oe-num');inp.type='number';inp.min=0;inp.max=100;inp.setAttribute('aria-label','Your answer, in per cent');var pc=el('span','oe-pct','%');
  var go=el('button','oe-db','Check');go.type='button';row.appendChild(inp);row.appendChild(pc);row.appendChild(go);i.appendChild(row);
  inp.addEventListener('focus',function(){Object.keys(segEls).forEach(function(z){segEls[z].style.opacity=z===it.seg?1:0.35})});
  function check(){var v=parseFloat(inp.value);if(isNaN(v)){inp.focus();return}go.disabled=true;inp.disabled=true;Object.keys(segEls).forEach(function(z){segEls[z].style.opacity=1});
   var ok=Math.abs(v-it.a)<=(it.tol||0);
   fb(i,ok,ok?it.why:(Math.abs(v-it.top)<=1?'That’s where the segment ends, not how big it is. '+it.why:it.why));sc(ok)}
  go.addEventListener('click',check);inp.addEventListener('keydown',function(e){if(e.key==='Enter')check()});s.appendChild(i)})}

/* ---------- buildpie: read a description, build the pie with sliders ---------- */
function buildpie(s,st){
 var vals=st.slices.map(function(x){return x.start||0});
 var row=el('div','oe-bp'),left=el('div','oe-bpl'),right=el('div','oe-bpr');row.appendChild(left);row.appendChild(right);s.appendChild(row);
 var rest=el('p','oe-qt');
 function draw(){var used=vals.reduce(function(a,b){return a+b},0),r=Math.max(0,100-used);
  var sl=st.slices.map(function(x,i){return [x.name,vals[i]]}).concat([[st.rest.name,r]]);
  right.innerHTML='';right.appendChild(pieSvg(sl,{r:110,max:260}));right.appendChild(legend(sl.map(function(x){return x[0]})));
  rest.textContent=used>100?'That adds up to more than 100%. Take some away.':(st.rest.name+' (the rest): '+r+'%')}
 st.slices.forEach(function(x,i){var w0=el('div','oe-sl');var id='oebp'+i;var l=el('label','oe-dl',x.name+': '+vals[i]+'%');l.htmlFor=id;
  var r=el('input');r.type='range';r.min=0;r.max=100;r.step=1;r.value=vals[i];r.id=id;r.style.accentColor=OE_COLS[i%OE_COLS.length];
  r.addEventListener('input',function(){vals[i]=+r.value;l.textContent=x.name+': '+vals[i]+'%';draw()});w0.appendChild(l);w0.appendChild(r);left.appendChild(w0)});
 left.appendChild(rest);draw();
 var go=el('button','oe-db oe-go','Check my pie chart');go.type='button';s.appendChild(go);var out=el('div','oe-di');s.appendChild(out);
 go.addEventListener('click',function(){out.innerHTML='';var used=vals.reduce(function(a,b){return a+b},0),got=0;
  var all=st.slices.map(function(x,i){return {x:x,v:vals[i]}}).concat([{x:st.rest,v:100-used}]);
  all.forEach(function(o){var ok=o.v>=o.x.min&&o.v<=o.x.max;if(ok)got++;var p=el('p','oe-df'+(ok?'':' no'));var b=el('b','',o.x.name+': '+o.v+'%. ');p.appendChild(b);p.appendChild(d.createTextNode(ok?o.x.yes:o.x.no));out.appendChild(p)});
  var sc=el('p','oe-dsc',got+' out of '+all.length+' slices are right.'+(got<all.length?' Move the sliders and check again.':''));out.appendChild(sc);ev('blog_exercise_answer')})}

var NEW_CSS=".oe-d [hidden]{display:none!important}.oe-ol{margin:0;padding-left:22px;display:grid;gap:10px}.oe-post .oe-ol .oe-ow{font-size:15.5px!important;color:#5A524B!important}"
+".oe-post .oe-hn{font-size:15px!important;color:#A3361A!important}"
+".oe-map svg{display:block;width:100%;height:auto;border-radius:12px}"
+".oe-map [data-id]{cursor:pointer}.oe-map [data-id] rect{fill:#fff;stroke:#292929;stroke-width:1.5;transition:fill .15s}"
+".oe-map [data-id]:hover rect,.oe-map [data-id]:focus rect{fill:#FBE3D3}.oe-map [data-id]:focus{outline:none}.oe-map [data-id]:focus rect{stroke:#C4521E;stroke-width:3}"
+".oe-map [data-id].ok rect{fill:#CDEBD6;stroke:#3F8A57;stroke-width:3}.oe-map [data-id].no rect{fill:#F6CFC8;stroke:#B8392B;stroke-width:3}"
+".oe-pr{display:flex;flex-wrap:wrap;gap:12px 28px}.oe-pc{flex:1 1 150px;max-width:190px}"
+".oe-lg{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:14px;color:#3A3530}.oe-lk{display:inline-flex;align-items:center;gap:6px}.oe-lk i{width:12px;height:12px;border-radius:3px;display:inline-block}"
+".oe-num{width:90px;padding:9px 12px;border:2px solid #E7DFD3;border-radius:12px;font:700 17px 'DM Sans',Arial,sans-serif;background:#FBF6EF}.oe-num:focus{outline:0;border-color:#C4521E}"
+".oe-pct{align-self:center;font-weight:700;margin-right:6px}"
+".oe-bp{display:flex;flex-wrap:wrap;gap:18px 30px;align-items:flex-start}.oe-bpl{flex:1 1 240px;display:grid;gap:12px}.oe-bpr{flex:0 1 260px;display:grid;gap:8px;justify-items:center}"
+".oe-sl input{width:100%}";

/* ---------- the Ashby map (viewBox 600 x 420) ---------- */
var ASHBY='<svg viewBox="0 0 600 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Map of Ashby with eight numbered buildings" font-family="DM Sans,Arial,sans-serif">'
+'<rect width="600" height="420" fill="#EFE8DC"/>'
+'<rect x="60" y="40" width="480" height="290" fill="#FBF6EF" stroke="#8A5A3C" stroke-width="2" stroke-dasharray="8 6"/>'
+'<text x="66" y="324" font-size="12" fill="#8A5A3C">Town boundary</text>'
+'<rect x="420" y="10" width="26" height="400" fill="#A9CBE0"/><text x="438" y="300" font-size="13" fill="#2E5D7A" transform="rotate(-90 438 300)">River</text>'
+'<rect x="60" y="182" width="480" height="16" fill="#CFC6B8"/><rect x="414" y="179" width="38" height="22" fill="#9C9284"/>'
+'<text x="70" y="194" font-size="11" fill="#3A3530">Main Road</text>'
+'<rect x="250" y="60" width="110" height="110" rx="10" fill="#CFE3C6"/><text x="305" y="120" font-size="15" text-anchor="middle" fill="#2F6A40" font-weight="700">Park</text>'
+'<rect x="80" y="55" width="60" height="45" fill="#E7DFD3" stroke="#8A5A3C"/><text x="110" y="82" font-size="13" text-anchor="middle" fill="#292929" font-weight="700">School</text>'
+'<rect x="180" y="205" width="70" height="40" fill="#E7DFD3" stroke="#8A5A3C"/><text x="215" y="230" font-size="13" text-anchor="middle" fill="#292929" font-weight="700">Station</text>'
+[['1',458,60,62,60],['2',458,210,52,40],['3',366,75,38,50],['4',280,352,70,46],['5',90,255,60,50],['6',185,138,55,38],['7',280,262,70,50],['8',160,58,65,42]].map(function(b){
  return '<g data-id="'+b[0]+'"><rect x="'+b[1]+'" y="'+b[2]+'" width="'+b[3]+'" height="'+b[4]+'" rx="4"/><text x="'+(b[1]+b[3]/2)+'" y="'+(b[2]+b[4]/2+6)+'" font-size="17" font-weight="700" text-anchor="middle" fill="#292929" pointer-events="none">'+b[0]+'</text></g>'}).join('')
+'<g transform="translate(572 58)"><path d="M0 -26 L9 6 L0 0 L-9 6 Z" fill="#292929"/><text y="24" font-size="14" font-weight="700" text-anchor="middle" fill="#292929">N</text></g>'
+'</svg>';

var NEW_DRILLS=[
{title:/Academic Writing Task 1: A Former Examiner|Complete Beginner/i,head:/^Try it: climb the overview ladder/i,until:/^Recognise the seven visual types/i,steps:[
 {type:'order',title:'Climb the overview ladder',intro:'These four overviews describe the internet graph from the warm-up game. Tap them in order, from the weakest to the strongest.',prompt:'Tap the weakest overview first.',hint:'Not that one yet. Look for a weaker overview.',
  show:[1,2,3,0],
  items:[
  {t:'In 2000, Country A was 20%, Country B was 35% and Country C was 50%.',why:'Not an overview at all. It lists figures from one year and says nothing about change.'},
  {t:'Overall, internet use went up in Country A and Country B, and Country C stayed the same.',why:'An overview with the right idea, in plain and slightly repetitive language.'},
  {t:'Overall, internet use rose in Countries A and B, but remained broadly stable in Country C.',why:'The same two features, said more precisely: rose, remained broadly stable.'},
  {t:'Overall, internet use rose in Countries A and B while remaining broadly stable in Country C. The most striking change was in Country A, which went from the lowest figure to the highest.',why:'The strongest. It adds the biggest feature of the graph, Country A’s change in position.'}],
  done:'Notice that the last two climbs came from precision and from spotting the biggest feature, not from longer words.'}]},

{title:/Task 1 Map: How to Describe|Task 1 Maps: Describe|Task 1 Maps: Examples/i,head:/^Try it: find it on the map/i,until:/^6\. Use the language you know/i,steps:[
 {type:'spot',title:'Find it on the map',intro:'This is Ashby, another invented town. Read each description and tap the building it describes.',svg:ASHBY,items:[
  {q:'The library is opposite the station.',a:'6',why:'Opposite means facing it across something, here the main road. Building 6 faces the station from the other side of the road.'},
  {q:'The hotel is adjacent to the park, on its eastern side.',a:'3',why:'Adjacent to means right next to it, sharing a boundary. Building 3 touches the eastern edge of the park.'},
  {q:'The hospital is between the school and the park.',a:'8',why:'Building 8 sits between the school on its west and the park on its east.'},
  {q:'The sports centre is on the eastern bank of the river, north of the main road.',a:'1',why:'Two clues together: east of the river and north of the road. Only building 1 fits both.'},
  {q:'The supermarket is in the south of the town.',a:'7',why:'In the south of the town means inside the town, in its southern part. That’s building 7.'},
  {q:'The car park is to the south of the town.',a:'4',why:'To the south of the town means outside it, further south. Building 4 is beyond the town boundary.'}]}]},

{title:/How to Describe a Pie Chart|Describe Pie Charts/i,head:/^Try it: does the sentence fit/i,until:/^Paraphrase the question/i,steps:[
 {type:'chartpick',title:'Does the sentence fit the chart?',intro:'Look at the charts, then choose the sentence that fits them.',items:[
  {q:'How people travel to work in two countries, 2020',pies:[{label:'Country A',slices:[['Car',50],['Bus',25],['Bike',10],['Walk',15]]},{label:'Country B',slices:[['Car',30],['Bus',20],['Bike',35],['Walk',15]]}],
   o:[['The proportion of cyclists rose from 10% to 35%.',0,'These are two countries in the same year, not two years. Nothing rose.'],['Cycling was far more common in Country B than in Country A.',1,'It compares the two groups, which is what these charts show.'],['Country B will have more cyclists than Country A.',0,'There is no future date here, and Task 1 never asks you to predict.']]},
  {q:'Projected energy mix, 2040',pies:[{label:'2040 (projected)',slices:[['Renewables',55],['Gas',25],['Nuclear',15],['Coal',5]]}],
   o:[['Renewables accounted for 55% of energy in 2040.',0,'2040 hasn’t happened yet, so the past simple doesn’t work.'],['Renewables are projected to account for over half of all energy in 2040.',1,'A projection needs language like is projected to or is expected to.'],['Renewables have accounted for 55% of energy.',0,'The present perfect links the past to now. This chart is about the future.']]},
  {q:'Household waste, 2000 and today',pies:[{label:'2000',slices:[['Recycled',20],['Landfill',65],['Burned',15]]},{label:'Today',slices:[['Recycled',45],['Landfill',35],['Burned',20]]}],
   o:[['The share of waste that is recycled has more than doubled since 2000.',1,'The period runs up to today, and since needs the present perfect.'],['The share of waste that is recycled more than doubled since 2000.',0,'Since needs the present perfect: has more than doubled.'],['The share of recycled waste will double.',0,'The charts show what has happened, not a prediction.']]}]}]},

{title:/Bar Chart Task 1: Structure|How to Describe a Bar Chart|Describe Bar Charts/i,head:/^Try it: measure the stacked bars/i,until:/^Avoid three common bar-chart traps/i,steps:[
 {type:'stack',title:'Measure the stacked bars',intro:'The chart shows how people travel to work in three invented cities, as a percentage of all journeys. Type the size of each segment.',alt:'Stacked bar chart of journeys to work by car, bus, bike and walking in Northbridge, Eastford and Hilltown',
  bars:[{label:'Northbridge',segs:[['Car',45],['Bus',25],['Bike',20],['Walk',10]]},{label:'Eastford',segs:[['Car',30],['Bus',20],['Bike',35],['Walk',15]]},{label:'Hilltown',segs:[['Car',60],['Bus',15],['Bike',10],['Walk',15]]}],
  items:[
  {q:'What share of journeys in Northbridge were by bus?',a:25,top:70,seg:'0-1',why:'The bus segment runs from 45% to 70%, so buses account for 70 − 45 = 25%.'},
  {q:'What share of journeys in Eastford were by bike?',a:35,top:85,seg:'1-2',why:'The bike segment runs from 50% to 85%, so cycling accounts for 85 − 50 = 35%.'},
  {q:'What share of journeys in Hilltown were on foot?',a:15,top:100,seg:'2-3',why:'Walking runs from 85% to the end of the bar at 100%, so it accounts for 15%.'}]},
 {type:'write',title:'Now compare',intro:'Write one sentence comparing cycling in the three cities.',model:'Cycling was most common in Eastford, at just over a third of journeys, compared with a fifth in Northbridge and only a tenth in Hilltown.',check:['I compared all three cities','I used the size of each segment, not where it ends','I used at least one fraction or phrase, not only percentages']}]},

{title:/Percentage Vocabulary|Percentages and Proportions/i,head:/^Bonus activity: build the pie chart/i,until:/^Final thoughts/i,steps:[
 {type:'buildpie',title:'Build the pie chart',intro:'A college asked its students how they usually travel to class. Exactly half cycle. Just under a quarter take the bus, and one in ten walk. A small minority, about one in twenty, come by train, and the rest drive. Move the sliders to build the pie chart.',
  slices:[
  {name:'Cycle',start:20,min:50,max:50,yes:'Exactly half is 50%.',no:'“Exactly half” means 50%, no more and no less.'},
  {name:'Bus',start:20,min:21,max:24,yes:'Just under a quarter: a little less than 25%.',no:'“Just under a quarter” is a little less than 25%, so somewhere around 22 to 24%.'},
  {name:'Walk',start:20,min:10,max:10,yes:'One in ten is 10%.',no:'“One in ten” is 10%.'},
  {name:'Train',start:20,min:4,max:6,yes:'One in twenty is 5%, a small minority.',no:'“About one in twenty” is around 5%.'}],
  rest:{name:'Car',min:10,max:15,yes:'“The rest” is whatever is left: about 12%.',no:'“The rest” should be what’s left once the other slices are right: about 12%.'}}]}
];

DRILLS.push.apply(DRILLS,NEW_DRILLS);
var KIND={sort:sort,pick:pick,tap:tap,write:write,build:build,order:order,spot:spot,chartpick:chartpick,stack:stack,buildpie:buildpie};
function apply(){
 var t=d.querySelector('.oe-post [data-ux=BlogMainHeading]'),body=d.querySelector('.oe-post [data-ux=BlogContent]');
 if(!t||!body||body.dataset.oeDrill)return;
 var D=DRILLS.filter(function(x){return x.title.test(t.textContent)})[0];if(!D)return;
 var all=[].slice.call(body.querySelectorAll('h1,h2,h3,h4,p,li,ul,ol,div'));
 var h=all.filter(function(e){return /^H[1-6]$/.test(e.tagName)&&D.head.test(e.textContent.trim())})[0];if(!h)return;
 var top=h;while(top.parentNode!==body)top=top.parentNode;
 var kids=[].slice.call(body.children),from=kids.indexOf(top),end=-1;
 for(var i=from+1;i<kids.length;i++)if(D.until.test((kids[i].textContent||'').trim())){end=i;break}
 if(end<0)return;
 body.dataset.oeDrill='1';
 (D.imgs||[]).forEach(function(m){var n=[].slice.call(body.children).filter(function(k){return m.before.test((k.textContent||'').trim())})[0];if(!n)return;var u0='https://learn.orangeenglish.nl/site-images/'+m.src;[].slice.call(body.querySelectorAll('img')).forEach(function(x){if(x.src===u0){var pp=x.parentNode;x.remove();if(pp&&pp!==body&&pp.tagName==='P'&&!pp.textContent.trim()&&!pp.children.length)pp.remove()}});var i0=d.createElement('img');i0.src=u0;i0.alt=m.alt;i0.loading='lazy';i0.style.cssText='display:block;width:100%;height:auto;margin:24px 0';n.parentNode.insertBefore(i0,n)});
 if(!d.getElementById('oe-drill-css')){var c=d.createElement('style');c.id='oe-drill-css';c.textContent=CSS+NEW_CSS;d.head.appendChild(c)}
  var wrap=el('div','oe-d');
 D.steps.forEach(function(st,n){var s=el('div','oe-ds');s.appendChild(el('h3','oe-dt',st.title));s.appendChild(el('p','',st.intro));KIND[st.type](s,st,'oe'+n);wrap.appendChild(s)});
 top.parentNode.insertBefore(wrap,kids[end]);
 for(i=from+1;i<end;i++)kids[i].remove();
}
w.oeDrills=apply;
})();



var css=""
+".oe-blog [data-ux=SectionHeading]{letter-spacing:-.01em}"
+".oe-blog [data-ux=NavHorizontalList]{gap:8px 8px!important;justify-content:center}"
+".oe-blog [data-ux=NavHorizontalLink],.oe-blog [data-ux=NavHorizontalLinkActive]{display:inline-block;font-size:14px!important;padding:6px 12px!important;border:1px solid #E7DFD3;border-radius:999px;background:#fff;color:#292929!important;margin:3px!important}"
+".oe-blog [data-ux=NavHorizontalLinkActive]{background:#C4521E!important;border-color:#C4521E;color:#fff!important}"
+".oe-blog [data-ux=Card]{background:#fff;border:1px solid #EFE7DC;border-radius:18px;overflow:hidden;box-shadow:0 10px 24px -18px rgba(41,41,41,.45)}"
+".oe-blog [data-ux=Card]>*:not(:first-child){padding-left:22px!important;padding-right:22px!important}"
+".oe-blog [data-ux=Card]>*:last-child{padding-bottom:22px!important}"
+".oe-blog [data-ux=CardHeading]{font-family:Fraunces,Georgia,serif!important;font-weight:700!important;font-size:24px!important;line-height:1.2!important;color:#292929!important;letter-spacing:-.005em}"
+".oe-blog [data-ux=Details]{font-size:12.5px!important;font-weight:700!important;letter-spacing:.08em;text-transform:uppercase;color:#8A5A3C!important}"
+".oe-blog [data-ux=MoreLink]{font-weight:700!important}"
+".oe-post [data-ux=BlogMainHeading],.oe-post h1.oe-title{font-family:Fraunces,Georgia,serif!important;font-weight:700!important;font-size:clamp(30px,4.6vw,46px)!important;line-height:1.1!important;color:#C4521E!important;letter-spacing:-.01em;margin:10px 0 14px!important}"
+".oe-post p,.oe-post li{font-size:18px!important;line-height:1.7!important;color:#3A3530!important}"
+".oe-post h2:not([data-ux=SectionHeading]){font-family:Fraunces,Georgia,serif!important;font-weight:700!important;font-size:clamp(24px,3.2vw,30px)!important;line-height:1.2!important;color:#292929!important;margin:1.6em 0 .5em!important}"
+".oe-post h3:not(.oe-title):not([data-ux=BlogMainHeading]){font-family:Fraunces,Georgia,serif!important;font-weight:700!important;font-size:22px!important;color:#292929!important}"
+".oe-post img{border-radius:16px}"
+".oe-post [data-ux=BlogContent] img{aspect-ratio:16/9;height:auto!important;object-fit:contain}"
+".oe-post strong,.oe-post b{color:#292929}"
+"@media (max-width:767px){.oe-pgrid{flex-direction:column!important;flex-wrap:nowrap!important}.oe-pgrid>.oe-side{order:2!important;margin-top:24px}}"
+".oe-cta{background:#FBF1E8;border:1px solid #F0DCCB;border-radius:22px;padding:26px 24px;margin:36px 0 28px;font-family:'DM Sans',Arial,sans-serif}"
+".oe-cta *{box-sizing:border-box}"
+".oe-cta .k{margin:0 0 6px!important;font-size:13px!important;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#B4501A!important;line-height:1.4!important}"
+".oe-cta .h{margin:0 0 8px!important;font-family:Fraunces,Georgia,serif;font-weight:700;font-size:clamp(24px,3.4vw,30px)!important;line-height:1.15!important;color:#292929!important}"
+".oe-cta .p{margin:0 0 16px!important;font-size:17px!important;line-height:1.55!important;color:#3A3530!important}"
+".oe-cta form{margin:0}.oe-cta .r{display:flex;flex-wrap:wrap;gap:10px}"
+".oe-cta input[type=email]{flex:1 1 220px;min-width:0;padding:13px 18px;border-radius:999px;border:2px solid #E7DFD3;background:#fff;color:#292929;font:16px 'DM Sans',Arial,sans-serif}"
+".oe-cta button,.oe-cta a.b{flex:0 0 auto;display:inline-block;background:#C4521E;color:#fff!important;border:0;border-radius:999px;padding:14px 24px;font:700 16px 'DM Sans',Arial,sans-serif;cursor:pointer;text-decoration:none}"
+".oe-cta .hp{position:absolute;left:-9999px;height:0;overflow:hidden}"
+".oe-cta .s{margin:10px 0 0!important;font-size:13.5px!important;line-height:1.45!important;color:#5E564E!important}"
+".oe-cta .s a{color:#B4501A!important;font-weight:700}"
+".oe-cta .e{margin:8px 0 0!important;font-size:14px!important;color:#A3361A!important}"
+".oe-cta .d{display:none;background:#DCE8D8;border-radius:16px;padding:16px;font-size:16px;line-height:1.5;color:#292929}"
+".oe-post .oe-hide{display:none!important}"
+".oe-rv{display:inline-block;margin:6px 8px 14px 0;padding:9px 18px;border:2px solid #C4521E;border-radius:999px;background:#fff;color:#C4521E;font:700 15px 'DM Sans',Arial,sans-serif;cursor:pointer;line-height:1.3}"
+".oe-rv:hover,.oe-rv:focus-visible{background:#C4521E;color:#fff}"
+".oe-rv.g{border-color:#3F8A57;color:#2F6A40}.oe-rv.g:hover,.oe-rv.g:focus-visible{background:#3F8A57;color:#fff}"
+".oe-rv.r{border-color:#B8392B;color:#A3361A}.oe-rv.r:hover,.oe-rv.r:focus-visible{background:#B8392B;color:#fff}"
+".oe-rv[disabled]{opacity:.55;cursor:default;background:#fff}"
+".oe-post .oe-shown{background:#FBF1E8;border-radius:12px;padding:12px 16px!important}"
+".oe-post .oe-v{display:block;font-weight:700;color:#2F6A40}.oe-post .oe-v.no{color:#A3361A}"
+".oe-post [data-ux=SectionHeading],.oe-post [data-aid=RSS_SECTION_TITLE_RENDERED]{display:none!important}"
+".oe-post,.oe-post section{padding-top:8px!important}"
+".oe-post .oe-side{display:none!important}"
+".oe-post .oe-pgrid{justify-content:center}.oe-post .oe-pgrid>*:not(.oe-side){flex:0 1 760px!important;max-width:760px!important;width:100%}"
+".oe-blog:not(.oe-post) [data-aid=RSS_FEED_CATEGORIES_RENDERED]{display:none!important}"
+".oe-toc{background:#fff;border:1px solid #EFE7DC;border-radius:14px;padding:14px 18px;margin:22px 0;font-family:'DM Sans',Arial,sans-serif}"
+".oe-toc summary{cursor:pointer;font-weight:700;color:#292929;font-size:16px}"
+".oe-toc ol{margin:12px 0 4px;padding-left:20px}.oe-post .oe-toc li{font-size:16px!important;line-height:1.45!important;margin:6px 0}"
+".oe-toc a{color:#B4501A!important;text-decoration:none}"
+".oe-panel{border-radius:18px;padding:6px 24px 16px;margin:28px 0;background:#FBF1E8;border:1px solid #F0DCCB}"
+".oe-panel.ex{background:#EEF4EC;border-color:#D6E4D2}"
+".oe-panel>*:first-child{margin-top:16px!important}"
+".oe-panel .oe-shown{background:#fff}"
+".oe-post .oe-opt{background:#fff;border:2px solid #E7DFD3;border-radius:12px;padding:12px 16px!important;margin:10px 0!important;cursor:pointer}"
+".oe-post .oe-opt:hover,.oe-post .oe-opt:focus-visible{border-color:#C4521E}"
+".oe-post .oe-opt.ok{border-color:#3F8A57;background:#EEF6F0}.oe-post .oe-opt.no{border-color:#B8392B;background:#FBEDEA}"
+".oe-post .oe-good{text-decoration:underline;text-decoration-color:#1F9D55;text-decoration-thickness:2px;text-underline-offset:4px}"
+".oe-post .oe-wrong{color:#D32F2F;text-decoration:line-through;text-decoration-color:#D32F2F}"
+".oe-post .oe-fix{color:#D32F2F;font-weight:700;text-decoration:none}"
+".oe-post .oe-ann-key{font-size:15px!important;background:#F6F3EE;border-radius:8px;padding:8px 12px!important}"
+".oe-post blockquote{border-left:4px solid #5FB27B;background:#EEF6F0;margin:1.4em 0;padding:14px 18px;border-radius:0 12px 12px 0}";
var st=d.createElement('style');st.id='oe-blog-style';st.textContent=css;d.head.appendChild(st);
var OPEN=new Date('2026-11-27T00:00:00+01:00').getTime(),SUB='https://app.kit.com/forms/10193083/subscriptions',SUBG='https://app.kit.com/forms/10193224/subscriptions',PACK='https://learn.orangeenglish.nl/free-practice-pack/',GUIDE='https://learn.orangeenglish.nl/free-ielts-topics-guide/Orange-English-IELTS-Topics-2027-Vocabulary-Guide.pdf',QUIZ='https://learn.orangeenglish.nl/quiz/?utm_source=blog&utm_medium=post_cta';
function ev(n){try{if(w.gtag)w.gtag('event',n,{page_path:w.location.pathname})}catch(e){}}
function ctaCopy(topic,title){
  var when=Date.now()<OPEN?'It opens on Friday 27 November.':'It\u2019s open now.';
  if(/2027/.test(title)){return {k:'Free download from a former IELTS examiner',h:'Get the free 2027 topics vocabulary guide',p:'All 11 topics with phrases, gap-fills and a planning page for every question, plus answers. 27 pages, PDF.',pack:1,guide:1}}
  if(/ielts|band\b|task [12]\b/.test(topic+' '+title)){
    var c={k:'Free course from a former IELTS examiner',h:'Master IELTS Task 1 line graphs',p:'Short videos, quizzes and practice you can do at your own pace. '+when};
    if(/task 1\b/.test(topic+' '+title)){c.h='Get my free Task 1 practice pack';c.p='Ten charts for practising introductions and overviews, with answers, plus a place on my free line graphs course. '+when;c.pack=1}
    else if(/task 2\b|writing/.test(topic+' '+title)){c.h='Now pick up marks on Task 1';c.p='Task 1 counts for a third of your Writing score, and my free line graphs course shows you what examiners look for. '+when}
    return c}
  return null}
var MOCK='/ielts-speaking-mock-test';
function mockBox(id){var b=d.createElement('aside');b.id=id;b.className='oe-cta';b.innerHTML='<p class="k">Speaking mock test with a former IELTS examiner</p><p class="h">What band would you get in IELTS Speaking?</p><p class="p">Practise all three parts of the Speaking test with me. I’ll explain where you’re losing marks and what to work on before your exam.</p><a class="b" href="'+MOCK+'">See the 45-minute Speaking mock test &rarr;</a>';b.querySelector('a').addEventListener('click',function(){ev('blog_mock_click')});return b}
/* Writing feedback CTA (17 Dec 2026): Task 2 posts, and Task 1 posts that aren't about line graphs */
var FB='/ielts-writing-feedback';
function fbBox(id,t2){var b=d.createElement('aside');b.id=id;b.className='oe-cta';b.innerHTML=t2?'<p class="k">Essay marking by a former IELTS examiner</p><p class="h">Want to know what band your essay would get?</p><p class="p">Send me your Task 2 essay. I\u2019ll correct every error, give you a predicted band for each criterion and record a video going through it with you. Back within 3 working days, $29.</p><a class="b" href="'+FB+'">Get your essay marked &rarr;</a>':'<p class="k">Task 1 marking by a former IELTS examiner</p><p class="h">Is your Task 1 answer good enough for a 7?</p><p class="p">Send me your Task 1 answer. I\u2019ll correct every error, give you a predicted band for each criterion and record a video going through it with you. Back within 3 working days, $18.</p><a class="b" href="'+FB+'">Get your Task 1 marked &rarr;</a>';b.querySelector('a').addEventListener('click',function(){ev('blog_feedback_click')});return b}
function fbKind(topic,title){var t=topic+' '+title;if(/2027/.test(title))return 0;if(/speaking/.test(title)&&!/writing/.test(title))return 0;
  /* Writing posts labelled Exam Strategy (1 Jan 2027) */
  if(/ai checker or examiner|band 6 to 7|develop ideas|more academic in ielts|makes examiners wince/.test(title))return 2;
  if(/task 2\b|essay|opinion|discussion|advantages|problem.*solution/.test(t))return 2;
  if(/task 1\b|pie chart|bar chart|bar graph|\bmaps?\b|\btables?\b|process|diagram|combined|mixed chart/.test(t)&&/pie|bar|\bmaps?\b|\btables?\b|process|diagram|combined|mixed/.test(title)&&!/line graph/.test(title))return 1;
  if(/writing/.test(t)&&!/task 1\b|line graph/.test(t))return 2;return 0}
function midOf(body,make){if(d.getElementById('oe-cta-mid'))return;
  var hs=[].slice.call(body.children).filter(function(e){return isHead(e)&&/^H2$|^H2/.test((e.tagName==='H2'?'H2':(e.firstElementChild&&e.firstElementChild.tagName)||''))});
  if(hs.length>=4){var h=hs[Math.floor(hs.length/2)];body.insertBefore(make('oe-cta-mid'),h)}}
function mockCta(body){
  body.parentNode.insertBefore(mockBox('oe-cta'),body.nextSibling);
  if(d.getElementById('oe-cta-mid'))return;
  var hs=[].slice.call(body.children).filter(function(e){return isHead(e)&&/^H2$|^H2/.test((e.tagName==='H2'?'H2':(e.firstElementChild&&e.firstElementChild.tagName)||''))});
  if(hs.length>=4){var h=hs[Math.floor(hs.length/2)];body.insertBefore(mockBox('oe-cta-mid'),h)}}
function addCta(body,topic,title){
  if(d.getElementById('oe-cta'))return;
  if(/speaking/.test(title)&&!/writing/.test(title)){mockCta(body);return}
  var fk=fbKind(topic,title);if(fk){body.parentNode.insertBefore(fbBox('oe-cta',fk===2),body.nextSibling);midOf(body,function(id){return fbBox(id,fk===2)});return}
  var c=ctaCopy(topic,title),b=d.createElement('aside');b.id='oe-cta';b.className='oe-cta';
  if(!c){b.innerHTML=/business|hospitality|meeting|professional/.test(topic+' '+title)?'<p class="k">Business English coaching</p><p class="h">Want to use this at work?</p><p class="p">I coach professionals one to one, online or in person in Amsterdam, around the real meetings, emails and presentations you deal with.</p><a class="b" href="/business-english">See how it works</a>':'<p class="k">One-to-one English coaching</p><p class="h">Want your English to feel more natural?</p><p class="p">I work with learners one to one, online or in person in Amsterdam, on the English you actually need.</p><a class="b" href="/about">See how I can help</a>';body.parentNode.insertBefore(b,body.nextSibling);return}
  var soon=Date.now()<OPEN?' on 27 November':'';
  b.innerHTML='<p class="k">'+c.k+'</p><p class="h">'+c.h+'</p><p class="p">'+c.p+'</p><form novalidate><div class="r"><input name="email_address" type="email" autocomplete="email" aria-label="Your email address" placeholder="you@example.com" required><button type="submit">'+(c.guide?'Send me the guide':c.pack?'Send me the pack':'Send me the free course')+'</button></div><p class="e" hidden></p><p class="s">Free, no card needed. '+(c.guide?'Your guide downloads straight away':c.pack?'Your pack arrives straight away, then your course link'+soon:'You get my practice pack straight away and the course link'+soon)+'. I never share your email, and you can unsubscribe any time. Not sure of your level? <a href="'+QUIZ+'" target="_blank" rel="noopener">Take the band quiz</a>.</p></form><div class="d"><b>You\u2019re in!</b><br>'+(c.guide?'Your guide is ready now, and it\u2019s in your inbox too.':'Your free Task 1 practice pack is ready now, and it\u2019s in your inbox too. I\u2019ll email you the course link'+(soon||' soon')+'.')+'<br><a class="b" style="margin-top:12px" href="'+(c.guide?GUIDE:PACK)+'" target="_blank" rel="noopener">'+(c.guide?'Download the guide':'Open the practice pack')+'</a></div>';
  body.parentNode.insertBefore(b,body.nextSibling);
  var f=b.querySelector('form'),err=b.querySelector('.e'),done=b.querySelector('.d'),inp=f.querySelector('input[type=email]');
  f.addEventListener('submit',function(e){e.preventDefault();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value.trim())){err.textContent='Check your email address, for example name@gmail.com.';err.hidden=false;return}
    err.hidden=true;var fin=false;function fail(){if(fin)return;fin=true;err.textContent='Sorry, that didn\u2019t go through. Please try again, or use the form on my free course page.';err.hidden=false}var fd=new FormData();fd.append('email_address',inp.value.trim());setTimeout(fail,10000);fetch(c.guide?SUBG:SUB,{method:'POST',body:fd,headers:{'Accept':'application/json'}}).then(function(r){return r.json()}).then(function(res){if(fin)return;if(res&&res.status==='success'){fin=true;f.style.display='none';done.style.display='block';ev('blog_signup');try{if(w.gtag)w.gtag('event','sign_up',{method:'Kit',form_id:c.guide?'10193224':'10193083',form_name:'blog_cta',page_path:w.location.pathname})}catch(e){}}else fail()}).catch(fail)})}
function mkBtn(label,cls){var x=d.createElement('button');x.type='button';x.className='oe-rv'+(cls?' '+cls:'');x.textContent=label;return x}
function isHead(e){return /^H[1-6]$/.test(e.tagName)||(e.children.length===1&&/^H[1-6]$/.test(e.firstElementChild.tagName))}
function topOf(e,body){while(e.parentNode!==body)e=e.parentNode;return e}
function revealAll(els,b){b.addEventListener('click',function(){var o=b.getAttribute('aria-expanded')==='true';els.forEach(function(e){e.classList.toggle('oe-hide',o);if(!o&&els.length===1)e.classList.add('oe-shown')});b.setAttribute('aria-expanded',o?'false':'true');b.textContent=o?b.dataset.show:'Hide '+b.dataset.show.replace(/^Show /,'');if(!o)ev('blog_exercise_reveal')})}
function relabel(e){var n=e;while(n&&n.nodeType!==3)n=n.firstChild;if(n&&/^Show answers?/i.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/^Show answers/i,'Answers').replace(/^Show answer/i,'Answer')}
var FAM=[{re:/^(Red flag|Green flag)\./,opts:['Green flag','Red flag'],cls:['g','r']},{re:/^(Accurate|Not accurate)\./,opts:['Accurate','Not accurate']},{re:/^(Same meaning|Meaning changed)\./,opts:['Same meaning','Meaning changed']},{re:/^(Main feature|Minor detail)\./,opts:['Main feature','Minor detail']}];
function quiz(body){
  var kids=[].slice.call(body.querySelectorAll('h1,h2,h3,h4,p,li'));
  kids.forEach(function(e,i){
    if(e.dataset.oeq)return;
    var t=(e.textContent||'').trim(),m;
    // Choose first, then see the explanation (red/green flags, accurate or not, and so on)
    if(e.tagName==='P'){var F=null;FAM.forEach(function(f){var mm=t.match(f.re);if(mm){m=mm;F=f}});
      if(F&&e.previousElementSibling&&!F.re.test(e.previousElementSibling.textContent.trim())){
      e.dataset.oeq='1';e.classList.add('oe-hide');var right=m[1];var w0=d.createElement('div');
      F.opts.forEach(function(c,ci){var x=mkBtn(c,F.cls?F.cls[ci]:'');x.addEventListener('click',function(){[].forEach.call(w0.querySelectorAll('button'),function(q){q.disabled=true});var v=d.createElement('span');v.className='oe-v'+(c===right?'':' no');v.textContent=c===right?'You’re right!':'Not quite.';e.insertBefore(v,e.firstChild);e.classList.remove('oe-hide');e.classList.add('oe-shown');ev('blog_exercise_answer')});w0.appendChild(x)});
      e.parentNode.insertBefore(w0,e);return}}
    // A heading such as "Answers": hide everything up to the next heading
    if(isHead(e)&&/^(\d+\.\s*)?(answers?|answer key.*|show answers?|suggested answers?|possible answers?|possible rewrites)$/i.test(t)){
      e.dataset.oeq='1';var top=topOf(e,body),els=[],n=top.nextElementSibling;
      while(n&&!isHead(n)&&!n.classList.contains('oe-cta')){els.push(n);n=n.nextElementSibling}
      if(!els.length)return;
      els.forEach(function(x){x.classList.add('oe-hide');x.dataset.oeq='1';[].forEach.call(x.querySelectorAll('p,li'),function(y){y.dataset.oeq='1'})});
      if(tfng(top,els))return;
      var b=mkBtn('Show answers');b.dataset.show='Show answers';b.setAttribute('aria-expanded','false');revealAll(els,b);top.parentNode.insertBefore(b,top.nextSibling);
      if(/^show/i.test(t))top.classList.add('oe-hide');return}
    // A line such as "Answers: A rose slightly"
    if(/^(P|LI)$/.test(e.tagName)&&/^(show answers?|answers?|suggested answers?|possible answers?|correct answers?|possible completion|corrected answers|answer key|check your answers)\s*:/i.test(t)){
      if(e.tagName==='LI'&&e.parentNode.children.length>1)return;
      e.dataset.oeq='1';relabel(e);var tgt=e.tagName==='LI'?e.parentNode:e;tgt.classList.add('oe-hide');
      var q=mkBtn(/^[a-z ]*answers\b/i.test(t)?'Show answers':'Show answer');q.dataset.show=q.textContent;q.setAttribute('aria-expanded','false');revealAll([tgt],q);tgt.parentNode.insertBefore(q,tgt)}
  })}
function lst(n){return !n?null:/^(UL|OL)$/.test(n.tagName)?n:n.querySelector('ol,ul')}
function tfng(top,els){
  var ans=lst(els[0]),st=lst(top.previousElementSibling);if(!ans||!st)return false;
  var A=[].slice.call(ans.children),S=[].slice.call(st.children);if(A.length!==S.length||!A.every(function(l){return /^(True|False|Not Given)\./.test(l.textContent.trim())}))return false;
  top.classList.add('oe-hide');
  S.forEach(function(li,i){var a=A[i].textContent.trim(),right=a.match(/^(True|False|Not Given)/)[1],w=d.createElement('div'),o=d.createElement('p');o.className='oe-hide';o.textContent=a;
    ['True','False','Not Given'].forEach(function(c){var x=mkBtn(c);x.addEventListener('click',function(){[].forEach.call(w.querySelectorAll('button'),function(q){q.disabled=true});var v=d.createElement('span');v.className='oe-v'+(c===right?'':' no');v.textContent=c===right?'You’re right!':'Not quite.';o.insertBefore(v,o.firstChild);o.classList.remove('oe-hide');o.classList.add('oe-shown');ev('blog_exercise_answer')});w.appendChild(x)});
    li.appendChild(w);li.appendChild(o)});return true}
function mcq(e,list){
  var qs=[],n=e.previousElementSibling,A=[].slice.call(list.children);
  while(n&&!isHead(n)){if(n.tagName==='P'&&/^A[.)]\s/.test(n.textContent.trim())&&/B[.)]\s/.test(n.textContent))qs.unshift(n);n=n.previousElementSibling}
  if(qs.length<2||qs.length!==A.length||!A.every(function(l){return /^[A-D][,:.]/.test(l.textContent.trim())}))return false;
  qs.forEach(function(q,i){var a=A[i].textContent.trim(),right=a.charAt(0),lines=q.innerText.split('\n').map(function(x){return x.trim()}).filter(Boolean),fb=d.createElement('p'),opts=[];fb.className='oe-hide';fb.textContent=a;q.dataset.oeq='1';q.classList.add('oe-hide');
    lines.forEach(function(l){var o=d.createElement('p');o.className='oe-opt';o.dataset.oeq='1';o.tabIndex=0;o.setAttribute('role','button');o.textContent=l;opts.push(o);
      function pick(){if(fb.dataset.done)return;fb.dataset.done='1';var c=l.charAt(0);o.classList.add(c===right?'ok':'no');if(c!==right)opts.forEach(function(x){if(x.textContent.charAt(0)===right)x.classList.add('ok')});fb.classList.remove('oe-hide');fb.classList.add('oe-shown');ev('blog_exercise_answer')}
      o.addEventListener('click',pick);o.addEventListener('keydown',function(k){if(k.key==='Enter'||k.key===' '){k.preventDefault();pick()}});q.parentNode.insertBefore(o,q)});
    q.parentNode.insertBefore(fb,q)});return true}
function options(body){
  [].forEach.call(body.querySelectorAll('p'),function(e){
    if(e.dataset.oeq)return;var m=(e.textContent||'').trim().match(/^(?:Best|Correct) answer:\s*([A-D])\b/i);if(!m)return;
    var one=e.previousElementSibling;if(one&&/^A[.)]\s/.test(one.textContent.trim())&&/B[.)]\s/.test(one.textContent)){one.innerText.split('\n').map(function(x){return x.trim()}).filter(Boolean).forEach(function(l){var o=d.createElement('p');o.textContent=l;e.parentNode.insertBefore(o,e)});one.classList.add('oe-hide');one.dataset.oeq='1'}
    var opts=[],n=e.previousElementSibling;
    while(n&&/^[A-D][.)]\s/.test((n.textContent||'').trim())){opts.unshift(n);n=n.previousElementSibling}
    e.dataset.oeq='1';if(opts.length<2)return;e.classList.add('oe-hide');
    opts.forEach(function(o){o.dataset.oeq='1';o.classList.add('oe-opt');o.tabIndex=0;o.setAttribute('role','button');
      function pick(){if(e.dataset.done)return;e.dataset.done='1';var ch=(o.textContent||'').trim().charAt(0);o.classList.add(ch===m[1]?'ok':'no');if(ch!==m[1])opts.forEach(function(x){if((x.textContent||'').trim().charAt(0)===m[1])x.classList.add('ok')});e.classList.remove('oe-hide');e.classList.add('oe-shown');ev('blog_exercise_answer')}
      o.addEventListener('click',pick);o.addEventListener('keydown',function(k){if(k.key==='Enter'||k.key===' '){k.preventDefault();pick()}})})})}
function labels(body){
  [].forEach.call(body.querySelectorAll('p'),function(e){
    if(e.dataset.oeq||!/^(suggested (answers?|corrections?|grouping)|possible answers?|answers?|show answers?|(show )?(the )?model answer|a stronger version might be|formal versions):?$/i.test((e.textContent||'').trim()))return;
    e.dataset.oeq='1';var els=[],n=e.nextElementSibling;
    if(n&&lst(n)&&(n.textContent.trim().length-lst(n).textContent.trim().length)<3)els=[n];else while(n&&!isHead(n)){els.push(n);n=n.nextElementSibling}
    if(!els.length)return;
    els.forEach(function(x){x.classList.add('oe-hide');x.dataset.oeq='1';[].forEach.call(x.querySelectorAll('p,li'),function(y){y.dataset.oeq='1'})});
    if(lst(els[0])&&mcq(e,lst(els[0]))){e.classList.add('oe-hide');return}
    var b=mkBtn(/model/i.test(e.textContent)?'Show model answer':/answers?/i.test(e.textContent)?'Show answers':'Show corrections');b.dataset.show=b.textContent;b.setAttribute('aria-expanded','false');revealAll(els,b);e.parentNode.insertBefore(b,e.nextSibling);e.classList.add('oe-hide')})}
function lvl(e){var h=/^H[1-6]$/.test(e.tagName)?e:e.firstElementChild;return +h.tagName.charAt(1)}
function panels(body){
  if(body.dataset.oeP)return;body.dataset.oeP='1';
  var EX=/practi[sc]e|exercise|drill|activity|quiz|\bgame\b|challenge|your turn|try it|common errors|test yourself|^(\d+\.\s*)?answers?\b|answer key/i,MD=/model (answer|response)|sample answer|practice charts?/i;
  [].slice.call(body.children).forEach(function(e){
    if(e.parentNode!==body||!isHead(e))return;var t=(e.textContent||'').trim();
    var md=MD.test(t),ex=EX.test(t);if(!md&&!ex)return;
    var L=lvl(e),w=d.createElement('div');w.className='oe-panel'+(md?' ex':'');body.insertBefore(w,e);
    var n=e,x;while(n&&!n.classList.contains('oe-toc')){x=n.nextElementSibling;w.appendChild(n);n=x;if(n&&isHead(n)&&lvl(n)<=L)break}})}
function toc(body){
  if(body.querySelector('.oe-toc'))return;var hs=[].slice.call(body.querySelectorAll('h2')).filter(function(h){return !h.closest('.oe-hide')});if(hs.length<4)return;
  var o=d.createElement('details');o.className='oe-toc';var h='<summary>In this article</summary><ol>';
  hs.forEach(function(x,i){x.id=x.id||('s'+(i+1));h+='<li><a href="#'+x.id+'">'+x.textContent.replace(/</g,'&lt;')+'</a></li>'});o.innerHTML=h+'</ol>';
  var f=body.firstElementChild,im=f&&(f.tagName==='IMG'||f.querySelector('img'))?f:null;body.insertBefore(o,im?im.nextSibling:f)}
/* Band 7, 8 and 9 comparison posts: green underline for good language, red for errors with the correction */
var ANN={"table": [["most of the attraction,", "attraction", "attractions"], ["the number of visitors went up from 9.5 million to 12.8 million"], ["the only place which became less popular"], ["this number decreased until 2.9 million", "decreased until", "decreased to"], ["rising from 0.8 million to 2.0 million"], ["increased slightly"], ["rose by around a third"], ["by far the most growth"], ["as the most visited attraction, which was the only one to lose visitors", "as the most visited attraction, which was the only one to lose visitors", "as the most visited attraction (the Royal Palace was the only one to lose visitors)"], ["more than doubled to 2.8 million"], ["recorded a steadier rise of half a million"], ["which welcomed 3.5 million visitors"], ["saw a gradual decline"], ["remained almost unchanged"], ["grew by about a third"], ["with most of this growth coming from the Science Centre"], ["lost its position as the most popular site"], ["almost trebled"], ["overtaking the Royal Palace at some point after 2015"], ["which moved them above the Old Harbour"], ["grew modestly but consistently"], ["making it the least visited attraction"]], "pie-chart": [["housing became the largest area of spending instead of food"], ["clothing became less importance", "less importance", "less important"], ["followed by housing at 22%"], ["together with other.", "other", "\"other\""], ["but it has risen to 14%", "has risen", "rose"], ["the money spent for clothing", "for", "on"], ["housing replaced food as the largest expense"], ["took a bigger share of the budget"], ["accounted for just over a third"], ["while the housing made up", "the housing", "housing"], ["these positions had been reversed:"], ["rose considerably"], ["the share for clothing halved"], ["relatively stable"], ["was distributed across six categories"], ["overtook food to become the largest single expense"], ["the two had almost exactly swapped places"], ["lost ground"], ["its share halving from 10% to 5%"], ["the share devoted to leisure"], ["edged up"], ["remained broadly stable"], ["meaning that almost all of the change"]], "bar-chart": [["Men were more active than women when they were young", "when they were young", "in the younger age groups"], ["so the difference between them changed with age"], ["but the drop was smaller"], ["48% of women aged 16–24 exercised regularly", "48% of women aged 16–24 exercised regularly", "Among women aged 16–24, 48% exercised regularly"], ["women were higher than men", "women were higher than men", "the figure for women was higher than for men"], ["they were 32%", "they were 32%", "the figure was 32%"], ["which is 7% more than men", "which is 7% more", "which was seven percentage points more"], ["the pattern was reversed for those aged 45 and over"], ["participation fell steadily"], ["Only a quarter of men"], ["which is less than half", "is", "was"], ["much less steep"], ["Just under half"], ["dropped only slightly"], ["at 41% and 32% respectively"], ["broken down by age"], ["the fall was far sharper among men"], ["As a result, the gender gap reversed:"], ["14 percentage points above"], ["by roughly 12 points per age group"], ["considerably more stable"], ["slipping only from 48% to 45%"], ["Consequently, women overtook men"], ["the over-65s"]], "combined-charts": [["This number fell at 490 kg", "fell at", "fell to"], ["By 2020, it had decreased to 400 kg"], ["the waste was reduced by 120 kg"], ["the decreases was bigger", "the decreases was", "the decreases were"], ["A quarter of the waste"], ["Only 8% of the wastes was composted", "the wastes", "the waste"], ["how this waste was dealt with"], ["fell steadily over the period", "steadily", "at an increasing rate"], ["the main method of disposal"], ["threw away"], ["The decreases became larger over time"], ["by far the most common option"], ["accounted for similar share", "similar share", "similar shares"], ["at 25% and 22% respectively"], ["at an increasing rate, across the period"], ["was being recovered in some way rather than buried"], ["recycling alone accounted for almost half"], ["Each resident generated"], ["by a further 50 kg"], ["fell by almost a quarter"], ["Turning to 2020"], ["meaning that over half"], ["Of the remainder"], ["avoided landfill altogether"]]};
function annot(pb){
  var m=w.location.pathname.match(/ielts-task-1-([a-z-]+)-band-7-8-and-9-answers-compared/);if(!m||!ANN[m[1]]||pb.querySelector('.oe-ann-key'))return;
  var ps=[].slice.call(pb.querySelectorAll('p,li,div')).filter(function(e){return !e.querySelector('p,li,div,table')});
  ANN[m[1]].forEach(function(a){
    for(var i=0;i<ps.length;i++){var tw=d.createTreeWalker(ps[i],4),n;while((n=tw.nextNode())){var k=n.nodeValue.indexOf(a[0]);if(k<0)continue;
      var r=n.splitText(k);r.splitText(a[0].length);
      if(a.length===1){var g=d.createElement('span');g.className='oe-good';r.parentNode.insertBefore(g,r);g.appendChild(r)}
      else{var j=a[0].indexOf(a[1]);var tail=r.splitText(j);tail.splitText(a[1].length);var del=d.createElement('del');del.className='oe-wrong';tail.parentNode.insertBefore(del,tail);del.appendChild(tail);var ins=d.createElement('ins');ins.className='oe-fix';ins.textContent=a[2];del.parentNode.insertBefore(ins,del.nextSibling);del.parentNode.insertBefore(d.createTextNode(' '),ins)}
      return}}});
  var h=[].slice.call(pb.querySelectorAll('h2,h3')).filter(function(x){return /^Band 7 answer$/.test(x.textContent.trim())})[0];
  if(h){var key=d.createElement('p');key.className='oe-ann-key';key.innerHTML='<span class="oe-good">Green underline</span> = good language or a strong point &nbsp;·&nbsp; <del class="oe-wrong">red</del> <ins class="oe-fix">= error and correction</ins>';var t=h;while(t.parentNode!==pb)t=t.parentNode;pb.insertBefore(key,t.nextSibling)}
}
function blogChrome(){
  [].forEach.call(d.querySelectorAll('span,a,button,li'),function(e){if(e.children.length)return;var t=(e.textContent||'').trim();
    if(t==='Alle berichten')e.textContent='All articles';
    if(t==='Meer'||t==='MEER')e.textContent='More';
    if(isPost()&&(t==='IELTS Resources & Practice'||t==='IELTS Writing Examples and Practice')&&!e.dataset.oeSm){e.dataset.oeSm='1';var h=e.closest('h1,h2,h3,h4')||e;h.style.setProperty('font-size','20px','important');h.style.setProperty('line-height','1.3','important');h.style.setProperty('margin-top','0','important');h.style.setProperty('margin-bottom','4px','important');e.style.setProperty('font-size','20px','important')}})}
function isPost(){return /^\/(blog\/)?f\//.test(w.location.pathname)}
function run(){
  try{blogChrome()}catch(e){}
  [].forEach.call(d.querySelectorAll('img[src*="orangeenglishielts.github.io"]'),function(i){var u=i.getAttribute('src').split('/:/')[0];if(u!==i.getAttribute('src'))i.setAttribute('src',u)});
  var secs=[].slice.call(d.querySelectorAll('section'));
  var blog=secs.filter(function(s){return s.querySelector('[data-aid=RSS_POST_DATE],[data-aid=RSS_FEEDS_RENDERED],[data-ux=BlogMainHeading]')&&(s.querySelector('[data-aid=RSS_VIEWPOST_SIDEBAR],[data-aid=RSS_FEED_CATEGORIES_RENDERED]')||/All Posts|All messages|Alle berichten/.test(s.textContent))});
  /* GoDaddy's blog widget sometimes renders in Dutch ("Alle berichten"), and its English label changed to "All messages", so also detect it by the post sidebar */
  var outer=blog[0]; if(!outer)return;
  outer.classList.add('oe-blog');
  try{blogChrome()}catch(e){}
  if(!isPost())return;
  outer.classList.add('oe-post');
  // Post pages: show only the header, the post and the footer
  secs.forEach(function(s,i){
    if(i===0||s===outer||outer.contains(s)||s.contains(outer)||i===secs.length-1)return;
    if(s.style.display!=='none')s.style.setProperty('display','none','important');
  });
  var sb=outer.querySelector('[data-aid=RSS_VIEWPOST_SIDEBAR]');var cell=sb&&sb.closest('[data-ux=GridCell]');if(cell){cell.classList.add('oe-side');cell.parentElement.classList.add('oe-pgrid')}
  // One H1 per post page: the post title
  [].forEach.call(d.querySelectorAll('h1'),function(h){if(h.classList.contains('oe-title'))return;var p=d.createElement('p');if(outer.contains(h)&&/^Orange English Blog$/.test(h.textContent.trim()))p.style.setProperty('display','none','important');p.className=h.className;p.innerHTML=h.innerHTML;h.replaceWith(p)});
  var t=outer.querySelector('[data-ux=BlogMainHeading]');
  if(t&&t.tagName!=='H1'){var h1=d.createElement('h1');[].forEach.call(t.attributes,function(a){h1.setAttribute(a.name,a.value)});h1.classList.add('oe-title');h1.innerHTML=t.innerHTML;t.replaceWith(h1)}
  var pb=outer.querySelector('[data-ux=BlogContent]'),pc=outer.querySelector('[data-aid=RSS_POST_CATEGORIES]');if(pb&&w.oeDrills)w.oeDrills();if(pb){fixLinks(pb);consult(pb,((pc?pc.textContent:'')+' '+(t0()?t0().textContent:'')+' '+w.location.pathname).toLowerCase());embeds(pb);options(pb);labels(pb);quiz(pb);annot(pb);if(n>=3){panels(pb);toc(pb)}sp27(pb)}if(pb)share(pb);if(pb&&t0())addCta(pb,(pc?pc.textContent:'').toLowerCase(),(t0().textContent||'').toLowerCase());
  if(pb)rights(pb);
  if(pb){byline();bio(pb);schema(pb)}
  if(!top0){top0=1;w.scrollTo(0,0)}
  if(pb)d.documentElement.classList.remove('oe-wait');
  /* Layout shift: GoDaddy gives post images no width or height, so reserve a 16:9 box (most are 1280x720) and correct it from the real size */
  [].forEach.call(pb?pb.querySelectorAll('img:not([data-oe-ar])'):[],function(i){i.setAttribute('data-oe-ar','1');var fit=function(){if(i.naturalWidth&&i.naturalHeight)i.style.aspectRatio=i.naturalWidth+'/'+i.naturalHeight};if(i.complete)fit();else i.addEventListener('load',fit)});
}
/* Author: byline under the post title, bio at the end of the post, and BlogPosting + Person structured data */
var AU={name:'Lindsey',url:'https://orangeenglish.nl/about',id:'https://orangeenglish.nl/about#lindsey',img:'https://learn.orangeenglish.nl/site-images/lindsey-avatar.jpg',job:'IELTS teacher and former IELTS examiner'};
function byline(){
  var t=t0();if(!t||d.querySelector('.oe-by'))return;
  var p=d.createElement('p');p.className='oe-by';
  p.setAttribute('style','margin:-4px 0 14px!important;font-size:15px!important;line-height:1.5!important;color:#5E564E!important');
  p.innerHTML='By <a href="'+AU.url+'" rel="author" style="color:#C4521E!important;font-weight:700;text-decoration:none">'+AU.name+'</a>, former IELTS examiner';
  t.parentNode.insertBefore(p,t.nextSibling);
}
function bio(pb){
  if(d.querySelector('.oe-bio'))return;
  if(!d.getElementById('oe-bio-css')){var c=d.createElement('style');c.id='oe-bio-css';c.textContent='.oe-bio{display:flex;gap:18px;align-items:flex-start;margin:32px 0 8px;padding:20px 22px;border:1px solid #E6DCCD;border-radius:18px;background:#fff}.oe-bio img{width:84px;height:84px;flex:none;border-radius:50%;object-fit:cover;background:#A8C3A6}.oe-bio .oe-bio-k{margin:0 0 4px!important;font-size:12.5px!important;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#8A5A3C!important}.oe-bio .oe-bio-n{margin:0 0 6px!important;font-family:Fraunces,Georgia,serif;font-weight:700;font-size:20px!important;color:#292929!important}.oe-bio p{margin:0 0 8px!important;font-size:15.5px!important;line-height:1.55!important;color:#3D3731!important}.oe-bio a{color:#C4521E!important;font-weight:700}@media(max-width:520px){.oe-bio{flex-direction:column}}';d.head.appendChild(c)}
  var b=d.createElement('aside');b.className='oe-bio';b.setAttribute('aria-label','About the author');
  b.innerHTML='<img src="'+AU.img+'" alt="Lindsey, founder of Orange English" width="84" height="84" loading="lazy"><div>'+
   '<p class="oe-bio-k">About the author</p><p class="oe-bio-n">Hi, I\u2019m Lindsey</p>'+
   '<p>I\u2019m a British English teacher based in Amsterdam and the founder of Orange English. I was an IELTS examiner for Writing and Speaking, and I\u2019ve also examined Cambridge English exams (CPE, CAE and FCE). I\u2019ve been preparing students for IELTS for more than 15 years, in China, India, Italy, the UK and the Netherlands, and I hold the DELTA, the CELTA and a PGCHE.</p>'+
   '<p><a href="'+AU.url+'">More about Lindsey</a></p></div>';
  pb.parentNode.insertBefore(b,pb.nextSibling);
}
var NLM={januari:1,februari:2,maart:3,april:4,mei:5,juni:6,juli:7,augustus:8,september:9,oktober:10,november:11,december:12,january:1,february:2,march:3,may:5,june:6,july:7,august:8,october:10};
function shownDate(){var e=d.querySelector('[data-aid=RSS_POST_DATE]'),m=e&&e.textContent.trim().toLowerCase().match(/^(\d{1,2})\s+([a-z]+)\s+(\d{4})$/);if(!m||!NLM[m[2]])return null;return m[3]+'-'+('0'+NLM[m[2]]).slice(-2)+'-'+('0'+m[1]).slice(-2)}
function schema(pb){
  if(d.getElementById('oe-ld'))return;
  var u=w.location.origin+w.location.pathname,slug=w.location.pathname.split('/').pop(),mt=function(k){var e=d.querySelector('meta[property="'+k+'"],meta[name="'+k+'"]');return e?e.getAttribute('content'):undefined};
  var s=d.createElement('script');s.type='application/ld+json';s.id='oe-ld';
  var person={'@type':'Person','@id':AU.id,name:AU.name,url:AU.url,image:AU.img,jobTitle:AU.job,worksFor:{'@id':'https://orangeenglish.nl/#org'},knowsAbout:['IELTS','IELTS Academic Writing','IELTS Speaking','Cambridge English exams','English language teaching'],hasCredential:['DELTA','CELTA','PGCHE (Postgraduate Certificate in Higher Education)'].map(function(n){return {'@type':'EducationalOccupationalCredential',name:n}})};
  var data={'@context':'https://schema.org','@graph':[{'@type':'BlogPosting','@id':u+'#post',mainEntityOfPage:u,url:u,headline:((t0()&&t0().textContent)||'').trim(),description:mt('og:description'),image:mt('og:image'),inLanguage:'en-GB',datePublished:shownDate()||undefined,author:{'@id':AU.id},publisher:{'@id':'https://orangeenglish.nl/#org'}},person,{'@type':'EducationalOrganization','@id':'https://orangeenglish.nl/#org',name:'Orange English',url:'https://orangeenglish.nl/',founder:{'@id':AU.id},sameAs:['https://www.youtube.com/@Orange-English-IELTS','https://www.instagram.com/orange_english_ielts/']}]};
  var put=function(){s.textContent=JSON.stringify(data)};put();d.head.appendChild(s);
  fetch('https://blog.apps.secureserver.net/v1/website/35418f61-2038-41e1-ab67-47129c7154b3/feed').then(function(r){return r.json()}).then(function(j){var p=(j.feed||[]).filter(function(x){return x.slug===slug})[0];if(!p)return;var bp=data['@graph'][0];bp.datePublished=p.date;if(p.publishedDate&&p.publishedDate>p.date)bp.dateModified=p.publishedDate;if(p.featuredImage)bp.image=p.featuredImage;if(p.categories&&p.categories.length)bp.articleSection=p.categories[0];put()}).catch(function(){});
}
/* Copyright line at the end of every blog post, under the share box */
function rights(pb){
  if(d.querySelector('.oe-rights'))return;
  var p=d.createElement('p');p.className='oe-rights';
  p.setAttribute('style','margin:22px 0 6px!important;font-size:13px!important;line-height:1.5!important;color:#7a746c!important;text-align:center');
  p.innerHTML='\u00a9 '+new Date().getFullYear()+' Orange English \u00b7 <a href="https://orangeenglish.nl" style="color:inherit!important;text-decoration:underline">orangeenglish.nl</a>. All rights reserved.';
  var after=d.querySelector('.oe-share')||pb;after.parentNode.insertBefore(p,after.nextSibling);
}
/* The free 20-minute IELTS plan (Calendly) is switched off while lessons are full (Dec 2026).
   Old "book a free plan" paragraphs in posts become an offer that matches the post: Speaking posts go to the mock test, the rest to Writing feedback. */
function consult(root,topic){
  var sp=/speaking/.test(topic);
  [].forEach.call(root.querySelectorAll('a[href*="calendly.com/orangeenglish/free-consultation"]'),function(a){
    var p=a.closest('p,li')||a.parentNode;if(!p||p.getAttribute('data-oe-consult'))return;p.setAttribute('data-oe-consult','1');
    p.innerHTML=sp
      ?'Want to know your Speaking band before test day? <a href="https://orangeenglish.nl/ielts-speaking-mock-test">Book a Speaking mock test</a> with me on Zoom, run like the real exam, with your predicted bands and feedback ($45).'
      :'Want to know what band your writing is at now? Send me a Task 1 or Task 2 answer and I\u2019ll mark it as a former IELTS examiner: <a href="https://orangeenglish.nl/ielts-writing-feedback">get your writing marked</a>, from $18.';
  });
}
/* Old links inside post text: github.io addresses redirect to learn.orangeenglish.nl, and old ielts.org PDF addresses now 404 (Dec 2026). */
function fixLinks(root){
  var P='https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-guides/';
  [].forEach.call(root.querySelectorAll('a[href]'),function(a){
    var h=a.getAttribute('href'),n=h
      .replace(/^https?:\/\/orangeenglishielts\.github\.io\/linegraphs\//,'https://learn.orangeenglish.nl/')
      .replace(/^https?:\/\/(www\.)?ielts\.org\/cdn\/(Guides|ielts-guides)\//,P);
    if(n!==h)a.setAttribute('href',n);
  });
}
/* Interactive activities: a link in a post to a page under /linegraphs/practice/ becomes an embedded activity, with the link kept as a full-screen option. */
function embeds(pb){
  [].forEach.call(pb.querySelectorAll('a[href*="orangeenglishielts.github.io/linegraphs/practice/"],a[href*="learn.orangeenglish.nl/practice/"]'),function(a){
    if(a.getAttribute('data-oe-emb'))return;a.setAttribute('data-oe-emb','1');
    if(!d.getElementById('oe-embed-css')){var c=d.createElement('style');c.id='oe-embed-css';c.textContent='.oe-embed{position:relative;margin:22px 0 10px;border-radius:14px;background:#fff}.oe-embed:before{content:"Loading the activities\\2026";position:absolute;left:0;right:0;top:44%;text-align:center;color:#5E564E;font-size:15px}.oe-embed iframe{position:relative;display:block;width:100%;border:1px solid #EFE7DC;border-radius:14px;background:transparent}';d.head.appendChild(c)}
    var src=a.href.split('#')[0].split('?')[0]+'?embed=1',box=d.createElement('div'),f=d.createElement('iframe');
    box.className='oe-embed';f.src=src;f.title=(a.textContent||'Interactive activity').trim();f.setAttribute('allowfullscreen','');f.setAttribute('allow','fullscreen; autoplay');
    var host=a.closest('p')||a;host.parentNode.insertBefore(box,host);box.appendChild(f);
    f.style.height=Math.max(260,Math.round((box.clientWidth||700)*0.6)+50)+'px';
    w.addEventListener('message',function(e){if(e.source===f.contentWindow&&e.data&&e.data.oeH5P&&e.data.height>100)f.style.height=Math.min(9000,e.data.height)+'px'});
  })}
/* The five 2027 Speaking/topic posts overlap in Google, so each one names its own job and links to the others (audit, Month 2). */
function sp27(pb){
  if(d.querySelector('.oe-sp27'))return;
  var P=[
    ['ielts-speaking-topics-for-2027-15-topics-with-vocabulary','The main guide','15 IELTS Speaking topics for 2027, with the vocabulary for each'],
    ['ielts-speaking-questions-2027-a-former-examiners-guide','Parts 1, 2 and 3','How each part of the Speaking test works, and how to practise answers that sound natural'],
    ['ielts-speaking-part-1-questions-for-2027-20-with-sample-answers','Part 1 only','20 questions to practise short, natural answers, with a sample answer for each topic'],
    ['ielts-speaking-part-2-cue-cards-for-2027-15-topics-to-practise','Part 2 only','15 cue cards to practise the two-minute talk, with a planning method'],
    ['which-ielts-topics-could-come-up-in-2027-11-ideas-to-practise','Writing and Speaking','11 topics that could come up in 2027, with Task 2 and Part 3 practice questions']
  ];
  var slug=w.location.pathname.split('/').pop(),me=-1;P.forEach(function(x,i){if(x[0]===slug)me=i});if(me<0)return;
  if(!d.getElementById('oe-sp27-css')){var c=d.createElement('style');c.id='oe-sp27-css';c.textContent='.oe-sp27{margin:28px 0;padding:18px 20px;border:1px solid #E6DCCD;border-radius:18px;background:#FBF7F0}.oe-sp27 .k{margin:0 0 4px!important;font-size:12.5px!important;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#8A5A3C!important}.oe-sp27 h3{margin:0 0 10px!important;font-family:Fraunces,Georgia,serif;font-size:20px!important}.oe-sp27 ul{margin:0!important;padding:0!important;list-style:none!important}.oe-sp27 li{margin:0 0 10px!important;font-size:15.5px!important;line-height:1.45!important}.oe-sp27 li b{display:block;font-size:12.5px;letter-spacing:.06em;text-transform:uppercase;color:#B4501A}.oe-sp27 a{color:#C4521E!important;font-weight:700}.oe-sp27 .me{color:#6b6259}';d.head.appendChild(c)}
  var b=d.createElement('aside');b.className='oe-sp27';b.setAttribute('aria-label','IELTS Speaking 2027 guides');
  b.innerHTML='<p class="k">IELTS Speaking 2027</p><h3>My five guides, and what each one is for</h3><ul>'+P.map(function(x,i){return '<li><b>'+x[1]+'</b>'+(i===me?'<span class="me">'+x[2]+' (you\u2019re reading this one)</span>':'<a href="/blog/f/'+x[0]+'">'+x[2]+'</a>')+'</li>'}).join('')+'</ul>';
  pb.appendChild(b);
}
function share(pb){
  if(d.querySelector('.oe-share'))return;
  if(!d.getElementById('oe-share-css')){var c=d.createElement('style');c.id='oe-share-css';c.textContent='.oe-share{margin:32px 0 8px;padding:18px 20px;border:1px solid #E6DCCD;border-radius:18px;background:#FFFDF8;font-family:inherit}.oe-share p{margin:0 0 12px!important;font-weight:700;font-size:16px;color:#292929}.oe-share div{display:flex;flex-wrap:wrap;gap:10px}.oe-share a,.oe-share button{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px;border-radius:999px;border:1.5px solid #292929;background:#fff;color:#292929!important;font-family:inherit;font-size:15px;font-weight:600;line-height:1;text-decoration:none!important;cursor:pointer}.oe-share a:hover,.oe-share button:hover{background:#292929;color:#FBF7F0!important}.oe-share svg{width:18px;height:18px;flex:none}';d.head.appendChild(c)}
  var u=w.location.origin+w.location.pathname,t=((t0()&&t0().textContent)||d.title||'').trim(),U=encodeURIComponent(u),T=encodeURIComponent(t);
  var I=function(p){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>'};
  var b=d.createElement('div');b.className='oe-share';
  b.innerHTML='<p>Share this post</p><div>'+
   '<a href="https://wa.me/?text='+T+'%20'+U+'" target="_blank" rel="noopener">'+I('<path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/>')+'WhatsApp</a>'+
   '<a href="https://www.linkedin.com/sharing/share-offsite/?url='+U+'" target="_blank" rel="noopener">'+I('<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>')+'LinkedIn</a>'+
   '<a href="mailto:?subject='+T+'&amp;body='+T+'%0A%0A'+U+'">'+I('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>')+'Email</a>'+
   '<button type="button" class="oe-copy">'+I('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/>')+'<span>Copy link</span></button></div>';
  b.innerHTML+='<p class="oe-follow-h">More quick IELTS tips</p><div class="oe-follow">'+
   '<a href="https://www.youtube.com/@Orange-English-IELTS" target="_blank" rel="noopener">'+I('<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z"/>')+'YouTube</a>'+
   '<a href="https://www.instagram.com/orange_english_ielts/" target="_blank" rel="noopener">'+I('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5v.01"/>')+'Instagram</a></div>';
  if(!d.getElementById('oe-follow-css')){var fc=d.createElement('style');fc.id='oe-follow-css';fc.textContent='.oe-share .oe-follow-h{margin:20px 0 12px!important;padding-top:16px;border-top:1px solid #E6DCCD}';d.head.appendChild(fc)}
  // Hide GoDaddy's built-in share row (empty while Facebook and X sharing are switched off)
  [].forEach.call(d.querySelectorAll('[data-aid^=RSS_SOCIAL_SHARE_BOTTOM]'),function(i){var k=i.closest('[data-ux=Block]');if(k)k.style.setProperty('display','none','important')});
  pb.parentNode.insertBefore(b,pb.nextSibling);
  b.querySelector('.oe-copy').addEventListener('click',function(){var sp=this.querySelector('span'),ok=function(){sp.textContent='Link copied';setTimeout(function(){sp.textContent='Copy link'},2000)};
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(u).then(ok,function(){fb()})}else fb();
    function fb(){var a=d.createElement('textarea');a.value=u;d.body.appendChild(a);a.select();try{d.execCommand('copy');ok()}catch(e){}a.remove()}})}
/* Scroll reveal: sections gently fade up as they come into view (pages that load this file, not blog posts) */
function scrollReveal(){
  if(w.__oeRv||isPost()||!('IntersectionObserver' in w))return;
  if(w.matchMedia&&w.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  w.__oeRv=1;
  var c=d.createElement('style');c.id='oe-reveal-css';c.textContent='html body .oe-reveal{transition:opacity .8s ease,transform .8s cubic-bezier(.2,.7,.2,1)!important}@media screen{html body .oe-reveal:not(.oe-in){opacity:0!important;transform:translateY(28px)!important}}';d.head.appendChild(c);
  var items=[],secs=[].slice.call(d.querySelectorAll('section'));
  secs.forEach(function(s,i){
    if(i<2)return;
    var box=s.querySelector('[data-ux=Container],[data-ux=SplitLayout]')||s;
    [].forEach.call(box.children,function(ch){
      var cells=ch.querySelectorAll(':scope > [data-ux=GridCell], :scope > [data-ux=Grid] > [data-ux=GridCell]');
      if(cells.length>1)[].forEach.call(cells,function(g,k){g.style.transitionDelay=(k%3)*110+'ms';items.push(g)});
      else items.push(ch);
    });
  });
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('oe-in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:0.08});
  items.forEach(function(el){
    if(el.offsetHeight<2||el.getBoundingClientRect().top<w.innerHeight)return;
    el.classList.add('oe-reveal');io.observe(el);
  });
  // Backup in case the observer is slow: show anything that has scrolled into view
  var tk=0;function chk(){tk=0;var v=w.innerHeight;[].forEach.call(d.querySelectorAll('.oe-reveal:not(.oe-in)'),function(el){if(el.getBoundingClientRect().top<v*0.95)el.classList.add('oe-in')})}
  w.addEventListener('scroll',function(){if(!tk)tk=setTimeout(chk,250)},{passive:true});
}
function t0(){return d.querySelector('.oe-post [data-ux=BlogMainHeading]')}
var top0=0,n=0,iv=setInterval(function(){run();if(n<12&&isPost()&&w.scrollY>1500)w.scrollTo(0,0);if(n===4)scrollReveal();if(++n>50)clearInterval(iv)},300);run();
}catch(e){}})();
