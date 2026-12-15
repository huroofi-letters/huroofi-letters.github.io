/* Huroofi's educational shop. All amounts are integer agorot; no real transactions or pupil data. */
(() => {
  'use strict';
  const BOI='https://www.boi.org.il/ar/', realCoins=BOI+'roles-ar/coins/', realNotes=BOI+'information/%D9%86%D9%82%D9%88%D8%AF%D9%8A/';
  const values=[10,50,100,200,500,1000,2000,5000,10000,20000];
  const noteColors={2000:'#a3334a',5000:'#1d6550',10000:'#9a4509',20000:'#24568e'};
  const names={10:'10 أغورات',50:'نصف شيقل',100:'1 شيقل',200:'2 شيقل',500:'5 شواقل',1000:'10 شواقل',2000:'20 شيقل',5000:'50 شيقل',10000:'100 شيقل',20000:'200 شيقل'};
  const nf=new Intl.NumberFormat('en',{numberingSystem:'latn',maximumFractionDigits:2});
  const number=n=>nf.format(n), sum=a=>a.reduce((v,x)=>v+x,0), fmt=n=>`<bdi class="dk-val">${number(n/100)} ₪</bdi>`;
  const token=n=>`<span aria-hidden="true" class="dk-token ${noteColors[n]?'dk-paper':'dk-metal'}"${noteColors[n]?` style="--note:${noteColors[n]}"`:` data-coin="${n}"`}><b>${n===10?'10':n===50?'0.5':number(n/100)}</b><small>${n===10?'أغورات':n===50?'شيقل':'₪'}</small></span>`;
  const glyphs={
    '🏪':'<path d="M3 10h18l-2-6H5zM5 10v10h14V10M9 20v-6h6v6M3 10c0 4 5 4 5 0 0 4 4 4 4 0 0 4 4 4 4 0 0 4 5 4 5 0"/>',
    '👛':'<rect x="3" y="6" width="18" height="14" rx="3"/><path d="m5 6 10-3 1 3m5 5h-6a2 2 0 0 0 0 4h6"/>',
    '🧺':'<path d="M3 10h18l-2 10H5zM7 10l4-6m6 6-4-6m-3 9v4m4-4v4"/>',
    '📝':'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M9 9h6m-6 4 2 2 4-4"/>',
    '🐷':'<path d="M6 17 5 20h3l1-2h6l1 2h3l-1-4 2-1h2v-5h-3l-1-4-4 2A8 8 0 0 0 4 12H2m8-1h4m3 1h.1"/>',
    '🎉':'<path d="m3 21 5-13 8 8zM16 3v3m5 2-3 2m0 10 2 1M8 3l2 2m8 9 3-1"/>',
    '🪙':'<circle cx="12" cy="12" r="9"/><path d="M9 15V8h5a2 2 0 0 1 0 4H9m0 3h6"/>',
    '🎒':'<rect x="5" y="6" width="14" height="15" rx="4"/><path d="M9 6V3h6v3M8 15h8v4H8zm2-4h4"/>',
    '🚲':'<circle cx="5" cy="17" r="3"/><circle cx="19" cy="17" r="3"/><path d="m5 17 4-8 4 8H5m8 0 4-9m-3-3h4l1 12"/>',
    '🍎':'<path d="M12 8c-7-5-11 3-6 10 4 6 5 0 7 2 4 5 9-4 7-9-1-3-4-4-8-3zm0 0V4m0 3 4-4"/>',
    '📓':'<rect x="5" y="4" width="14" height="16" rx="2"/><path d="M8 4v16m3-11h5m-5 4h5"/>',
    '🖍️':'<path d="m5 19 3-8 9-9 5 5-9 9zm3-8 5 5m1-11 5 5"/>',
  };
  const art=(key)=>glyphs[key]?`<svg class="dk-svg" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${glyphs[key]}</svg>`:'';
  const modes=[['count','👛','عُدّ النقود','كم معك في المحفظة؟'],['pay','🧺','ادفع وخُذ الباقي','اختَر النقود واحسب ما يرجع لك.'],['need','📝','أحتاج أم أريد؟','اختَر ما يلزمك أولًا.'],['save','🐷','وفّر في الحصّالة','قرّب هدفك خطوة بخطوة.']];
  const counts=[{cash:[100,200,500],answers:[700,800,900]},{cash:[1000,500,100,50,10],answers:[1660,1560,1650]},{cash:[5000,2000,2000,1000],answers:[9000,11000,10000]},{cash:[10000,5000,5000],answers:[15000,20000,18000]}];
  const sales=[{emoji:'🍎',item:'تفّاحة',price:300,cash:[100,200,500],change:[100,200,300]}, {emoji:'📓',item:'دفتر',price:700,cash:[500,200,1000],change:[200,300,400]}, {emoji:'🖍️',item:'علبة ألوان',price:1850,cash:[1000,500,200,100,50,2000],change:[50,150,250]}, {emoji:'🎒',item:'حقيبة',price:15000,cash:[20000],change:[3000,5000,7000]}];
  const needs=[['نسيت ماءك وأنت عطشان. ما الأولوية الآن؟',['🚰','ماء',1],['🫧','فقاعات صابون',0],'الماء حاجة عندما نعطش. يمكن تأجيل لعبة الفقاعات.'],['غدًا في الصف تحتاج أن تكتب ولا يوجد لديك قلم. ماذا تشتري أولًا؟',['🧸','لعبة',0],['✏️','قلم رصاص',1],'القلم يلزمك للكتابة الآن؛ اللعبة رغبة يمكن تأجيلها.'],['تمطر ولا يوجد عندك ما يحميك من المطر. ما الأولوية؟',['☔','مظلّة',1],['🍬','حلوى',0],'المظلّة تساعدك الآن. الحلوى قد تعجبك، لكنها ليست الأولوية.']];
  const goals=[{item:'📚 كتاب',goal:1000,already:400,cash:[400,600,800],deposit:[200,200,200]}, {item:'⚽ كرة',goal:3000,already:1500,cash:[1000,1500,2000],deposit:[500,500,500]}, {item:'🚲 درّاجة',goal:20000,already:10000,cash:[2000,5000,10000],deposit:[2000,3000,5000]}];
  const css=`
#dk-shop{direction:rtl;--dk:#0b5449;--dk-ink:#183832;--dk-paper:#fffdf5;--dk-stroke:#eddcb8;color:var(--dk-ink);line-height:1.7;font-family:inherit}
#dk-shop *{box-sizing:border-box}#dk-shop h2,#dk-shop h3,#dk-shop p{margin:0}#dk-shop :focus-visible{outline:3px solid #6948a9;outline-offset:3px}
.dk-head{display:flex;gap:12px;align-items:center;margin:6px 0 14px}.dk-head h2{font-size:24px}.dk-head small{color:#52675f;font-weight:700}.dk-head button{background:white;color:var(--dk);border:1px solid var(--dk-stroke);border-radius:50%;width:44px;height:44px;font-size:24px;flex:none;cursor:pointer}
.dk-hero{border-radius:24px;padding:18px 19px;background:#07564a;color:#fff8db;overflow:hidden;position:relative;isolation:isolate;margin-bottom:17px}.dk-awning{height:11px;position:absolute;inset:0 0 auto;background:repeating-linear-gradient(90deg,#ffd270 0 26px,#fff0bc 26px 52px);border-radius:0 0 8px 8px}.dk-hero h3{font-size:27px;margin-top:8px!important;line-height:1.35}.dk-hero p{font-size:14px;max-width:74%;margin-top:7px!important}.dk-svg{width:1em;height:1em;vertical-align:-.13em}.dk-hero .dk-icon{position:absolute;inset:auto auto 10px 12px;font-size:50px;opacity:.97}.dk-badge{font-size:12px;font-weight:800;display:inline-block;border-radius:22px;background:#ffe5a4;color:#383015;padding:3px 10px;margin-top:11px}
.dk-grid{display:grid;grid-template-columns:1fr 1fr;gap:9px}.dk-menu,.dk-card{border:1px solid var(--dk-stroke);background:var(--dk-paper);border-radius:18px;padding:13px 14px;box-shadow:0 3px 0 #e8dcc690}.dk-menu{font:inherit;text-align:right;color:inherit;cursor:pointer;min-width:0;min-height:100px}.dk-menu span:first-child{font-size:25px;display:block}.dk-menu b,.dk-menu small{display:block}.dk-menu small{font-size:12px;color:#506058;line-height:1.55;margin-top:3px}
.dk-card{margin-bottom:11px}.dk-card h3{font-size:19px}.dk-muted{font-size:13px;color:#476057}.dk-progress{display:flex;gap:6px;align-items:center;margin-bottom:10px}.dk-progress span{height:7px;flex:1;background:#e5dec8;border-radius:12px}.dk-progress .done{background:#0b8570}.dk-round{display:block;font-size:13px;margin-bottom:5px;color:#4a6155;font-weight:800}
.dk-money{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-block:8px}.dk-token{display:inline-flex;flex-direction:column;justify-content:center;align-items:center;line-height:1.1;min-width:50px;min-height:49px;direction:rtl;vertical-align:middle}.dk-token b{font-size:19px;line-height:1.2}.dk-token small{font-size:10px;font-weight:800}.dk-metal{width:50px;height:50px;border-radius:50%;background:#f8e1a9;border:3px double #9c7328;color:#442f10;box-shadow:0 2px 0 #d3aa61}.dk-metal[data-coin="100"],.dk-metal[data-coin="200"],.dk-metal[data-coin="500"]{border-color:#6e807e;background:#edf1ed;color:#263b39;box-shadow:0 2px 0 #bac9c3}.dk-paper{min-width:64px;border:1px solid var(--note);color:white;background:var(--note);border-radius:12px;box-shadow:inset 0 0 0 3px #ffffff42,0 2px 0 #112a3e26}
.dk-tap{font:inherit;border:2px solid transparent;background:transparent;border-radius:14px;padding:3px;cursor:pointer}.dk-tap[aria-pressed=true]{background:#d7eee4;border-color:#0b725d}.dk-tap:disabled{cursor:default}.dk-line{display:flex;justify-content:space-between;gap:8px;border-top:1px solid #e8dfc9;padding-top:9px;margin-top:10px;font-weight:800}.dk-val{font-variant-numeric:tabular-nums;white-space:nowrap;direction:ltr;color:#104e40}.dk-btn,.dk-choice,.dk-link{font:inherit;display:block;width:100%;color:#083f35;background:#e4f3e9;border:1px solid #a9c9b7;min-height:46px;padding:8px 10px;border-radius:13px;font-weight:800;cursor:pointer;text-align:center;text-decoration:none}.dk-btn{margin-top:9px}.dk-btn.dk-go{background:#086052;color:#fff;border-color:#07564a}.dk-btn:disabled{opacity:.55;cursor:default}.dk-choices{display:flex;gap:7px;margin-top:10px}.dk-choice{flex:1 1 0;width:auto}.dk-choice[disabled]{cursor:default}.dk-choice.dk-correct{background:#c8ebd2;border-color:#30744a}.dk-fb{min-height:18px;font-size:14px;font-weight:700;color:#7d3817;margin-top:8px!important}.dk-fb.good{color:#1d5b39}.dk-gallery{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}.dk-sample{display:grid;justify-items:center;gap:6px;text-align:center;font-size:11px;padding:7px 1px}.dk-sample b{white-space:nowrap}.dk-savings{height:16px;background:#e7e0cc;border-radius:20px;overflow:hidden;margin:12px 0 6px}.dk-savings i{display:block;background:#16866c;height:100%;border-radius:20px}.dk-foot{padding:8px 8px 0;color:#476057;font-size:12px;text-align:center}
@media(max-width:350px){.dk-hero .dk-icon{font-size:40px}.dk-menu,.dk-card{padding:10px}.dk-choice{padding-inline:4px}.dk-token{min-width:46px}.dk-metal{width:46px;height:46px}.dk-paper{min-width:56px}}
`;
  const style=document.createElement('style');style.textContent=css;document.head.append(style);
  let route='menu', step=0, selected=new Set(), stage='', paid=0, feedback='', won=false, guess=null, practice=0;
  const tables={count:counts,pay:sales,need:needs,save:goals};
  const clear=()=>{selected=new Set();stage='';paid=0;feedback='';won=false;guess=null;practice=0;};
  const cue={count:'جمّع قيمة النقود، لا عدد القطع فقط.',pay:'الباقي = ما دفعتَ ناقص ثمن السلعة.',need:'الحاجة شيء يلزمك الآن. الرغبة شيء تحبّه وقد تستطيع تأجيله.',save:'هدف التوفير مبلغ تجمعه بالتدريج. ليس عليك أن تدفعه كلّه اليوم.'};
  const button=(action,text,kind='')=>`<button type="button" class="dk-btn ${kind}" data-dk="${action}">${text}</button>`;
  const choices=(opts,numeric=true)=>`<div class="dk-choices">${opts.map(([value,label])=>`<button type="button" class="dk-choice${won&&guess===value?' dk-correct':''}" data-dk="answer" data-value="${value}"${won?' disabled':''}>${numeric?fmt(label):label}</button>`).join('')}</div>`;
  const labels=opts=>opts.map(x=>[x,x]);
  const bill=(money,tappable=false)=>`<div class="dk-money">${money.map((n,i)=>tappable?`<button type="button" class="dk-tap" data-dk="coin" data-value="${i}" aria-label="${names[n]}، القطعة ${number(i+1)}" aria-pressed="${selected.has(i)}">${token(n)}</button>`:`<span role="img" aria-label="${names[n]}">${token(n)}</span>`).join('')}</div>`;
  const checkFeed=()=>`<p class="dk-fb${won?' good':''}" id="dk-message" role="status" tabindex="-1">${feedback}</p>`;
  const card=html=>`<div class="dk-card">${html}</div>`;
  const hero=(title,caption,icon)=>`<div class="dk-hero"><div class="dk-awning"></div><span class="dk-icon" aria-hidden="true">${art(icon)}</span><h3>${title}</h3><p>${caption}</p><span class="dk-badge">لعبة تعليمية • نقود لعب</span></div>`;
  const menu=()=>hero('دكّانة حروفي','عُدّ نقودك، تسوّق، ووفّر لهدف تحبّه.','🏪')+`<div class="dk-grid">${modes.map(([key,icon,title,sub])=>`<button type="button" class="dk-menu" data-dk="${key}"><span aria-hidden="true">${art(icon)}</span><b>${title}</b><small>${sub}</small></button>`).join('')}</div>`+button('money',art('🪙')+' تعرّف إلى الشيقل: حتى 200')+`<p class="dk-foot">لا شراء حقيقي. يمكنك إعادة أي لعبة.</p>`;
  const gallery=()=>card('<h3>العملات المعدنية</h3><p class="dk-muted">الشيقل الواحد = 100 أغورة. نصف الشيقل = 50 أغورة.</p>'+`<div class="dk-gallery">${values.slice(0,6).map(sample).join('')}</div>`+`<a class="dk-link" href="${realCoins}" target="_blank" rel="noopener noreferrer">شاهد صور العملات الحقيقية ↗</a>`)+card('<h3>الأوراق النقدية</h3>'+`<div class="dk-gallery" style="grid-template-columns:repeat(2,1fr)">${values.slice(6).map(sample).join('')}</div>`+`<a class="dk-link" href="${realNotes}" target="_blank" rel="noopener noreferrer">شاهد صور الأوراق الحقيقية ↗</a>`)+`<p class="dk-foot">الرسوم هنا للّعب فقط. الصور الحقيقية على موقع بنك إسرائيل.</p>`;
  function sample(n){return `<div class="dk-sample">${token(n)}<b>${names[n]}</b></div>`;}
  function round(){
    const table=tables[route], total=table.length, q=table[step];
    if(!q)return hero('أحسنت!','أكملتَ '+number(total)+' جولات. جرّب مهمّة ثانية في الدكّانة.','🎉')+card(`<p>${cue[route]}</p>`)+button('replay','أعِد اللعب')+button('menu','إلى الدكّانة','dk-go');
    const progress=`<small class="dk-round">الجولة ${number(step+1)} من ${number(total)}</small><div class="dk-progress" aria-hidden="true">${table.map((_,i)=>`<span${i<step||i===step&&won?' class="done"':''}></span>`).join('')}</div>`;
    let content;
    if(route==='count') content=`<h3>كم معك في المحفظة؟</h3>${bill(q.cash)}${choices(labels(q.answers))}`;
    if(route==='pay') {
      const bought=`<h3>${art(q.emoji)} ${q.item}</h3><div class="dk-line"><span>السعر</span>${fmt(q.price)}</div>`;
      content=!stage?`${bought}<p class="dk-muted">اختر النقود التي ستدفعها. يمكنك إلغاء الاختيار بالضغط عليها ثانيةً.</p>${bill(q.cash,true)}<div class="dk-line"><span>اخترتَ</span><span id="dk-total">${fmt(sum([...selected].map(i=>q.cash[i])))}</span></div>${button('tender','ادفع','dk-go')}`:`${bought}<div class="dk-line"><span>دفعتَ</span>${fmt(paid)}</div>${stage==='exact'?'<p>دفعتَ الثمن بالضبط. لا باقي.</p>':'<h3>كم الباقي؟</h3>'+choices(labels(q.change.includes(paid-q.price)?q.change:otherChange(paid-q.price)))}`;
    }
    if(route==='need') content=`<h3>${q[0]}</h3>${choices(q.slice(1,3).map(([icon,label,k])=>[k,`${art(icon)} ${label}`]),false)}`;
    if(route==='save') {
      const saved=q.already+sum(q.deposit.slice(0,practice));
      content=`<h3>${art(q.item.split(' ')[0])} ${q.item.split(' ')[1]}</h3><div class="dk-line"><span>هدفي</span>${fmt(q.goal)}</div><div class="dk-savings" role="progressbar" aria-label="التوفير" aria-valuenow="${saved}" aria-valuemin="0" aria-valuemax="${q.goal}"><i style="width:${100*saved/q.goal}%"></i></div><p>في الحصّالة الآن: ${fmt(saved)}</p>`;
      if(stage!=='deposit')content+=`<h3>كم ينقصك لتصل إلى هدفك؟</h3>${choices(labels(q.cash))}`;
      else if(!won)content+=`<p class="dk-muted">أضِف خطوة توفير إلى الحصّالة.</p>${button('deposit','أودِع '+fmt(q.deposit[practice]),'dk-go')}`;
    }
    return progress+card(content+checkFeed()+(won?button('next',step===total-1?'النتيجة':'الجولة التالية','dk-go'):''));
  }
  function otherChange(x){return [...new Set([Math.max(0,x-100),x,x+100])].sort((a,b)=>a-b);}
  function render(focus){
    const title=route==='menu'?'دكّانة حروفي':route==='money'?'تعرّف إلى الشيقل':modes.find(m=>m[0]===route)[2];
    show(`<section id="dk-shop"><header class="dk-head"><button type="button" data-dk="back" aria-label="رجوع">›</button><div><h2 id="dk-title" tabindex="-1">${title}</h2><small>التربية المالية</small></div></header>${route==='menu'?menu():route==='money'?gallery():round()}</section>`);
    document.getElementById('dk-shop').addEventListener('click',handle);
    (focus==='msg'?document.getElementById('dk-message'):focus?document.getElementById('dk-title'):null)?.focus({preventScroll:true});
  }
  function handle(event){
    const el=event.target.closest('button[data-dk]');if(!el||el.disabled)return;
    const cmd=el.dataset.dk,v=Number(el.dataset.value),q=tables[route]?.[step];
    if(cmd==='back'){if(route==='menu'){home();return;}route='menu';step=0;clear();render(true);return;}
    if(cmd==='menu'||cmd==='money'||Object.hasOwn(tables,cmd)){route=cmd;step=0;clear();render(true);return;}
    if(cmd==='replay'||cmd==='next'){step=cmd==='replay'?0:step+1;clear();render(true);return;}
    if(!q||won)return;
    if(cmd==='coin'){
      if(selected.has(v))selected.delete(v);else selected.add(v);
      el.setAttribute('aria-pressed',String(selected.has(v)));
      document.getElementById('dk-total').innerHTML=fmt(sum([...selected].map(i=>q.cash[i])));
      document.getElementById('dk-message').textContent='';feedback='';return;
    }
    if(cmd==='tender'){
      const value=sum([...selected].map(i=>q.cash[i]));
      if(value<q.price){feedback='المبلغ أقلّ من السعر. أضِف قطعة أو ورقة أخرى.';document.getElementById('dk-message').textContent=feedback;return;}
      paid=value; stage=paid===q.price?'exact':'change'; won=stage==='exact'; feedback=won?'أحسنت! الثمن مدفوع بالضبط.':'اطرح السعر ممّا دفعت لتحسب الباقي.';render('msg');return;
    }
    if(cmd==='deposit'){
      practice++;
      won=practice===q.deposit.length;
      feedback=won?'وصلتَ إلى هدفك! المبالغ الصغيرة تتجمّع.':'اقتربتَ أكثر من هدفك.';
      render('msg');return;
    }
    if(cmd==='answer'){
      const correct=route==='count'?sum(q.cash):route==='pay'?paid-q.price:route==='need'?1:q.goal-q.already;
      if(v!==correct){feedback=route==='need'?'فكّر: ما الذي يلزمك في هذه الحالة الآن؟':cue[route];document.getElementById('dk-message').textContent=feedback;return;}
      guess=v;
      if(route==='save'){stage='deposit';feedback='صحيح! لنوفّر الباقي على دفعات.';}
      else {won=true;feedback=route==='need'?q[3]:route==='pay'?`صحيح! ${fmt(paid)} ناقص ${fmt(q.price)} يساوي ${fmt(v)}.`:`ممتاز! معك ${fmt(v)}.`;}
      render('msg');
    }
  }
  document.addEventListener('DOMContentLoaded',()=>{
    const previous=window.home;
    window.home=function(...args){
      const result=previous.apply(this,args), anchor=document.querySelector('#app button[onclick="games()"]')?.closest('.row');
      if(!anchor||document.getElementById('dk-launch'))return result;
      const launch=document.createElement('button');launch.type='button';launch.className='btn';launch.id='dk-launch';launch.style.cssText='background:#0b6859;box-shadow:0 5px 0 #064239';launch.innerHTML=art('🏪')+' دكّانة حروفي: التربية المالية';
      launch.addEventListener('click',()=>{route='menu';step=0;clear();render(true);});anchor.after(launch);return result;
    };
  });
})();
