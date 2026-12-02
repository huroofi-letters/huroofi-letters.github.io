/* ===== الأعداد 1-10: نتعرّف عليها ونميّزها (جزء من «ألوان وأشكال وأشياء») ===== */
(function(){
const NM=['واحد','اثنان','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة','عشرة','أحد عشر','اثنا عشر','ثلاثة عشر','أربعة عشر','خمسة عشر','ستة عشر','سبعة عشر','ثمانية عشر','تسعة عشر','عشرون'];
const COLS=['#e54646','#3582df','#f7d339','#2caa6e','#f68c32','#9b68c7','#ed91b8','#986541','#4db9ab','#7b8794'];
const KEY='huroofi_num_v1';
let S={max:5};try{S=Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const sv=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
(function m(){Promise.all([fetch('1-nums-audio.json').then(r=>r.json()),fetch('6-6-nums20-audio.json').then(r=>r.json()).catch(()=>({}))]).then(([j0,j1])=>{const j=Object.assign({},j0,j1);const g=()=>{if(typeof AUD!=='undefined'&&Object.keys(AUD).length>300)Object.assign(AUD,j);else setTimeout(g,400)};g()}).catch(()=>{})})();
const star='<path d="M30 4l7.5 17 18.5 1.8-14 12.2 4.2 18.2L30 43.5 13.8 53.2 18 35 4 22.8 22.5 21z"/>';
function objs(n,sz){const c=n<=5?n:Math.ceil(n/2),rows=n<=5?1:2;const w=sz||44;let h='';
 for(let i=0;i<n;i++){const r=i<c?0:1,x=(i<c?i:i-c)*(w+4),y=r*(w+4);h+=`<svg viewBox="0 0 60 56" width="${w}" height="${w}" style="position:absolute;left:${x}px;top:${y}px" fill="${COLS[(i)%COLS.length]}" stroke="#293c58" stroke-width="2">${star}</svg>`}
 return `<div dir="ltr" style="position:relative;width:${c*(w+4)}px;height:${rows*(w+4)}px;margin:0 auto">${h}</div>`}
window.numHome=function(){
 show(`<div class="top"><button class="sp" onclick="basics()">›</button><h3>الأعداد من 1 إلى 20</h3><span></span></div><p class="sub">اضغط على عدد، اسمعه وعدّ معنا.</p>
 <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:10px;direction:ltr">${NM.map((n,i)=>`<button class="ch" aria-label="${n}" style="height:72px;font-size:34px;font-weight:800" onclick="numLearn(${i})">${i+1}</button>`).join('')}</div>
 <div class="spacer"></div><button class="btn" onclick="numPlay()">نلعب بالأعداد</button><p class="small">نشاط قصير مع شخص كبير. بدون وقت وبدون خسارة.</p>`);
 say('الأعداد');
};
window.numLearn=function(i){
 const n=i+1;
 show(`<div class="top"><button class="sp" onclick="numHome()">›</button><h3>الأعداد</h3><span class="num">${n}/20</span></div><div class="spacer"></div>
 <div style="text-align:center;font-size:120px;font-weight:800;line-height:1.1;color:#293c58" dir="ltr">${n}</div>
 <h1 style="text-align:center;margin:4px">${NM[i]}</h1><div style="min-height:110px;display:flex;align-items:center;justify-content:center;margin:10px 0">${objs(n,n<=5?52:(n<=10?44:28))}</div>
 <div class="row"><button class="btn alt" style="margin:0" onclick="say('${NM[i]}')">اسمع الاسم</button><button class="btn alt" style="margin:0" onclick="say('عدّ معنا');setTimeout(()=>say(${JSON.stringify(NM.slice(0,n))}),900)">عدّ معنا</button></div><div class="spacer"></div>
 <button class="btn" onclick="${n<20?`numLearn(${i+1})`:'numPlay()'}">${n<20?'التالي':'هيا نلعب'}</button>`);
 setTimeout(()=>say(NM[i]),200);
};
let Q=null;
window.numPlay=function(){
 const pool=[];for(let i=0;i<S.max;i++)pool.push(i+1);
 const qs=[];const base=sh(pool);for(let k=0;k<6;k++)qs.push({n:base[k%base.length],t:k%2});
 Q={qs:sh(qs),i:0,score:0};numQ()};
function numQ(){
 const z=Q;if(!z)return numHome();
 if(z.i>=z.qs.length){const k=kid();if(k){k.stars+=z.score;save()}
  if(z.score>=5&&S.max<20){S.max=Math.min(20,S.max+5);sv()}
  show(`<div class="spacer"></div><h1 style="text-align:center">أحسنت!</h1><p class="say">لعبنا وتعلّمنا الأعداد</p><p class="sub num">${z.score} / ${z.qs.length}</p>${S.max>=20?'<p class="sub">صرنا نلعب بالأعداد من 1 إلى 20.</p>':''}<div class="spacer"></div><button class="btn" onclick="numPlay()">نلعب مرة ثانية</button><button class="btn alt" onclick="numHome()">الأعداد</button>`);say('أنهيتَ اللعبة! أحسنت!');return}
 const x=z.qs[z.i],all=[];for(let i=1;i<=Math.max(S.max,5);i++)all.push(i);
 const opts=sh([x.n,...pick(all.filter(a=>a!==x.n),2)]);let first=true,locked=false;
 const head=x.t===0?`<p class="say">اسمع واختر الرقم</p><button class="btn alt" onclick="say('${NM[x.n-1]}')">أعد الصوت</button>`:`<p class="say">كم عددها؟</p><div style="min-height:120px;display:flex;align-items:center;justify-content:center;margin:8px 0">${objs(x.n,x.n<=5?52:(x.n<=10?44:28))}</div>`;
 show(`<div class="top"><button class="sp" onclick="numHome()">›</button><div class="bar"><i style="width:${z.i/z.qs.length*100}%"></i></div></div>${head}<div class="spacer"></div>
 <div dir="ltr" style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">${opts.map(o=>`<button class="ch numChoice" data-v="${o}" style="height:130px;font-size:70px;font-weight:800;display:flex;align-items:center;justify-content:center">${o}</button>`).join('')}</div><p id="nfeedback" class="sub" style="min-height:40px"></p><div class="spacer"></div>`);
 document.querySelectorAll('.numChoice').forEach(b=>b.onclick=()=>{if(locked)return;const v=+b.dataset.v;
  if(v===x.n){locked=true;b.classList.add('ok');if(first)z.score++;good();$('#nfeedback').textContent='أحسنت! '+NM[x.n-1];say(['أحسنت!',NM[x.n-1]]);setTimeout(()=>{z.i++;numQ()},1500)}
  else{first=false;b.classList.add('no');$('#nfeedback').textContent='حاول مرة ثانية';say(['حاول مرة ثانية'])}});
 setTimeout(()=>say(x.t===0?['اسمع واختر الرقم',NM[x.n-1]]:['كم عددها؟']),200);
}
const _b=window.basics;
window.basics=function(){_b.apply(this,arguments);
 const sm=document.querySelector('p.small');
 const html=`<button class="opt" style="min-height:126px" onclick="numHome()"><span style="display:block;font-size:64px;font-weight:800;line-height:90px;direction:ltr">123</span><b>الأعداد من 1 إلى 20</b></button>`;
 if(sm)sm.insertAdjacentHTML('beforebegin',html)};
})();

/* ===== القراءة للصف الأول: الطريقة الصوتية التركيبية، على مراحل (حرف + حركة = مقطع، ثم كلمة) ===== */
(function(){
const AV='2-reading-audio.json';
(function m(){fetch(AV).then(r=>r.json()).then(j=>{const g=()=>{if(typeof AUD!=='undefined'&&Object.keys(AUD).length>300)Object.assign(AUD,j);else setTimeout(g,400)};g()}).catch(()=>{})})();
const AV2='1-reading2-audio.json';
(function m2(){fetch(AV2).then(r=>r.json()).then(j=>{const g=()=>{if(typeof AUD!=='undefined'&&Object.keys(AUD).length>300)Object.assign(AUD,j);else setTimeout(g,400)};g()}).catch(()=>{})})();
const ST=[
{n:1,letters:'د ر س م ح',mark:'الفتحة',syl:['دَ','رَ','سَ','مَ','حَ'],
 words:[['دَرَسَ',['دَ','رَ','سَ'],'📖'],['مَدَحَ',['مَ','دَ','حَ'],'👏'],['سَرَدَ',['سَ','رَ','دَ'],'🗣️'],['رَسَمَ',['رَ','سَ','مَ'],'✏️']],
 goal:'يعرف الأحرف د ر س م ح بشكلها وصوتها، ويقرأ المقاطع مع الفتحة، ويركّب منها كلمات من ثلاثة مقاطع، ويكتب هذه الأحرف وينسخ كلمات المرحلة، ويكتب الكلمة التي يسمعها بترتيب حروفها.'},
{n:2,letters:'ب ج ك ت ف',mark:'ألف المد',syl:['بَا','جَا','كَا','تَا','فَا'],
 words:[['بَابَا',['بَا','بَا'],'👨'],['مَامَا',['مَا','مَا'],'👩'],['كَتَبَ',['كَ','تَ','بَ'],'✍️'],['فَتَحَ',['فَ','تَ','حَ'],'🚪']],
 goal:'يقرأ المقطع الذي فيه ألف المد (صوت طويل) مثل بَا جَا كَا تَا فَا، ويقرأ كلمات من مقطعين وثلاثة، وينسخها ويكتبها إملاءً.'},
{n:3,letters:'ن ع ز ش و',mark:'الضمة',syl:['نُ','عُ','زُ','شُ','وُ'],
 words:[['شَرَحَ',['شَ','رَ','حَ'],'📝'],['زَرَعَ',['زَ','رَ','عَ'],'🌱'],['وَزَنَ',['وَ','زَ','نَ'],'⚖️']],
 goal:'يعرف الضمة ويفرّق بينها وبين الفتحة، ويقرأ المقاطع نُ عُ زُ شُ وُ، ويقرأ كلمات جديدة، وينسخها ويكتبها إملاءً.'},
{n:4,letters:'ل ق خ ص ط',mark:'واو المد',syl:['لُو','قُو','خُو','صُو','طُو'],
 words:[['خَرَجَ',['خَ','رَ','جَ'],'🚶'],['طَلَبَ',['طَ','لَ','بَ'],'🙋'],['صَرَخَ',['صَ','رَ','خَ'],'📢']],
 goal:'يقرأ المقطع الذي فيه واو المد (صوت طويل) مثل لُو قُو خُو صُو طُو، ويقرأ كلمات من ثلاثة مقاطع، وينسخها ويكتبها إملاءً.'},
{n:5,adv:1,letters:'كل الأحرف السابقة',mark:'قراءة وكتابة',syl:['✍️'],
 goal:'مرحلة متقدمة: يكتب الأحرف التي تعلّمها من الأعلى إلى الأسفل، ويكتب كلمات كما تُلفظ بترتيب حروفها، ويقرأ جملة قصيرة مشكولة وينتبه إلى النقطة في آخرها، وينسخ الجملة، ويكتب جملة يسمعها بترتيب كلماتها وينهيها بنقطة.'}];
const WL=ST.slice(0,4).flatMap(s=>s.words);
const SENT=[['بَابَا كَتَبَ.','✍️'],['بَابَا زَرَعَ.','🌱'],['بَابَا خَرَجَ.','🚶'],['بَابَا فَتَحَ.','🚪']];
const LET5=ST.slice(0,4).flatMap(s=>s.letters.split(' '));
const strip=w=>w.replace(/[\u064B-\u0652]/g,'');
const KEY='huroofi_read_v1';let P={p:{},open:1};
try{P=Object.assign(P,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const sv=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}};
const pr=(s,a)=>((P.p[s]||{})[a])||0;
const setp=(s,a,v)=>{P.p[s]=P.p[s]||{};P.p[s][a]=Math.max(P.p[s][a]||0,v);sv()};
const unlocked=s=>s<=P.open;
const css=document.createElement('style');css.textContent=`.rd-syl{font-size:54px;min-height:104px;direction:rtl}.rd-word{text-align:center;font-size:64px;font-weight:800;color:#293c58;margin:6px 0}.rd-pic{text-align:center;font-size:110px;line-height:1.2}.rd-tile{font-size:46px;min-width:86px;min-height:86px}.rd-slot{display:inline-flex;align-items:center;justify-content:center;min-width:80px;min-height:80px;border:3px dashed #9fb3c8;border-radius:18px;font-size:46px;font-weight:800;margin:4px;color:#293c58}.rd-slot.f{border-style:solid;border-color:#19b36b;background:#e6f9ef}.rd-g{background:#fff;border:2px solid var(--line);border-radius:18px;padding:12px 14px;margin:10px 0;text-align:right}.rd-g b{display:block;font-size:19px;margin-bottom:4px}.rd-g small{display:block;font-size:14px;line-height:1.7}`;document.head.appendChild(css);
const KEYS=s=>s==5?['write','spell','sent','dsent','copy']:['syl','build','read','write','dict'];
const bar=(s)=>'⭐'.repeat(KEYS(s).filter(k=>pr(s,k)>=60).length)||'☆';
window.rdHome=function(){
 show(`<div class="top"><button class="sp" onclick="rdBack()">›</button><h3>نقرأ</h3><span></span></div>
 <p class="sub">نركّب الحرف مع الحركة فيصير مقطعًا، ثم نركّب المقاطع فتصير كلمة. مرحلة بعد مرحلة.</p>
 ${ST.map(s=>unlocked(s.n)?`<button class="opt" style="min-height:92px" onclick="rdStage(${s.n})"><span class="num" style="font-size:40px;min-width:54px">${s.n}</span><span style="flex:1;text-align:right"><b>المرحلة ${s.n}: ${s.adv?'متقدمة: نقرأ ونكتب':s.syl.join(' ')}</b><small style="display:block;font-weight:600;font-size:14px">${s.mark} · ${bar(s.n)}</small></span></button>`:`<button class="opt" style="min-height:80px;opacity:.55" onclick="say('أنهِ المرحلة السابقة أولًا')"><span style="font-size:34px">🔒</span><span style="flex:1;text-align:right"><b>المرحلة ${s.n}: ${s.adv?'متقدمة: نقرأ ونكتب':s.syl.join(' ')}</b></span></button>`).join('')}
 <button class="btn alt" onclick="rdParent()">📋 للأهل: هدف كل مرحلة</button>`);
 say('نقرأ');
};
window.rdBack=function(){try{(kid()?home:welcome)()}catch(e){welcome()}};
window.rdStage=function(n){const s=ST[n-1];
 if(n===5)return rdStage5();
 show(`<div class="top"><button class="sp" onclick="rdHome()">›</button><h3>المرحلة ${n}</h3><span></span></div>
 <div class="rd-g"><b>هدف المرحلة</b><small>${s.goal}</small></div>
 <button class="btn" onclick="rdLearn(${n})">1. نتعرّف على المقاطع ${pr(n,'learn')?'✓':''}</button>
 <button class="btn alt" onclick="rdSyl(${n})">2. نسمع ونختار المقطع ${pr(n,'syl')>=60?'✓':''}</button>
 <button class="btn alt" onclick="rdBuild(${n})">3. نركّب الكلمة ${pr(n,'build')>=60?'✓':''}</button>
 <button class="btn alt" onclick="rdRead(${n})">4. نقرأ الكلمة ونختار الصورة ${pr(n,'read')>=60?'✓':''}</button>
 <button class="btn alt" onclick="rdWr(${n})">5. نكتب وننسخ ${pr(n,'write')>=60?'✓':''}</button>
 <button class="btn alt" onclick="rdDict(${n})">6. إملاء: نسمع ونكتب الكلمة ${pr(n,'dict')>=60?'✓':''}</button>`);
};
window.rdLearn=function(n,i){const s=ST[n-1];
 show(`<div class="top"><button class="sp" onclick="rdStage(${n})">›</button><h3>المقاطع</h3><span></span></div>
 <p class="sub">اضغط على المقطع واسمعه. الحرف + ${s.mark} = مقطع.</p>
 <div style="display:grid;grid-template-columns:repeat(${s.syl.length>4?3:2},1fr);gap:12px">${s.syl.map(x=>`<button class="ch rd-syl" onclick="rdTap(${n},'${x}',this)">${x}</button>`).join('')}</div>
 <p class="small" style="text-align:center">اضغط على كل المقاطع لتكمل.</p>`);
 window._rdT=new Set();
};
window.rdTap=function(n,x,b){say(x);b.classList.add('ok');window._rdT.add(x);if(window._rdT.size>=ST[n-1].syl.length){setp(n,'learn',100);setTimeout(()=>{say('أحسنت!');rdStage(n)},1400)}};
function others(s,x){const base=s.syl.filter(y=>y!==x);const ex=[];
 if(s.n===3){const c=x[0];ex.push(c+'\u064E')}
 if(s.n===4){const c=x[0];ex.push(c+'\u064F',c+'\u064E')}
 return sh(ex.concat(base)).slice(0,2)}
window.rdSyl=function(n){const s=ST[n-1];window._rq={n,q:sh(s.syl.concat(s.syl)).slice(0,6),i:0,sc:0};rdSQ()};
function rdSQ(){const z=window._rq;if(!z)return rdHome();
 if(z.i>=z.q.length){const pc=Math.round(z.sc/z.q.length*100);setp(z.n,'syl',pc);return rdEnd(z.n,z.sc,z.q.length,'rdSyl')}
 const x=z.q[z.i],s=ST[z.n-1],opts=sh([x,...others(s,x)]);let first=true,lock=false;
 show(`<div class="top"><button class="sp" onclick="rdStage(${z.n})">›</button><div class="bar"><i style="width:${z.i/z.q.length*100}%"></i></div></div><p class="say">اسمع واختر المقطع</p><button class="btn alt" onclick="say('${x}')">أعد الصوت</button><div class="spacer"></div>
 <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">${opts.map(o=>`<button class="ch rd-syl" data-s="${o}">${o}</button>`).join('')}</div><p id="rdf" class="sub" style="min-height:36px"></p>`);
 document.querySelectorAll('.rd-syl').forEach(b=>b.onclick=()=>{if(lock)return;
  if(b.dataset.s===x){lock=true;b.classList.add('ok');if(first)z.sc++;good();$('#rdf').textContent='أحسنت!';say(['أحسنت!',x]);setTimeout(()=>{z.i++;rdSQ()},1500)}
  else{first=false;b.classList.add('no');bad();$('#rdf').textContent='حاول مرة ثانية';say(['حاول مرة ثانية',x])}});
 setTimeout(()=>say(['اسمع واختر المقطع',x]),200);
}
function rdEnd(n,sc,tot,fn){const s=ST[n-1];
 const unl=!ST[n-1].adv&&pr(n,'syl')>=60&&pr(n,'build')>=60&&P.open===n&&n<5;
 if(unl){P.open=n+1;sv()}
 try{fanfare();confetti()}catch(e){}
 show(`<div class="spacer"></div><h1 style="text-align:center">أحسنت!</h1><p class="sub num">${sc} / ${tot}</p>${unl?`<p class="sub" style="text-align:center">فتحنا المرحلة ${n+1}! 🎉</p>`:''}<div class="spacer"></div><button class="btn" onclick="${fn}(${n})">نلعب مرة ثانية</button><button class="btn alt" onclick="rdStage(${n})">المرحلة ${n}</button>`);
 say('أحسنت!');
}
window.rdBuild=function(n){const s=ST[n-1];window._rb={n,w:sh(s.words),i:0,sc:0};rdBQ()};
function rdBQ(){const z=window._rb;if(!z)return rdHome();
 if(z.i>=z.w.length){setp(z.n,'build',Math.round(z.sc/z.w.length*100));return rdEnd(z.n,z.sc,z.w.length,'rdBuild')}
 const w=z.w[z.i],parts=w[1];let nx=0,errs=0;
 show(`<div class="top"><button class="sp" onclick="rdStage(${z.n})">›</button><div class="bar"><i style="width:${z.i/z.w.length*100}%"></i></div></div><p class="say">ركّب الكلمة</p><div class="rd-pic">${w[2]}</div>
 <div dir="rtl" style="text-align:center;min-height:96px" id="rdslots">${parts.map(()=>'<span class="rd-slot"></span>').join('')}</div><div class="spacer"></div>
 <div dir="rtl" style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center">${sh(parts.map((p,k)=>[p,k])).map(([p,k])=>`<button class="ch rd-tile" data-p="${p}">${p}</button>`).join('')}</div><p id="rdf" class="sub" style="min-height:36px"></p>`);
 document.querySelectorAll('.rd-tile').forEach(b=>b.onclick=()=>{if(b.disabled)return;
  if(b.dataset.p===parts[nx]){const sl=document.querySelectorAll('.rd-slot')[nx];sl.textContent=b.dataset.p;sl.classList.add('f');b.disabled=true;b.style.opacity=.3;say(b.dataset.p);nx++;
   if(nx===parts.length){good();if(!errs)z.sc++;$('#rdf').textContent='أحسنت! '+w[0];setTimeout(()=>say(['أحسنت!',w[0]]),700);setTimeout(()=>{z.i++;rdBQ()},2600)}}
  else{errs++;b.classList.add('no');bad();setTimeout(()=>b.classList.remove('no'),500);$('#rdf').textContent='حاول مرة ثانية';say('حاول مرة ثانية')}});
 setTimeout(()=>say('ركّب الكلمة'),200);
}
window.rdRead=function(n){const s=ST[n-1];window._rr={n,w:sh(s.words),i:0,sc:0};rdRQ()};
function rdRQ(){const z=window._rr;if(!z)return rdHome();
 if(z.i>=z.w.length){setp(z.n,'read',Math.round(z.sc/z.w.length*100));return rdEnd(z.n,z.sc,z.w.length,'rdRead')}
 const w=z.w[z.i],pool=ST.flatMap(s=>s.words).filter(x=>x[0]!==w[0]),opts=sh([w,...pick(ST[z.n-1].words.filter(x=>x[0]!==w[0]).concat(pool),2)]);
 const uniq=[];opts.forEach(o=>{if(!uniq.find(u=>u[2]===o[2]))uniq.push(o)});
 let first=true,lock=false;
 show(`<div class="top"><button class="sp" onclick="rdStage(${z.n})">›</button><div class="bar"><i style="width:${z.i/z.w.length*100}%"></i></div></div><p class="say">اقرأ الكلمة</p><div class="rd-word">${w[0]}</div><button class="btn alt" onclick="say('${w[0]}')">🔊 اسمع الكلمة</button><div class="spacer"></div>
 <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">${uniq.map(o=>`<button class="ch rd-opt" data-w="${o[0]}" style="height:130px;font-size:64px;display:flex;align-items:center;justify-content:center">${o[2]}</button>`).join('')}</div><p id="rdf" class="sub" style="min-height:36px"></p>`);
 document.querySelectorAll('.rd-opt').forEach(b=>b.onclick=()=>{if(lock)return;
  if(b.dataset.w===w[0]){lock=true;b.classList.add('ok');if(first)z.sc++;good();$('#rdf').textContent='أحسنت!';say(['أحسنت!',w[0]]);setTimeout(()=>{z.i++;rdRQ()},1600)}
  else{first=false;b.classList.add('no');bad();$('#rdf').textContent='حاول مرة ثانية';say('حاول مرة ثانية')}});
}
window.rdParent=function(){
 show(`<div class="top"><button class="sp" onclick="rdHome()">›</button><h3>للأهل</h3><span></span></div>
 <p class="sub">الطريقة المتبعة في كتب الصف الأول: الطريقة الصوتية التركيبية. في كل مرحلة أربعة أو خمسة أحرف وحركة واحدة، ثم مقاطع، ثم كلمات، ثم كتابة الأحرف ونسخ الكلمات، ثم إملاء.</p>
 ${ST.map(s=>`<div class="rd-g"><b>المرحلة ${s.n}: ${s.adv?'متقدمة':s.letters} · ${s.mark}</b><small>${s.goal}</small><small>${s.adv?`${pr(5,'write')>=60?'✅':'⬜'} يكتب الأحرف &nbsp; ${pr(5,'spell')>=60?'✅':'⬜'} إملاء كلمة &nbsp; ${pr(5,'sent')>=60?'✅':'⬜'} يقرأ الجملة &nbsp; ${pr(5,'dsent')>=60?'✅':'⬜'} إملاء جملة &nbsp; ${pr(5,'copy')>=60?'✅':'⬜'} ينسخ جملة`:`${pr(s.n,'syl')>=60?'✅':'⬜'} يقرأ المقاطع &nbsp; ${pr(s.n,'build')>=60?'✅':'⬜'} يركّب الكلمة &nbsp; ${pr(s.n,'read')>=60?'✅':'⬜'} يقرأ الكلمة ويختار صورتها &nbsp; ${pr(s.n,'write')>=60?'✅':'⬜'} يكتب وينسخ &nbsp; ${pr(s.n,'dict')>=60?'✅':'⬜'} إملاء`}</small>${s.n>P.open?`<button class="btn alt" style="margin-top:8px" onclick="P_open(${s.n})">فتح هذه المرحلة</button>`:''}</div>`).join('')}
 <p class="small">كل مرحلة تُفتح بعد أن ينهي الطفل المقاطع والتركيب بنجاح، وللأهل أن يفتحوها مبكرًا.</p>`);
};
window.P_open=function(n){P.open=Math.max(P.open,n);sv();rdParent()};

window.rdStage5=function(){
 show(`<div class="top"><button class="sp" onclick="rdHome()">›</button><h3>المرحلة 5: متقدمة</h3><span></span></div>
 <div class="rd-g"><b>هدف المرحلة</b><small>${ST[4].goal}</small></div>
 <button class="btn" onclick="rdWrite()">1. نكتب الحرف ${pr(5,'write')>=60?'✓':''}</button>
 <button class="btn alt" onclick="rdSpell()">2. نسمع ونرتّب الحروف ${pr(5,'spell')>=60?'✓':''}</button>
 <button class="btn alt" onclick="rdSent()">3. نقرأ الجملة ${pr(5,'sent')>=60?'✓':''}</button>
 <button class="btn alt" onclick="rdDSent()">4. إملاء: نسمع ونرتّب الجملة ${pr(5,'dsent')>=60?'✓':''}</button>
 <button class="btn alt" onclick="rdCopyS()">5. ننسخ جملة ${pr(5,'copy')>=60?'✓':''}</button>`)};
window.rdWrite=function(){window._rw={l:sh(LET5).slice(0,5),i:0};rdWQ()};
function rdWQ(){const z=window._rw;if(!z)return rdHome();
 if(z.i>=z.l.length){setp(5,'write',100);try{fanfare();confetti()}catch(e){}
  show(`<div class="spacer"></div><h1 style="text-align:center">أحسنت!</h1><p class="say">كتبنا ${z.l.length} أحرف</p><div class="spacer"></div><button class="btn" onclick="rdWrite()">نكتب أحرفًا أخرى</button><button class="btn alt" onclick="rdStage5()">المرحلة 5</button>`);say('أحسنت!');return}
 const c=z.l[z.i],x=byC[c];
 show(`<div class="top"><button class="sp" onclick="rdStage5()">›</button><div class="bar"><i style="width:${z.i/z.l.length*100}%"></i></div></div><p class="say">اكتب الحرف <b>${c}</b></p><p class="sub">نبدأ من الأعلى ونكتب بين السطرين.</p>
 <div style="position:relative;flex:none;margin:8px auto;width:300px;height:250px;background:#fff;border:3px solid var(--line);border-radius:20px;touch-action:none"><div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:170px;color:#c3cfdd;line-height:1;font-weight:700">${c}</div><div style="position:absolute;left:12px;right:12px;top:62px;border-top:2px dashed #b9c8d6"></div><div style="position:absolute;left:12px;right:12px;bottom:62px;border-top:2px dashed #b9c8d6"></div><canvas id="rdc" width="300" height="250" style="position:absolute;inset:0;touch-action:none"></canvas></div>
 <div class="row"><button class="btn alt" style="margin:0" onclick="rdClear()">امسح</button><button class="btn alt" style="margin:0" onclick="say('${x.name}')">🔊 اسم الحرف</button></div>
 <button class="btn" onclick="rdWDone()">انتهيت</button>`);
 const cv=$('#rdc'),g=cv.getContext('2d');g.lineWidth=12;g.lineCap='round';g.lineJoin='round';g.strokeStyle='#2563eb';let d=false,ink=0;
 const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*300/r.width,(e.clientY-r.top)*250/r.height]};
 cv.onpointerdown=e=>{d=true;const[p,q]=pt(e);g.beginPath();g.moveTo(p,q);g.lineTo(p+.1,q+.1);g.stroke();cv.setPointerCapture(e.pointerId)};
 cv.onpointermove=e=>{if(!d)return;const[p,q]=pt(e);g.lineTo(p,q);g.stroke();ink++;window._rdink=ink};
 cv.onpointerup=cv.onpointercancel=()=>{d=false};
 window._rdink=0;window.rdClear=()=>{g.clearRect(0,0,300,250);window._rdink=0};
 setTimeout(()=>say(['اكتب الحرف',x.name]),200);
}
window.rdWDone=function(){if((window._rdink||0)<8){say('اكتب الحرف أولًا');return}good();window._rw.i++;rdWQ()};
window.rdSpell=function(){window._rs={w:sh(WL).slice(0,5),i:0,sc:0};rdSPQ()};
function rdSPQ(){const z=window._rs;if(!z)return rdHome();
 if(z.i>=z.w.length){const nn=z.n||5,kk=z.key||'spell';setp(nn,kk,Math.round(z.sc/z.w.length*100));try{fanfare();confetti()}catch(e){}
  show(`<div class="spacer"></div><h1 style="text-align:center">أحسنت!</h1><p class="sub num">${z.sc} / ${z.w.length}</p><div class="spacer"></div><button class="btn" onclick="${nn===5?'rdSpell()':'rdDict('+nn+')'}">نلعب مرة ثانية</button><button class="btn alt" onclick="${nn===5?'rdStage5()':'rdStage('+nn+')'}">رجوع</button>`);say('أحسنت!');return}
 const w=z.w[z.i],ls=[...strip(w[0])];let nx=0,errs=0;
 show(`<div class="top"><button class="sp" onclick="${(z.n||5)===5?'rdStage5()':'rdStage('+z.n+')'}">›</button><div class="bar"><i style="width:${z.i/z.w.length*100}%"></i></div></div><p class="say">اسمع واكتب الكلمة بالحروف</p><div class="rd-pic">${w[2]}</div><div style="text-align:center"><button class="btn alt" style="width:auto;padding:10px 22px" onclick="say('${w[0]}')">🔊 اسمع الكلمة</button></div>
 <div dir="rtl" style="text-align:center;min-height:96px" id="rdslots">${ls.map(()=>'<span class="rd-slot"></span>').join('')}</div><div class="spacer"></div>
 <div dir="rtl" style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center">${sh(ls).map(p=>`<button class="ch rd-tile" data-p="${p}">${p}</button>`).join('')}</div><p id="rdf" class="sub" style="min-height:36px"></p>`);
 document.querySelectorAll('.rd-tile').forEach(b=>b.onclick=()=>{if(b.disabled)return;
  if(b.dataset.p===ls[nx]){const sl=document.querySelectorAll('.rd-slot')[nx];sl.textContent=b.dataset.p;sl.classList.add('f');b.disabled=true;b.style.opacity=.3;nx++;
   if(nx===ls.length){good();if(!errs)z.sc++;$('#rdf').textContent='أحسنت! '+w[0];setTimeout(()=>say(['أحسنت!',w[0]]),500);setTimeout(()=>{z.i++;rdSPQ()},2600)}}
  else{errs++;b.classList.add('no');bad();setTimeout(()=>b.classList.remove('no'),500);$('#rdf').textContent='حاول مرة ثانية';say('حاول مرة ثانية')}});
 setTimeout(()=>say(['اسمع واكتب الكلمة بالحروف',w[0]]),200);
}
window.rdSent=function(){window._rt={w:sh(SENT),i:0,sc:0};rdSEQ()};
function rdSEQ(){const z=window._rt;if(!z)return rdHome();
 if(z.i>=z.w.length){setp(5,'sent',Math.round(z.sc/z.w.length*100));try{fanfare();confetti()}catch(e){}
  show(`<div class="spacer"></div><h1 style="text-align:center">أحسنت!</h1><p class="sub num">${z.sc} / ${z.w.length}</p><div class="spacer"></div><button class="btn" onclick="rdSent()">نلعب مرة ثانية</button><button class="btn alt" onclick="rdStage5()">المرحلة 5</button>`);say('أحسنت!');return}
 const w=z.w[z.i],opts=sh(SENT);let first=true,lock=false;
 show(`<div class="top"><button class="sp" onclick="rdStage5()">›</button><div class="bar"><i style="width:${z.i/z.w.length*100}%"></i></div></div><p class="say">اقرأ الجملة</p><div class="rd-word" style="font-size:52px">${w[0]}</div><p class="small" style="text-align:center">النقطة (.) تعني أن الجملة انتهت.</p><div style="text-align:center"><button class="btn alt" style="width:auto;padding:10px 22px" onclick="say('${w[0]}')">🔊 اسمع الجملة</button></div><div class="spacer"></div>
 <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px">${opts.map(o=>`<button class="ch rd-opt" data-w="${o[0]}" style="height:120px;font-size:60px;display:flex;align-items:center;justify-content:center">${o[1]}</button>`).join('')}</div><p id="rdf" class="sub" style="min-height:36px"></p>`);
 document.querySelectorAll('.rd-opt').forEach(b=>b.onclick=()=>{if(lock)return;
  if(b.dataset.w===w[0]){lock=true;b.classList.add('ok');if(first)z.sc++;good();$('#rdf').textContent='أحسنت!';say(['أحسنت!',w[0]]);setTimeout(()=>{z.i++;rdSEQ()},1700)}
  else{first=false;b.classList.add('no');bad();$('#rdf').textContent='حاول مرة ثانية';say('حاول مرة ثانية')}});
 setTimeout(()=>say('اقرأ الجملة'),200);
}

/* ===== الكتابة والنسخ والإملاء ===== */
const CWS='position:relative;flex:none;margin:8px auto;width:100%;max-width:340px;background:#fff;border:3px solid var(--line);border-radius:20px;touch-action:none;overflow:hidden';
function rdFin(n,key,pc,again,back){setp(n,key,pc);try{fanfare();confetti()}catch(e){}
 show(`<div class="spacer"></div><h1 style="text-align:center">أحسنت!</h1><p class="sub" style="text-align:center">أنهيتَ هذا التمرين</p><div class="spacer"></div><button class="btn" onclick="${again}">نلعب مرة ثانية</button><button class="btn alt" onclick="${back}">رجوع</button>`);say('أحسنت!')}
function rdCan(ghost,size,h,after,prompt,spk,back){
 show(`<div class="top"><button class="sp" onclick="${back}">›</button><div class="bar"><i style="width:${after.pct}%"></i></div></div><p class="say">${prompt}</p><p class="sub">نكتب من اليمين إلى اليسار، والحروف تقف على السطر.</p>
 <div style="${CWS};height:${h}px"><div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:${size}px;color:#c3cfdd;line-height:1.2;font-weight:700;direction:rtl;text-align:center;padding:0 6px">${ghost}</div><div style="position:absolute;left:12px;right:12px;bottom:${Math.round(h*.3)}px;border-top:2px dashed #b9c8d6"></div><canvas id="rdc" width="340" height="${h}" style="position:absolute;inset:0;width:100%;height:100%;touch-action:none"></canvas></div>
 <div class="row"><button class="btn alt" style="margin:0" onclick="rdClear()">امسح</button><button class="btn alt" style="margin:0" onclick="say(${JSON.stringify(spk).replace(/"/g,"'")})">🔊 اسمع</button></div>
 <button class="btn" onclick="rdCDone()">انتهيت</button>`);
 const cv=$('#rdc'),g=cv.getContext('2d');g.lineWidth=11;g.lineCap='round';g.lineJoin='round';g.strokeStyle='#2563eb';let d=false,ink=0;
 const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*340/r.width,(e.clientY-r.top)*h/r.height]};
 cv.onpointerdown=e=>{d=true;const[p,q]=pt(e);g.beginPath();g.moveTo(p,q);g.lineTo(p+.1,q+.1);g.stroke();cv.setPointerCapture(e.pointerId)};
 cv.onpointermove=e=>{if(!d)return;const[p,q]=pt(e);g.lineTo(p,q);g.stroke();ink++;window._rdink=ink};
 cv.onpointerup=cv.onpointercancel=()=>{d=false};
 window._rdink=0;window.rdClear=()=>{g.clearRect(0,0,340,h);window._rdink=0;ink=0};
 window._rdnext=after.fn;setTimeout(()=>say(spk),250)}
window.rdCDone=function(){if((window._rdink||0)<8){say('اكتب أولًا');return}good();window._rdnext()};
window.rdWr=function(n){const s=ST[n-1];const items=s.letters.split(' ').map(c=>({g:c,sz:150,h:230,p:'اكتب الحرف <b>'+c+'</b>',sp:['اكتب الحرف',byC[c]?byC[c].name:c]})).concat(sh(s.words).slice(0,2).map(w=>({g:w[0],sz:84,h:190,p:'انسخ الكلمة',sp:['انسخ الكلمة',w[0]]})));
 let i=0;const go=()=>{if(i>=items.length)return rdFin(n,'write',100,'rdWr('+n+')','rdStage('+n+')');const t=items[i];rdCan(t.g,t.sz,t.h,{pct:i/items.length*100,fn:()=>{i++;go()}},t.p,t.sp,'rdStage('+n+')')};go()};
window.rdDict=function(n){const s=ST[n-1];window._rs={w:sh(s.words),i:0,sc:0,n:n,key:'dict'};rdSPQ()};
window.rdCopyS=function(){const l=sh(SENT).slice(0,2);let i=0;const go=()=>{if(i>=l.length)return rdFin(5,'copy',100,'rdCopyS()','rdStage5()');rdCan(l[i][0],54,200,{pct:i/l.length*100,fn:()=>{i++;go()}},'انسخ الجملة',['انسخ الجملة',l[i][0]],'rdStage5()')};go()};
window.rdDSent=function(){window._rd={w:sh(SENT),i:0,sc:0};rdDSQ()};
function rdDSQ(){const z=window._rd;if(!z)return rdHome();
 if(z.i>=z.w.length)return rdFin(5,'dsent',Math.round(z.sc/z.w.length*100),'rdDSent()','rdStage5()');
 const w=z.w[z.i],ws=w[0].replace('.','').split(' '),all=ws.concat(['.']);let nx=0,errs=0;
 show(`<div class="top"><button class="sp" onclick="rdStage5()">›</button><div class="bar"><i style="width:${z.i/z.w.length*100}%"></i></div></div><p class="say">اسمع ورتّب الكلمات</p><div style="text-align:center"><button class="btn alt" style="width:auto;padding:10px 22px" onclick="say('${w[0]}')">🔊 اسمع الجملة</button></div>
 <div dir="rtl" style="text-align:center;min-height:84px;margin-top:10px">${all.map(()=>'<span class="rd-slot" style="min-width:64px;font-size:30px"></span>').join('')}</div><p class="small" style="text-align:center">لا ننسى النقطة (.) في آخر الجملة.</p><div class="spacer"></div>
 <div dir="rtl" style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center">${sh(all.map((p,k)=>[p,k])).map(([p,k])=>`<button class="ch rd-tile" data-k="${k}" style="font-size:34px;padding:8px 14px;min-width:64px">${p}</button>`).join('')}</div><p id="rdf" class="sub" style="min-height:36px"></p>`);
 document.querySelectorAll('.rd-tile').forEach(b=>b.onclick=()=>{if(b.disabled)return;
  if(+b.dataset.k===nx||(all[+b.dataset.k]===all[nx]&&b.dataset.k!=='x')){const sl=document.querySelectorAll('.rd-slot')[nx];sl.textContent=all[nx];sl.classList.add('f');b.disabled=true;b.style.opacity=.3;nx++;
   if(nx===all.length){good();if(!errs)z.sc++;$('#rdf').textContent='أحسنت!';setTimeout(()=>say(['أحسنت!',w[0]]),400);setTimeout(()=>{z.i++;rdDSQ()},2600)}}
  else{errs++;b.classList.add('no');bad();setTimeout(()=>b.classList.remove('no'),500);$('#rdf').textContent='حاول مرة ثانية';say('حاول مرة ثانية')}});
 setTimeout(()=>say(['اسمع ورتّب الكلمات',w[0]]),200);
}
const BTN='<button class="btn" style="background:linear-gradient(135deg,#f59e0b,#ea580c);box-shadow:0 5px 0 #c2410c" onclick="rdHome()">📖 نقرأ: القراءة للصف الأول</button>';
const _w=window.welcome;window.welcome=function(){_w.apply(this,arguments);const b=[...document.querySelectorAll('#app button,button')].find(x=>(x.getAttribute('onclick')||'')==='basics()');if(b)b.insertAdjacentHTML('beforebegin',BTN)};
const _h=window.home;window.home=function(){_h.apply(this,arguments);const b=[...document.querySelectorAll('button')].find(x=>(x.getAttribute('onclick')||'')==='lab()');if(b)b.insertAdjacentHTML('beforebegin',BTN)};
})();

/* ===== رمز التقدّم: يحفظ التقدّم في رمز قصير بدون خادم وبدون أسماء ===== */
(function(){
const AL='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const RS=[['syl','build','read'],['syl','build','read'],['syl','build','read'],['syl','build','read'],['write','spell','sent']];
const q4=v=>v>=100?3:v>=60?2:v>0?1:0,d4=[0,30,60,100];
const rj=(k,d)=>{try{const j=JSON.parse(localStorage.getItem(k)||'null');return j&&typeof j==='object'?j:d}catch(e){return d}};
function layout(){return [28,2,10,6,2,3].concat(Array(15).fill(2),Array(10).fill(2))}
function collect1(){
 const f=[];const S0=rj('huroofi_v1',{kids:[]});const k=(S0.kids||[]).find(x=>x.id===S0.cur)||(S0.kids||[])[0]||null;
 let m=0;if(k&&Array.isArray(k.done))L.forEach((x,i)=>{if(k.done.includes(x.c))m+=Math.pow(2,i)});
 f.push(m,k?Math.min(3,k.hr||0):0,k?Math.min(1023,k.stars||0):0,k?Math.min(63,k.sessions||0):0);
 const N=rj('huroofi_num_v1',{max:5});f.push(Math.max(0,Math.min(3,Math.round((N.max||5)/5)-1)));
 const P=rj('huroofi_read_v1',{open:1,p:{}});f.push(Math.max(0,Math.min(5,(P.open||1)-1)));
 RS.forEach((ks,i)=>ks.forEach(a=>f.push(q4((((P.p||{})[i+1])||{})[a]||0))));
 const H=rj('huroofi_he_v1',{known:{},lv:{},stk:[]});
 (window.HEB_WORLDS||[]).slice(0,10).forEach(w=>f.push((H.stk||[]).includes(w.id)?2:((H.lv||{})[w.id]||1)>=2?1:0));
 while(f.length<layout().length)f.push(0);
 return f}
function pack1(f){const bl=layout();let big=0n;bl.forEach((b,i)=>{big=(big<<BigInt(b))|BigInt(f[i]||0)});
 const tb=bl.reduce((a,b)=>a+b,0),n=Math.ceil(tb/5);big=big<<BigInt(n*5-tb);let ch=[];for(let i=0;i<n;i++){ch.unshift(Number(big&31n));big>>=5n}
 let c=0;ch.forEach((v,i)=>{c=(c*7+v+i)%32});ch.push(c);return ch.map(v=>AL[v]).join('').match(/.{1,4}/g).join('-')}
function unpack1(t){const s=String(t||'').toUpperCase().replace(/[^A-Z2-9]/g,'');const bl=layout(),tb=bl.reduce((a,b)=>a+b,0),n=Math.ceil(tb/5);
 if(s.length!==n+1)return null;const v=[...s].map(c=>AL.indexOf(c));if(v.includes(-1))return null;
 let c=0;for(let i=0;i<n;i++)c=(c*7+v[i]+i)%32;if(c!==v[n])return null;
 let big=0n;for(let i=0;i<n;i++)big=(big<<5n)|BigInt(v[i]);big>>=BigInt(n*5-tb);
 const f=[];for(let i=bl.length-1;i>=0;i--){const b=BigInt(bl[i]);f[i]=Number(big&((1n<<b)-1n));big>>=b}return f}
function describe1(f){const dn=[...Array(28).keys()].filter(i=>(f[0]>>>0&Math.pow(2,i))&&(Math.floor(f[0]/Math.pow(2,i))%2)).length;
 const h=f.slice(21).filter(x=>x>=1).length;
 return `الأحرف: ${dn} من 28 · النجوم: ${f[2]} · مرحلة القراءة المفتوحة: ${f[5]+1} · الأعداد حتى ${(f[4]+1)*5}`+(h?` · عالم عبري: ${h}`:'')}
function apply1(f){
 const S0=rj('huroofi_v1',{kids:[],cur:null});S0.kids=S0.kids||[];
 const done=L.filter((x,i)=>Math.floor(f[0]/Math.pow(2,i))%2).map(x=>x.c);
 let k=S0.kids.find(x=>x.id===S0.cur)||S0.kids[0];
 if(done.length||f[2]){
  if(!k){const d={minutes:10,age:6,known:'',obstacle:'',feel:''};k={id:'k'+Date.now(),name:'طفلي',age:6,who:'',known:'',obstacle:'',reads:'',feel:'',minutes:10,say:'',know:[...done],weak:[],done:[],nums:[],stars:0,miss:{},sessions:0,seen:[]};S0.kids.push(k);S0.cur=k.id}
  k.done=done;k.know=[...done];k.stars=f[2];k.sessions=f[3];k.sr={};
  if(f[1]){k.hr=f[1];k.hs=f[1]+1;k.hd=[[],[],[]]}else{delete k.hr;delete k.hs;delete k.hd}
  try{k.plan=buildPlan(k,done)}catch(e){}
  localStorage.setItem('huroofi_v1',JSON.stringify(S0))}
 if(k)claim(k.id,S0);const N=rj('huroofi_num_v1',{});N.max=(f[4]+1)*5;localStorage.setItem('huroofi_num_v1',JSON.stringify(N));
 const P={open:f[5]+1,p:{}};let j=6;RS.forEach((ks,i)=>{ks.forEach(a=>{const v=d4[f[j++]];if(v){P.p[i+1]=P.p[i+1]||{};P.p[i+1][a]=v}})});
 localStorage.setItem('huroofi_read_v1',JSON.stringify(P));
 const H={known:{},lv:{},stk:[]};(window.HEB_WORLDS||[]).slice(0,10).forEach((w,i)=>{const q=f[21+i]||0;if(q>=1)H.lv[w.id]=2;if(q>=2){H.stk.push(w.id);w.words.forEach(t=>H.known[t[0]]=2)}});
 if(f.slice(21).some(x=>x))localStorage.setItem('huroofi_he_v1',JSON.stringify(H));else localStorage.removeItem('huroofi_he_v1')}

/* ===== النسخة 2: الرمز يحمل الاسم وبيانات الطفل كاملة ===== */
const TE=new TextEncoder(),TD=new TextDecoder();
const W=()=>{const b=[];return{b,u8:n=>b.push(Math.max(0,Math.min(255,n|0))),u16:n=>{n=Math.max(0,Math.min(65535,n|0));b.push(n>>8,n&255)},
 str:s=>{let e=Array.from(TE.encode(String(s||'')));if(e.length>60)e=e.slice(0,60);b.push(e.length,...e)},
 mask:l=>{let m=0;(l||[]).forEach(c=>{const i=L.findIndex(x=>x.c===c);if(i>=0)m+=Math.pow(2,i)});b.push(Math.floor(m/16777216)&255,(m>>>16)&255,(m>>>8)&255,m&255)}}};
const R=a=>{let i=0;return{u8:()=>a[i++]||0,u16:()=>((a[i++]||0)<<8)|(a[i++]||0),str:()=>{const n=a[i++]||0;const s=TD.decode(new Uint8Array(a.slice(i,i+n)));i+=n;return s},
 mask:()=>{const m=((a[i]||0)*16777216)+((a[i+1]||0)<<16)+((a[i+2]||0)<<8)+(a[i+3]||0);i+=4;return L.filter((x,j)=>Math.floor(m/Math.pow(2,j))%2).map(x=>x.c)}}};
const RX=[[1,'write'],[1,'dict'],[2,'write'],[2,'dict'],[3,'write'],[3,'dict'],[4,'write'],[4,'dict'],[5,'dsent'],[5,'copy']];
const CH=['🧸','🚗','🪁','🎠','🦄','⚽','🎨','🪀','🎸','🚂','🪅','🎪'];
const li=c=>L.findIndex(x=>x.c===c);
const GK=['huroofi_num_v1','huroofi_read_v1','huroofi_he_v1'],SK=['num','read','he'];
const rawG=()=>{const o={};GK.forEach((k,i)=>{const v=localStorage.getItem(k);if(v!=null)o[SK[i]]=v});return o};
const putG=o=>{GK.forEach((k,i)=>{const v=o&&o[SK[i]];if(v!=null)localStorage.setItem(k,v);else localStorage.removeItem(k)})};
function claim(id,S0){const own=localStorage.getItem('huroofi_owner');if(own&&own!==id&&(S0.kids||[]).some(x=>x.id===own)){const sn=rj('huroofi_snaps',{});sn[own]=rawG();localStorage.setItem('huroofi_snaps',JSON.stringify(sn))}localStorage.setItem('huroofi_owner',id)}
function swapCheck(){try{const S0=rj('huroofi_v1',{kids:[]});const kids=S0.kids||[];const cur=(kids.find(x=>x.id===S0.cur)||kids[0]||{}).id;if(!cur)return false;
 const own=localStorage.getItem('huroofi_owner');if(!own){localStorage.setItem('huroofi_owner',cur);return false}if(own===cur)return false;
 const sn=rj('huroofi_snaps',{});if(kids.some(x=>x.id===own))sn[own]=rawG();putG(sn[cur]);localStorage.setItem('huroofi_snaps',JSON.stringify(sn));localStorage.setItem('huroofi_owner',cur);return true}catch(e){return false}}

function collect(kidId){
 const S0=rj('huroofi_v1',{kids:[]});const k=(S0.kids||[]).find(x=>x.id===(kidId||S0.cur))||(kidId?null:(S0.kids||[])[0])||null;const w=W();w.u8(3);
 const own=localStorage.getItem('huroofi_owner');const sn=(k&&own&&k.id!==own)?((rj('huroofi_snaps',{})[k.id])||{}):null;
 const g=(key,d)=>{if(!sn)return rj(key,d);try{const j=JSON.parse(sn[SK[GK.indexOf(key)]]||'null');return j&&typeof j==='object'?j:d}catch(e){return d}};
 if(!k)w.u8(0);else{w.u8(1);
  if(/^k\d{1,15}$/.test(k.id)){const n=+k.id.slice(1);const hi=Math.floor(n/4294967296),lo=n%4294967296;w.u8(1);w.u16(hi);w.u16(lo>>>16);w.u16(lo&65535)}else{w.u8(0);w.str(k.id)}w.str(k.name);w.str(k.say);w.u8(+k.age||6);w.u8(+k.minutes||10);w.str(k.who);w.str(k.known);w.str(k.obstacle);w.str(k.reads);w.str(k.feel);
  w.mask(k.done);w.mask(k.know);w.mask(k.weak);w.mask((k.nums||[]).map(()=>null));
  const nm=(k.nums||[]).map(Number);let nb=0;nm.forEach(d=>{if(d>=0&&d<10)nb|=1<<d});w.u16(nb);
  w.u16(k.stars||0);w.u16(k.sessions||0);w.u8(k.hr||0);w.u16(k.sent||0);
  [0,1,2].forEach(i=>w.mask(((k.hd||[])[i])||[]));
  const sn=(k.seen||[]);w.u8(sn.length);sn.forEach(x=>w.str(x));
  const ch=(k.chests||[]);w.u8(ch.length);ch.forEach(x=>{const i=CH.indexOf(x);if(i>=0)w.u8(i);else{w.u8(255);w.str(x)}});
  const ms=Object.entries(k.miss||{}).filter(e=>li(e[0])>=0&&e[1]>0);w.u8(ms.length);ms.forEach(e=>{w.u8(li(e[0]));w.u8(e[1])});
  const sr=Object.entries(k.sr||{}).filter(e=>li(e[0])>=0);w.u8(sr.length);sr.forEach(e=>{w.u8(li(e[0]));w.u8(e[1].iv||1);w.u16(e[1].due||0)})}
 const N=g('huroofi_num_v1',{max:5});w.u8(N.max||5);
 const P=g('huroofi_read_v1',{open:1,p:{}});w.u8(P.open||1);RS.forEach((ks,i)=>ks.forEach(a=>w.u8((((P.p||{})[i+1])||{})[a]||0)));
 const H=g('huroofi_he_v1',{known:{},lv:{},stk:[]});const hv=(window.HEB_WORLDS||[]).slice(0,10).map(x=>(H.stk||[]).includes(x.id)?2:((H.lv||{})[x.id]||1)>=2?1:0);while(hv.length<10)hv.push(0);
 for(let i=0;i<10;i+=4)w.u8((hv[i]||0)|((hv[i+1]||0)<<2)|((hv[i+2]||0)<<4)|((hv[i+3]||0)<<6));
 RX.forEach(e=>w.u8((((P.p||{})[e[0]])||{})[e[1]]||0));
 while(w.b.length<30)w.b.push(0);return w.b}
function pack(b){const ch=[];let acc=0,bits=0;b.forEach(x=>{acc=(acc<<8)|x;bits+=8;while(bits>=5){ch.push((acc>>(bits-5))&31);bits-=5;acc&=(1<<bits)-1}});if(bits)ch.push((acc<<(5-bits))&31);
 let c=0;ch.forEach((v,i)=>{c=(c*7+v+i)%1024});ch.push(c>>5,c&31);return ch.map(v=>AL[v]).join('').match(/.{1,4}/g).join('-')}
function unpack(t){const s=String(t||'').toUpperCase().replace(/[^A-Z2-9]/g,'');if(s.length===22)return unpack1(t);
 if(s.length<40)return null;const v=[...s].map(c=>AL.indexOf(c));if(v.includes(-1))return null;const d=v.slice(0,-2);let c=0;d.forEach((x,i)=>{c=(c*7+x+i)%1024});if(((v[v.length-2]<<5)|v[v.length-1])!==c)return null;
 const b=[];let acc=0,bits=0;d.forEach(x=>{acc=(acc<<5)|x;bits+=5;if(bits>=8){b.push((acc>>(bits-8))&255);bits-=8;acc&=(1<<bits)-1}});
 if(b[0]!==2&&b[0]!==3)return null;const ver=b[0];const r=R(b);r.u8();const o={v2:1};
 try{if(r.u8()){const k={};if(ver===3){if(r.u8()===1){const hi=r.u16(),a=r.u16(),c2=r.u16();k.id='k'+(hi*4294967296+a*65536+c2)}else k.id=r.str()}k.name=r.str();k.say=r.str();k.age=r.u8();k.minutes=r.u8();k.who=r.str();k.known=r.str();k.obstacle=r.str();k.reads=r.str();k.feel=r.str();
  k.done=r.mask();k.know=r.mask();k.weak=r.mask();r.mask();const nb=r.u16();k.nums=[...Array(10).keys()].filter(d=>nb&(1<<d)).map(String);
  k.stars=r.u16();k.sessions=r.u16();k.hr=r.u8();k.sent=r.u16();k.hd=[r.mask(),r.mask(),r.mask()];
  k.seen=[];for(let n=r.u8();n>0;n--)k.seen.push(r.str());
  k.chests=[];for(let n=r.u8();n>0;n--){const i=r.u8();k.chests.push(i===255?r.str():CH[i]||'🎁')}
  k.miss={};for(let n=r.u8();n>0;n--){const i=r.u8(),v=r.u8();if(L[i])k.miss[L[i].c]=v}
  k.sr={};for(let n=r.u8();n>0;n--){const i=r.u8(),iv=r.u8(),du=r.u16();if(L[i])k.sr[L[i].c]={iv,due:du}}
  o.k=k}
  o.num=r.u8();o.open=r.u8();o.rd=[];for(let i=0;i<15;i++)o.rd.push(r.u8());o.he=[];for(let i=0;i<3;i++){const x=r.u8();for(let j=0;j<4;j++)o.he.push((x>>(2*j))&3)}o.rx=RX.map(()=>r.u8())}catch(e){return null}
 return o}
function describe(f){if(!f.v2)return describe1(f);const k=f.k;return (k?`الاسم: <b>${String(k.name).replace(/[<>&]/g,'')}</b> · الأحرف: ${k.done.length} من 28 · النجوم: ${k.stars} · الجوائز: ${(k.chests||[]).length}`:'بدون طفل')+` · مرحلة القراءة المفتوحة: ${f.open}`}
function apply(f){if(!f.v2)return apply1(f);
 const S0=rj('huroofi_v1',{kids:[],cur:null});S0.kids=S0.kids||[];
 if(f.k){const k=f.k;const ex=k.id?S0.kids.findIndex(x=>x.id===k.id):S0.kids.findIndex(x=>x.name===k.name);if(!k.id)k.id='k'+Date.now();
  try{k.plan=buildPlan(k,k.done)}catch(e){}
  if(k.hr)k.hs=k.hr+1;else{delete k.hr;delete k.hs;if(!k.hd.some(a=>a.length))delete k.hd}
  if(ex>=0){k.id=S0.kids[ex].id;S0.kids[ex]=k}else S0.kids.push(k);S0.cur=k.id;
  localStorage.setItem('huroofi_v1',JSON.stringify(S0));claim(k.id,S0)}
 const N=rj('huroofi_num_v1',{});N.max=f.num||5;localStorage.setItem('huroofi_num_v1',JSON.stringify(N));
 const P={open:f.open||1,p:{}};let j=0;RS.forEach((ks,i)=>ks.forEach(a=>{const v=f.rd[j++];if(v){P.p[i+1]=P.p[i+1]||{};P.p[i+1][a]=v}}));(f.rx||[]).forEach((v,i)=>{if(v){const e=RX[i];P.p[e[0]]=P.p[e[0]]||{};P.p[e[0]][e[1]]=v}});localStorage.setItem('huroofi_read_v1',JSON.stringify(P));
 const H={known:{},lv:{},stk:[]};(window.HEB_WORLDS||[]).slice(0,10).forEach((w,i)=>{const q=f.he[i]||0;if(q>=1)H.lv[w.id]=2;if(q>=2){H.stk.push(w.id);w.words.forEach(t=>H.known[t[0]]=2)}});
 if(f.he.some(x=>x))localStorage.setItem('huroofi_he_v1',JSON.stringify(H));else localStorage.removeItem('huroofi_he_v1')}
window._pc={pack,unpack,collect};if(swapCheck())setTimeout(()=>location.reload(),0);
const CSS='.pc-code{direction:ltr;text-align:center;font:800 17px/1.5 ui-monospace,Menlo,Consolas,monospace;letter-spacing:2px;background:#fff;border:3px dashed #14b8a6;border-radius:18px;padding:16px 8px;margin:10px 0;word-break:break-all;user-select:all}.pc-in{direction:ltr;text-align:center;width:100%;box-sizing:border-box;font:700 18px ui-monospace,Menlo,Consolas,monospace;letter-spacing:2px;text-transform:uppercase;padding:14px;border:3px solid #cbd5e1;border-radius:16px;margin:8px 0}.pc-note{background:#fff8e1;border-radius:14px;padding:12px 14px;font-size:15px;line-height:1.7;margin:10px 0}';
const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
window.pcBack=function(){try{(typeof kid==='function'&&kid()?home:welcome)()}catch(e){welcome()}};
window.pcHome=function(){
 const code=pack(collect());
 show(`<div class="top"><button class="sp" onclick="pcBack()">›</button><h3>رمز التقدّم</h3><span></span></div>
 <p class="sub">هذا رمز تقدّمك. احفظه، ولو فتحتَ اللعبة على جهاز آخر اكتبه هناك فيعود تقدّمك.</p>
 <div class="pc-code" id="pccode">${code}</div>
 <button class="btn" onclick="pcCopy()">📋 نسخ الرمز</button>
 <div class="pc-note"><b>للأهل:</b> الرمز يحمل <b>اسم الطفل</b> وبيانات تعلّمه: الأحرف والنجوم والجوائز والصناديق وجدول المراجعة والأخطاء وإعدادات الخطة، ومراحل القراءة والأعداد وعوالم العبرية. لا يحتوي أي معلومات اتصال أو عنوان، ولا يُرسَل إلى أي مكان. الرمز طويل لأنه يحمل كل هذا، فانسخوه ولا تكتبوه باليد. من لديه الرمز يستطيع قراءة اسم الطفل وتقدّمه، فاحتفظوا به عندكم. تقدّم كل طفل محفوظ على حدة على هذا الجهاز. الرمز نسخة احتياطية: استعادة رمز قديم تُرجع الطفل إلى حاله وقتها، فاستخدموا أحدث رمز لكل طفل. هذا الرمز غير «رمز الدخول» الذي في المنشور.</div>
 <h3 style="margin-top:18px">لدي رمز</h3>
 <textarea class="pc-in" id="pcin" rows="3" placeholder="الصق الرمز هنا" autocomplete="off" autocapitalize="characters" spellcheck="false"></textarea>
 <button class="btn alt" onclick="pcCheck()">استعادة التقدّم</button><div id="pcmsg"></div>`);
 say('رمز التقدّم')};
window.pcCopy=function(i){const t=document.getElementById(i||'pccode').textContent;try{navigator.clipboard.writeText(t).then(()=>{pcMsg('نُسخ الرمز ✓')},()=>pcMsg('انسخه بيدك: اضغط على الرمز مطوّلًا'))}catch(e){pcMsg('انسخه بيدك: اضغط على الرمز مطوّلًا')}};
window.pcShare=function(){const t=document.getElementById('pccode').textContent;if(navigator.share){navigator.share({text:'رمز تقدّم حروفي: '+t}).catch(()=>{})}else pcCopy()};
function pcMsg(t){const m=document.getElementById('pcmsg');if(m)m.innerHTML=`<p class="sub" style="text-align:center">${t}</p>`}
window.pcCopy2=function(i){pcCopy(i)};
function targetOf(f){const S0=rj('huroofi_v1',{kids:[]});const ks=S0.kids||[];if(f.v2){if(!f.k)return null;return (f.k.id?ks.find(x=>x.id===f.k.id):ks.find(x=>x.name===f.k.name))||null}return ks.find(x=>x.id===S0.cur)||ks[0]||null}
window.pcCheck=function(){const f=unpack(document.getElementById('pcin').value);
 if(!f){pcMsg('هذا الرمز غير صحيح. تأكد من الحروف والأرقام وحاول مرة ثانية.');say('حاول مرة ثانية');return}
 window._pcf=f;const t=targetOf(f);const nw=f.v2?(f.k?f.k.stars:0):f[2];const nm=f.v2?(f.k?String(f.k.name).replace(/[<>&]/g,''):'-'):'الطفل الحالي';
 let h=`<div class="pc-note">وجدنا هذا التقدّم:<br>${describe(f)}</div>`;
 if(t){const old=pack(collect(t.id));h+=`<div class="pc-note" style="background:#fee2e2">⚠ سيُستبدل تقدّم «${String(t.name).replace(/[<>&]/g,'')}» الحالي (⭐ ${t.stars||0}) بتقدّم الرمز (⭐ ${nw}).${(t.stars||0)>nw?'<br><b>هذا الرمز أقدم من التقدّم الحالي!</b>':''}<br>رمز التقدّم الحالي، احفظه قبل الاستبدال (نسخ أو مشاركة):</div><div class="pc-code" id="pcold">${old}</div><button class="btn alt" onclick="pcCopy('pcold')">📋 نسخ الرمز الحالي</button><button class="btn" onclick="pcGo()">حفظتُ الرمز الحالي، استبدل</button>`}
 else h+=`<div class="pc-note">سيُضاف الطفل «${nm}» إلى هذا الجهاز. لن يتغيّر أي طفل آخر.</div><button class="btn" onclick="pcGo()">نعم، أضِف الطفل</button>`;
 document.getElementById('pcmsg').innerHTML=h};
window.pcGo=function(){try{apply(window._pcf)}catch(e){pcMsg('تعذّرت الاستعادة');return}
 show(`<div class="spacer"></div><h1 style="text-align:center">أحسنت!</h1><p class="sub" style="text-align:center">عاد التقدّم. نبدأ من جديد.</p>`);setTimeout(()=>location.reload(),900)};
window.pcOther=function(){const code=pack(collect());
 show(`<span class="pc-m" hidden></span><div class="top"><button class="sp" onclick="pcBack()">›</button><h3>طفل آخر</h3><span></span></div>
 <p class="sub">أولًا نحفظ رمز الطفل الحالي كنسخة احتياطية. لن يُحذف أحد.</p>
 <div class="pc-code" id="pccode">${code}</div>
 <button class="btn alt" onclick="pcCopy()">📋 نسخ الرمز</button><button class="btn alt" onclick="pcShare()">📤 مشاركة الرمز</button><div id="pcmsg"></div>
 <div class="pc-note"><b>للأهل:</b> كل طفل يحتفظ بتقدّمه الخاص على هذا الجهاز، والرمز نسخة احتياطية أو للانتقال إلى جهاز آخر. الرمز يحمل اسم الطفل، فلا تنشروه علنًا.</div>
 <button class="btn" onclick="pcOther2()">حفظتُ الرمز، تابع</button>`)};
window.pcOther2=function(){const ks=rj('huroofi_v1',{kids:[]}).kids||[];
 show(`<span class="pc-m" hidden></span><div class="top"><button class="sp" onclick="pcOther()">›</button><h3>من سيلعب الآن؟</h3><span></span></div>
 ${ks.map(k=>`<button class="opt" onclick="pcSwitch('${k.id}')"><span class="e">🧒</span>${String(k.name).replace(/[<>&]/g,'')} <small>⭐ ${k.stars||0}</small></button>`).join('')}
 <button class="btn" onclick="onb()">+ طفل جديد</button>
 <h3 style="margin-top:18px">لدي رمز</h3>
 <textarea class="pc-in" id="pcin" rows="3" placeholder="الصق الرمز هنا" autocomplete="off" autocapitalize="characters" spellcheck="false"></textarea>
 <button class="btn alt" onclick="pcCheck()">استعادة تقدّم طفل</button><div id="pcmsg"></div>`)};
window.pcSwitch=function(id){S.cur=id;save();home()};
window.pcExit=function(){const code=pack(collect());
 show(`<span class="pc-m" hidden></span><div class="spacer"></div><h2 style="text-align:center">إلى اللقاء! 👋</h2>
 <p class="sub" style="text-align:center">هذا رمز تقدّمك. احتفظ به لتكمل لاحقًا.</p>
 <div class="pc-code" id="pccode">${code}</div>
 <button class="btn alt" onclick="pcCopy()">📋 نسخ الرمز</button><button class="btn alt" onclick="pcShare()">📤 مشاركة الرمز</button><div id="pcmsg"></div>
 <div class="pc-note"><b>للأهل:</b> الرمز يحمل اسم الطفل وتقدّمه، ولا يُرسَل إلى أي مكان. انسخوه واحتفظوا به عندكم، ويمكن استعادته من زر «لدي رمز».</div>
 <button class="btn" onclick="pcBack()">🏠 إلى الصفحة الرئيسية</button>`);say('إلى اللقاء')};
const xb=document.createElement('button');xb.id='pcexit';xb.textContent='🚪 خروج';xb.setAttribute('aria-label','خروج');
xb.style.cssText='position:fixed;bottom:14px;right:14px;z-index:50;display:none;font:800 18px inherit;font-family:inherit;padding:12px 18px;border-radius:999px;border:3px solid #fff;background:#ef4444;color:#fff;box-shadow:0 4px 0 #b91c1c;cursor:pointer';
xb.onclick=()=>pcExit();document.body.appendChild(xb);
const upd=()=>{const a=document.getElementById('app');let has=false;try{has=(rj('huroofi_v1',{kids:[]}).kids||[]).length>0||!!localStorage.getItem('huroofi_read_v1')}catch(e){}
 xb.style.display=(a&&has&&a.innerHTML.trim()&&!a.querySelector('#pcbtn,.pc-m,.pc-code,.pc-in'))?'block':'none'};
const ap=document.getElementById('app');if(ap)new MutationObserver(upd).observe(ap,{childList:true,subtree:true});upd();
const PB='<div id="pcbtn"><button class="btn alt" onclick="pcHome()">🔑 رمز التقدّم / لدي رمز</button><button class="btn alt" onclick="pcOther()">👥 طفل آخر</button></div>';
const add=()=>{if(document.getElementById('pcbtn'))return;const b=[...document.querySelectorAll('button')].find(x=>(x.getAttribute('onclick')||'')==='rdHome()');if(b)b.insertAdjacentHTML('afterend',PB)};
const by=()=>{const a=document.getElementById('app');if(a&&!document.getElementById('pcby'))a.insertAdjacentHTML('beforeend','<p id="pcby" style="text-align:center;font-size:14px;color:#64748b;margin:14px 0 54px">بإدارة محمد عيساوي</p>')};
const _w=window.welcome;window.welcome=function(){_w.apply(this,arguments);add();by()};
const _h=window.home;window.home=function(){if(swapCheck()){location.reload();return}_h.apply(this,arguments);add();by()};

})();
