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
const ST=[
{n:1,letters:'د ر س م ح',mark:'الفتحة',syl:['دَ','رَ','سَ','مَ','حَ'],
 words:[['دَرَسَ',['دَ','رَ','سَ'],'📖'],['مَدَحَ',['مَ','دَ','حَ'],'👏'],['سَرَدَ',['سَ','رَ','دَ'],'🗣️'],['رَسَمَ',['رَ','سَ','مَ'],'✏️']],
 goal:'يعرف الأحرف د ر س م ح بشكلها وصوتها، ويقرأ المقاطع مع الفتحة، ويركّب منها كلمات من ثلاثة مقاطع.'},
{n:2,letters:'ب ج ك ت ف',mark:'ألف المد',syl:['بَا','جَا','كَا','تَا','فَا'],
 words:[['بَابَا',['بَا','بَا'],'👨'],['مَامَا',['مَا','مَا'],'👩'],['كَتَبَ',['كَ','تَ','بَ'],'✍️'],['فَتَحَ',['فَ','تَ','حَ'],'🚪']],
 goal:'يقرأ المقطع الذي فيه ألف المد (صوت طويل) مثل بَا جَا كَا تَا فَا، ويقرأ كلمات من مقطعين وثلاثة.'},
{n:3,letters:'ن ع ز ش و',mark:'الضمة',syl:['نُ','عُ','زُ','شُ','وُ'],
 words:[['شَرَحَ',['شَ','رَ','حَ'],'📝'],['زَرَعَ',['زَ','رَ','عَ'],'🌱'],['وَزَنَ',['وَ','زَ','نَ'],'⚖️']],
 goal:'يعرف الضمة ويفرّق بينها وبين الفتحة، ويقرأ المقاطع نُ عُ زُ شُ وُ، ويقرأ كلمات جديدة.'},
{n:4,letters:'ل ق خ ص ط',mark:'واو المد',syl:['لُو','قُو','خُو','صُو','طُو'],
 words:[['خَرَجَ',['خَ','رَ','جَ'],'🚶'],['طَلَبَ',['طَ','لَ','بَ'],'🙋'],['صَرَخَ',['صَ','رَ','خَ'],'📢']],
 goal:'يقرأ المقطع الذي فيه واو المد (صوت طويل) مثل لُو قُو خُو صُو طُو، ويقرأ كلمات من ثلاثة مقاطع.'},
{n:5,adv:1,letters:'كل الأحرف السابقة',mark:'قراءة وكتابة',syl:['✍️'],
 goal:'مرحلة متقدمة: يكتب الأحرف التي تعلّمها من الأعلى إلى الأسفل، ويكتب كلمات كما تُلفظ بترتيب حروفها، ويقرأ جملة قصيرة مشكولة وينتبه إلى النقطة في آخرها.'}];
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
const bar=(s)=>'⭐'.repeat((s==5?[pr(5,'write')>=60,pr(5,'spell')>=60,pr(5,'sent')>=60]:[pr(s,'syl')>=60,pr(s,'build')>=60,pr(s,'read')>=60]).filter(Boolean).length)||'☆';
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
 <button class="btn alt" onclick="rdRead(${n})">4. نقرأ الكلمة ونختار الصورة ${pr(n,'read')>=60?'✓':''}</button>`);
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
 <p class="sub">الطريقة المتبعة في كتب الصف الأول: الطريقة الصوتية التركيبية. في كل مرحلة أربعة أو خمسة أحرف وحركة واحدة، ثم مقاطع، ثم كلمات.</p>
 ${ST.map(s=>`<div class="rd-g"><b>المرحلة ${s.n}: ${s.adv?'متقدمة':s.letters} · ${s.mark}</b><small>${s.goal}</small><small>${s.adv?`${pr(5,'write')>=60?'✅':'⬜'} يكتب الأحرف &nbsp; ${pr(5,'spell')>=60?'✅':'⬜'} يكتب الكلمة بالحروف &nbsp; ${pr(5,'sent')>=60?'✅':'⬜'} يقرأ الجملة`:`${pr(s.n,'syl')>=60?'✅':'⬜'} يقرأ المقاطع &nbsp; ${pr(s.n,'build')>=60?'✅':'⬜'} يركّب الكلمة &nbsp; ${pr(s.n,'read')>=60?'✅':'⬜'} يقرأ الكلمة ويختار صورتها`}</small>${s.n>P.open?`<button class="btn alt" style="margin-top:8px" onclick="P_open(${s.n})">فتح هذه المرحلة</button>`:''}</div>`).join('')}
 <p class="small">كل مرحلة تُفتح بعد أن ينهي الطفل المقاطع والتركيب بنجاح، وللأهل أن يفتحوها مبكرًا.</p>`);
};
window.P_open=function(n){P.open=Math.max(P.open,n);sv();rdParent()};

window.rdStage5=function(){
 show(`<div class="top"><button class="sp" onclick="rdHome()">›</button><h3>المرحلة 5: متقدمة</h3><span></span></div>
 <div class="rd-g"><b>هدف المرحلة</b><small>${ST[4].goal}</small></div>
 <button class="btn" onclick="rdWrite()">1. نكتب الحرف ${pr(5,'write')>=60?'✓':''}</button>
 <button class="btn alt" onclick="rdSpell()">2. نسمع ونرتّب الحروف ${pr(5,'spell')>=60?'✓':''}</button>
 <button class="btn alt" onclick="rdSent()">3. نقرأ الجملة ${pr(5,'sent')>=60?'✓':''}</button>`)};
window.rdWrite=function(){window._rw={l:sh(LET5).slice(0,5),i:0};rdWQ()};
function rdWQ(){const z=window._rw;if(!z)return rdHome();
 if(z.i>=z.l.length){setp(5,'write',100);try{fanfare();confetti()}catch(e){}
  show(`<div class="spacer"></div><h1 style="text-align:center">أحسنت!</h1><p class="say">كتبنا ${z.l.length} أحرف</p><div class="spacer"></div><button class="btn" onclick="rdWrite()">نكتب أحرفًا أخرى</button><button class="btn alt" onclick="rdStage5()">المرحلة 5</button>`);say('أحسنت!');return}
 const c=z.l[z.i],x=byC[c];
 show(`<div class="top"><button class="sp" onclick="rdStage5()">›</button><div class="bar"><i style="width:${z.i/z.l.length*100}%"></i></div></div><p class="say">اكتب الحرف <b>${c}</b></p><p class="sub">نبدأ من الأعلى ونكتب بين السطرين.</p>
 <div style="position:relative;flex:none;margin:8px auto;width:300px;height:250px;background:#fff;border:3px solid var(--line);border-radius:20px;touch-action:none"><div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:170px;color:#dfe7ef;line-height:1;font-weight:700">${c}</div><div style="position:absolute;left:12px;right:12px;top:62px;border-top:2px dashed #b9c8d6"></div><div style="position:absolute;left:12px;right:12px;bottom:62px;border-top:2px dashed #b9c8d6"></div><canvas id="rdc" width="300" height="250" style="position:absolute;inset:0;touch-action:none"></canvas></div>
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
 if(z.i>=z.w.length){setp(5,'spell',Math.round(z.sc/z.w.length*100));try{fanfare();confetti()}catch(e){}
  show(`<div class="spacer"></div><h1 style="text-align:center">أحسنت!</h1><p class="sub num">${z.sc} / ${z.w.length}</p><div class="spacer"></div><button class="btn" onclick="rdSpell()">نلعب مرة ثانية</button><button class="btn alt" onclick="rdStage5()">المرحلة 5</button>`);say('أحسنت!');return}
 const w=z.w[z.i],ls=[...strip(w[0])];let nx=0,errs=0;
 show(`<div class="top"><button class="sp" onclick="rdStage5()">›</button><div class="bar"><i style="width:${z.i/z.w.length*100}%"></i></div></div><p class="say">اسمع واكتب الكلمة بالحروف</p><div class="rd-pic">${w[2]}</div><div style="text-align:center"><button class="btn alt" style="width:auto;padding:10px 22px" onclick="say('${w[0]}')">🔊 اسمع الكلمة</button></div>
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
const BTN='<button class="btn" style="background:linear-gradient(135deg,#f59e0b,#ea580c);box-shadow:0 5px 0 #c2410c" onclick="rdHome()">📖 نقرأ: القراءة للصف الأول</button>';
const _w=window.welcome;window.welcome=function(){_w.apply(this,arguments);const b=[...document.querySelectorAll('#app button,button')].find(x=>(x.getAttribute('onclick')||'')==='basics()');if(b)b.insertAdjacentHTML('beforebegin',BTN)};
const _h=window.home;window.home=function(){_h.apply(this,arguments);const b=[...document.querySelectorAll('button')].find(x=>(x.getAttribute('onclick')||'')==='lab()');if(b)b.insertAdjacentHTML('beforebegin',BTN)};
})();
