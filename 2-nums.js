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
