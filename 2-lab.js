/* ===== ورشة الأحرف: تمييز بصري وسمعي وتصنيف (تتكيّف مع مستوى الطفل على هذا الجهاز فقط) ===== */
(function(){const st=document.createElement('style');st.textContent=`
.lab-hero{display:flex;align-items:center;gap:10px;margin:4px 0 6px}
.lab-hero .bub,.lab-char .bub{flex:1;background:#fff;border:2px solid var(--line);border-radius:22px;padding:10px 14px;font-weight:700;font-size:18px;box-shadow:0 5px 14px rgba(43,58,85,.08);position:relative}
.lab-av{font-size:62px;line-height:1;animation:bob 2.4s ease-in-out infinite;filter:drop-shadow(0 4px 6px rgba(0,0,0,.15))}
.lab-sec{border-radius:28px;padding:14px 14px 16px;margin:14px 0;color:#fff;box-shadow:0 8px 20px rgba(43,58,85,.15);position:relative;overflow:hidden}
.lab-sec h3{margin:0 0 2px;font-size:22px;display:flex;align-items:center;gap:8px}
.lab-sec .d{font-size:14px;opacity:.95;margin:0 0 4px}
.lab-sec.v{background:linear-gradient(135deg,#38bdf8,#6366f1)}
.lab-sec.a{background:linear-gradient(135deg,#f472b6,#fb923c)}
.lab-sec.c{background:linear-gradient(135deg,#14b8a6,#84cc16)}
.lab-btn{display:flex;align-items:center;gap:10px;width:100%;background:rgba(255,255,255,.96);border:0;border-radius:20px;padding:11px 14px;margin-top:10px;font:inherit;font-size:18px;font-weight:700;color:var(--ink);box-shadow:0 5px 0 rgba(0,0,0,.14);text-align:right;cursor:pointer}
.lab-btn:active{transform:translateY(3px);box-shadow:0 2px 0 rgba(0,0,0,.14)}
.lab-btn .e{font-size:32px}
.lab-btn small{display:block;font-weight:400;font-size:12.5px;color:#6b7c8c}
.lab-btn .lv{margin-inline-start:auto;font-size:15px;letter-spacing:1px;white-space:nowrap}
.lab-stk{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;font-size:30px;min-height:40px}
.lab-prog{display:flex;gap:4px;flex:1;justify-content:center;font-size:20px;flex-wrap:wrap}
.lab-prog i{font-style:normal;opacity:.35;filter:grayscale(1);transition:.3s}.lab-prog i.on{opacity:1;filter:none;transform:scale(1.2)}
.lab-char{display:flex;align-items:center;gap:8px;margin:8px 0 12px}
.lab-char .lab-av{font-size:54px}
.lt-grid{display:grid;gap:12px;margin:10px 0}
.lt{border:4px solid #fff;border-radius:26px;font:inherit;font-weight:800;min-height:104px;color:var(--ink);cursor:pointer;box-shadow:0 7px 0 rgba(43,58,85,.16);display:flex;align-items:center;justify-content:center;line-height:1.5;padding:4px;transition:transform .12s}
.lt:active{transform:translateY(4px);box-shadow:0 3px 0 rgba(43,58,85,.16)}
.lt.c0{background:linear-gradient(145deg,#ffe3ee,#ffc2d9)}.lt.c1{background:linear-gradient(145deg,#e2dcff,#c9bcff)}.lt.c2{background:linear-gradient(145deg,#d6f7e8,#a9ebcb)}.lt.c3{background:linear-gradient(145deg,#fff1c2,#ffe08a)}.lt.c4{background:linear-gradient(145deg,#d5ecff,#a8d6ff)}
.lt.ok{border-color:#19b36b;animation:jump .5s}.lt.no{border-color:#ee5d5d;animation:sh .35s}.lt.gone{opacity:.45;pointer-events:none}
@keyframes jump{30%{transform:scale(1.15) rotate(-3deg)}60%{transform:scale(.97) rotate(3deg)}}
.lbig{font-size:120px;line-height:1.25;text-align:center;font-weight:800;background:linear-gradient(135deg,#0d9488,#6366f1);-webkit-background-clip:text;background-clip:text;color:transparent}
.lspk{display:block;margin:6px auto 10px;width:96px;height:96px;border-radius:50%;border:0;font-size:46px;background:linear-gradient(135deg,#f472b6,#fb923c);box-shadow:0 7px 0 #c2410c55;cursor:pointer;animation:bob 1.8s ease-in-out infinite}
.lbins{display:grid;gap:10px;margin-top:12px}
.lbin{background:#fff;border:3px dashed #c9d6e2;border-radius:22px;padding:8px 8px 10px;text-align:center;font:inherit;font-weight:800;color:var(--ink);cursor:pointer;min-height:96px}
.lbin:active{transform:scale(.98)}
.lbin .h{font-size:34px;line-height:1.3}.lbin .n{font-size:15px;color:#51657a}.lbin .chips{font-size:26px;min-height:30px;display:flex;flex-wrap:wrap;gap:4px;justify-content:center}
.lbin.ok{border-color:#19b36b;border-style:solid;background:#e9fbf1}.lbin.no{border-color:#ee5d5d;animation:sh .35s}
.litem{background:#fff;border:3px solid #ffe08a;border-radius:28px;text-align:center;padding:10px;font-weight:800;font-size:20px;box-shadow:0 7px 0 #ffd25e66;animation:pop .5s}
.litem .x{font-size:80px;line-height:1.3}
.lstk{font-size:110px;text-align:center;animation:pop .8s cubic-bezier(.2,2,.4,1);filter:drop-shadow(0 8px 10px rgba(0,0,0,.2))}
.lvl{display:inline-block;background:linear-gradient(135deg,#fde047,#fb923c);color:#7c2d12;border-radius:99px;padding:4px 14px;font-weight:800;margin:6px 0;animation:pop .6s}
.lab-sec.f{background:linear-gradient(135deg,#a78bfa,#f472b6)}
.frows{display:flex;flex-direction:column;gap:10px;margin:10px 0}
.frow{display:flex;align-items:center;gap:12px;background:#fff;border:3px solid var(--line);border-radius:22px;padding:10px 14px;font:inherit;cursor:pointer;text-align:right}
.frow .fshape{font-size:54px;font-weight:800;color:var(--teal2);min-width:70px;text-align:center;line-height:1.4}
.frow .fpos{font-size:15px;color:#6b7c8c;font-weight:700;flex:1}
.frow .fword{font-size:30px;font-weight:800}
.fred{color:#ee5d5d}
`;document.head.appendChild(st)})();

const LAB_DOTS={'ا':0,'ب':1,'ت':2,'ث':3,'ج':1,'ح':0,'خ':1,'د':0,'ذ':1,'ر':0,'ز':1,'س':0,'ش':3,'ص':0,'ض':1,'ط':0,'ظ':1,'ع':0,'غ':1,'ف':1,'ق':2,'ك':0,'ل':0,'م':0,'ن':1,'ه':0,'و':0,'ي':2};
const LAB_SOUND=[['س','ص'],['ت','ط'],['د','ض'],['ذ','ظ','ز'],['ح','ه'],['خ','غ'],['ك','ق'],['ع','ا']];
const LAB_CATS={animal:'أرنب بطة ثعلب جمل حصان خروف دجاجة زرافة سمكة ضفدع فيل نحلة'.split(' '),food:'تفاحة ذرة عنب ليمون موزة'.split(' '),thing:'ريشة صاروخ طائرة ظرف كتاب هدية'.split(' ')};
const LAB_STK=['🐶','🐱','🐰','🦁','🐼','🦄','🐸','🐯','🐵','🦊','🐧','🐢','🦋','🐙','🐳','🦉','🐻','🐨','🐥','🐞'];
const LAB_ACTS={
 v1:{g:'v',e:'👯',t:'أين التوأم؟',d:'اختر الحرف المطابق للحرف الكبير',av:'🦉',kind:'choice'},
 v2:{g:'v',e:'🕵️',t:'الحرف الغريب',d:'حرف واحد مختلف بين أحرف متشابهة',av:'🦉',kind:'choice'},
 v3:{g:'v',e:'🔎',t:'صيد الحرف',d:'ابحث عن كل الأحرف المطلوبة',av:'🦉',kind:'find'},
 a1:{g:'a',e:'👂',t:'اسمع واختر الحرف',d:'نسمع اسم الحرف ونختاره',av:'🐰',kind:'choice'},
 a2:{g:'a',e:'🎧',t:'أصوات متقاربة',d:'س وص، ت وط، ك وق... نميّز بين الأصوات',av:'🐰',kind:'choice'},
 a3:{g:'a',e:'🎵',t:'اسمع الحركة',d:'فتحة أم كسرة أم ضمة؟',av:'🐰',kind:'choice'},
 a4:{g:'a',e:'🖼️',t:'أول صوت في الكلمة',d:'نسمع الحرف ونختار صورة تبدأ به',av:'🐰',kind:'choice'},
 c1:{g:'c',e:'⚫',t:'فرز الحروف بالنقاط',d:'بلا نقطة، نقطة، نقطتان',av:'🐻',kind:'sort'},
 c2:{g:'c',e:'🧺',t:'صور تحت حرفها',d:'نضع كل صورة تحت أول حرف فيها',av:'🐻',kind:'sort'},
 c3:{g:'c',e:'🐾',t:'حيوانات وطعام وأشياء',d:'نصنّف الصور في مجموعاتها',av:'🐻',kind:'sort'},
 f1:{g:'f',e:'🧩',t:'أشكال الحرف',d:'منفصل وفي أول ووسط وآخر الكلمة',av:'🦉',kind:'forms'}
};
const LAB_GRP={v:['👁️ التمييز البصري','نرى ونقارن شكل الحروف'],a:['👂 التمييز السمعي','نسمع بتركيز ونميّز الأصوات'],c:['🧺 التصنيف','نفرز الحروف والصور في مجموعات']};
LAB_GRP.f=['🧩 أشكال الحرف','نرى شكل الحرف في كل موضع من الكلمة'];
const LAB_FORMS={
 'ا':{w:[['أَسَد','🦁'],['فَأْر','🐭'],['قَرَأ','📖']]},
 'ب':{w:[['بَطَّة','🦆'],['حَبْل','🪢'],['أَرْنُب','🐰']],iso:['كِتَاب','📖']},
 'ج':{w:[['جَمَل','🐪'],['نَجْم','⭐'],['ثَلْج','❄️']],iso:['بُرْج','🗼']},
 'د':{w:[['دِيك','🐓'],['وَرْدَة','🌹'],['قِرْد','🐒']]},
 'ذ':{w:[['ذَهَب','🥇'],['أُذُن','👂'],['أُسْتَاذ','👨‍🏫']]},
 'خ':{w:[['خَرُوف','🐑'],['نَخْلَة','🌴'],['بِطِّيخ','🍉']],iso:['صَارُوخ','🚀']},
 'ح':{w:[['حُوت','🐋'],['نَحْلَة','🐝'],['تُفَّاح','🍎']],iso:['مِفْتَاح','🔑']}
};
const LABK='huroofi_lab_v1';
let LABS=(()=>{try{return JSON.parse(localStorage.getItem(LABK))||{}}catch(e){return{}}})();
LABS.lv=LABS.lv||{};LABS.st=LABS.st||[];LABS.miss=LABS.miss||{};
const labSave=()=>{try{localStorage.setItem(LABK,JSON.stringify(LABS))}catch(e){}};
const labLv=id=>Math.min(3,Math.max(1,LABS.lv[id]||1));
(function(){const m=()=>{if(typeof AUD!=='undefined'&&Object.keys(AUD).length>300){fetch('1-lab-audio.json').then(r=>r.json()).then(j=>Object.assign(AUD,j)).catch(()=>{}).then(()=>fetch('3-forms-audio.json')).then(r=>r.json()).then(j=>Object.assign(AUD,j)).catch(()=>{})}else setTimeout(m,500)};m()})();

function labPool(){const k=kid();return(k&&k.done&&k.done.length>=4)?k.done.slice():['ا','ب','ت','ث','ن','م','و','ل']}
function labLetter(pool){const mi=pool.filter(c=>(LABS.miss[c]||0)>0);return(mi.length&&Math.random()<.4)?pick(mi,1)[0]:pick(pool,1)[0]}
function labDist(c,m,lv,pool){
  const fam=byC[c].fam;
  const sim=[...new Set([...sh(pool.filter(x=>x!==c&&byC[x].fam===fam)),...sh(L.filter(x=>x.c!==c&&x.fam===fam).map(x=>x.c))])];
  const oth=[...sh(pool.filter(x=>x!==c&&byC[x].fam!==fam)),...sh(L.map(x=>x.c))];
  const want=lv===1?0:lv===2?1:m;const r=sim.slice(0,want);
  for(const x of oth){if(r.length>=m)break;if(x!==c&&!r.includes(x)&&!sim.includes(x))r.push(x)}
  for(const x of sim){if(r.length>=m)break;if(!r.includes(x))r.push(x)}
  return r.slice(0,m);
}
const labPraise=()=>praise();

/* ---------- الشاشة الرئيسية ---------- */
function lab(){
  const stars=id=>{const l=labLv(id);return '⭐'.repeat(l)+'☆'.repeat(3-l)};
  const sec=g=>`<div class="lab-sec ${g}"><h3>${LAB_GRP[g][0]}</h3><p class="d">${LAB_GRP[g][1]}</p>${Object.entries(LAB_ACTS).filter(([i,a])=>a.g===g).map(([i,a])=>`<button class="lab-btn" onclick="labStart('${i}')"><span class="e">${a.e}</span><span>${a.t}<small>${a.d}</small></span><span class="lv">${stars(i)}</span></button>`).join('')}</div>`;
  show(`<div class="top"><button class="sp" onclick="home()">›</button><h3>ورشة الأحرف</h3><span class="stars">🎟️ ${LABS.st.length}</span></div>
  <div class="lab-hero"><div class="lab-av">🦉</div><div class="bub">مرحبًا! نلعب جولات قصيرة ونجمع ملصقات 🎉 <button class="sp" style="width:36px;height:36px;font-size:16px" onclick="say('مرحبًا بك في ورشة الأحرف')">🔊</button></div></div>
  ${LABS.st.length?`<div class="card"><div class="small" style="text-align:center">ملصقاتي (${LABS.st.length})</div><div class="lab-stk">${LABS.st.slice(-24).join(' ')}</div></div>`:''}
  ${sec('v')}${sec('a')}${sec('c')}
  <div class="card"><p class="small" style="margin:0 0 6px">🔒 اللعبة تتكيّف مع الطفل: كل جولة تصبح أصعب قليلًا إذا أجاب جيدًا، وأسهل إذا احتاج وقتًا. لا يوجد وقت محدّد ولا خصم نقاط. التقدّم محفوظ على هذا الجهاز فقط ولا يُرسل لأي مكان.</p>
  <button class="btn alt" style="font-size:15px;padding:10px;margin-top:4px" onclick="if(confirm('مسح تقدّم الورشة والملصقات من هذا الجهاز؟')){LABS={lv:{},st:[],miss:{}};labSave();lab()}">🧹 للكبار: إعادة ضبط تقدّم الورشة</button></div>`);
  setTimeout(()=>say('مرحبًا بك في ورشة الأحرف'),300);
}

/* ---------- إدارة الجولة ---------- */
let RS=null;
function labStart(id){
  const a=LAB_ACTS[id],lv=labLv(id),pool=labPool();
  RS={id,lv,pool,a,i:0,first:0,stars:0,mistake:false};
  if(a.kind==='choice'){RS.n=[4,5,6][lv-1];RS.tasks=Array.from({length:RS.n},()=>labMake(id,lv,pool))}
  else if(a.kind==='find'){RS.n=3;RS.tasks=Array.from({length:3},()=>labMakeFind(lv,pool))}
  else if(a.kind==='sort'){RS.sort=labMakeSort(id,lv,pool);RS.n=RS.sort.items.length;RS.placed=[]}
  else{RS.n=2;const pf=pool.filter(c=>LAB_FORMS[c]);RS.fc=pf.length?labLetter(pf):'ب';RS.qrows=sh(LAB_FORMS[RS.fc].w.map((x,i)=>i))}
  labStep();
}
function labHead(txt,sayArr){
  const a=RS.a;
  return `<div class="top"><button class="sp" onclick="if(confirm('نخرج من اللعبة؟'))lab()">✕</button><div class="lab-prog">${Array.from({length:RS.n},(_,i)=>`<i class="${i<RS.i?'on':''}">⭐</i>`).join('')}</div><span class="small">${'⭐'.repeat(RS.lv)}</span></div>
  <div class="lab-char"><div class="lab-av" id="lav">${a.av}</div><div class="bub" id="lbub">${txt} <button class="sp" style="width:36px;height:36px;font-size:16px" onclick="labSay()">🔊</button></div></div>`;
}
function labSay(){if(RS&&RS.cur)say(RS.cur)}
function labCheer(){const e=$('#lav');if(e){e.style.animation='jump .6s'}}
function labOK(first){good();RS.stars++;if(first){RS.first++}RS.i++}
function labStep(){
  const a=RS.a;
  if(a.kind==='choice')return labChoice();
  if(a.kind==='find')return labFind();
  if(a.kind==='forms')return labFormsStep();
  return labSortStep();
}

/* ---------- أسئلة الاختيار ---------- */
function labMake(id,lv,pool){
  const m=lv+1;
  if(id==='v1'){const c=labLetter(pool);return{text:'أين الحرف التوأم؟',say:['أين الحرف التوأم؟'],big:`<div class="lbig">${c}</div>`,opts:sh([c,...labDist(c,m-1,lv,pool)]).map(x=>({k:x,h:x})),ans:c,after:[byC[c].name],key:c,fs:54}}
  if(id==='v2'){const c=labLetter(pool),d=labDist(c,1,Math.max(2,lv),pool)[0];const cnt=lv+2,oi=Math.floor(Math.random()*cnt);const opts=Array.from({length:cnt},(_,i)=>({k:'i'+i,h:i===oi?d:c}));return{text:'أي حرف مختلف؟',say:['أي حرف مختلف؟'],opts,ans:'i'+oi,after:[],key:c,fs:60,cols:cnt>4?3:cnt}}
  if(id==='a1'){const c=labLetter(pool);return{text:'اسمع جيدًا ثم اختر الحرف',say:['اسمع جيدًا ثم اختر الحرف',byC[c].name],spk:true,opts:sh([c,...labDist(c,m-1,lv,pool)]).map(x=>({k:x,h:x})),ans:c,after:[],key:c,fs:56}}
  if(id==='a2'){
    let gs=LAB_SOUND.filter(g=>g.filter(x=>pool.includes(x)).length>=2);if(!gs.length)gs=LAB_SOUND;const g=pick(gs,1)[0];
    const ing=g.filter(x=>pool.includes(x));const base=ing.length>=2?ing:g;const c=pick(base,1)[0];
    let opts=lv===1?[c,...pick(base.filter(x=>x!==c),1)]:[c,...base.filter(x=>x!==c)];
    for(const x of sh(pool)){if(opts.length>=m)break;if(!opts.includes(x))opts.push(x)}
    opts=opts.slice(0,Math.max(2,m));if(!opts.includes(c))opts[0]=c;
    return{text:'اسمع جيدًا ثم اختر الحرف',say:['اسمع جيدًا ثم اختر الحرف',byC[c].name],spk:true,opts:sh(opts).map(x=>({k:x,h:x})),ans:c,after:[],key:c,fs:56}}
  if(id==='a3'){const c=labLetter(pool);const H=[FATHA,KASRA,DAMMA,SUKUN].slice(0,Math.min(4,lv+1));const h=pick(H,1)[0];return{text:'اسمع الحركة ثم اختر',say:['اسمع الحركة ثم اختر',c+h],spk:true,opts:sh(H).map(x=>({k:x,h:c+x})),ans:h,after:[],key:c,fs:54}}
  if(id==='a4'){const c=labLetter(pool);const oth=pick(pool.filter(x=>x!==c),m-1);const ds=oth.length<m-1?[...oth,...pick(L.map(x=>x.c).filter(x=>x!==c&&!oth.includes(x)),m-1-oth.length)]:oth;return{text:'اسمع ثم اختر الصورة',say:['أي صورة تبدأ بحرف',byC[c].name],spk:true,opts:sh([c,...ds]).map(x=>({k:x,h:byC[x].emoji})),ans:c,after:[byC[c].word],key:c,fs:64}}
}
function labChoice(){
  const q=RS.tasks[RS.i];RS.cur=q.say;RS.mistake=false;let tries=0;
  const cols=q.cols||(q.opts.length>=4?2:q.opts.length);
  show(`${labHead(q.text,q.say)}
   ${q.spk?`<button class="lspk" onclick="labSay()" aria-label="اسمع">🔊</button>`:''}${q.big||''}
   <div class="lt-grid" style="grid-template-columns:repeat(${cols},1fr)">${q.opts.map((o,i)=>`<button class="lt c${i%5}" data-k="${o.k}" style="font-size:${q.fs||56}px">${o.h}</button>`).join('')}</div>
   <p class="sub" id="fb">&nbsp;</p>`);
  setTimeout(()=>say(q.say),300);
  const bs=[...document.querySelectorAll('.lt')];const lock=()=>bs.forEach(x=>x.onclick=null);
  bs.forEach(b=>b.onclick=()=>{
    if(b.dataset.k===q.ans){
      b.classList.add('ok');labCheer();const first=tries===0;labOK(first);if(first&&q.key&&LABS.miss[q.key])LABS.miss[q.key]--;labSave();lock();
      const P=praise();$('#fb').textContent=P;say([P,...q.after]);setTimeout(labNext,q.after.length?1900:1000);
    }else{
      b.classList.add('no');bad();tries++;if(q.key){LABS.miss[q.key]=(LABS.miss[q.key]||0)+1;labSave()}
      $('#fb').textContent='حاول مرة ثانية';b.classList.add('gone');
      if(tries>=2){bs.forEach(x=>{if(x.dataset.k===q.ans)x.classList.add('ok');x.classList.remove('gone')});lock();$('#fb').textContent='هذا هو الصحيح';RS.i++;setTimeout(()=>say(['هذا هو الصحيح',...q.after]),200);setTimeout(labNext,2200)}
    }
  });
}
function labNext(){if(RS.i>=RS.n)labFinish();else labStep()}

/* ---------- صيد الحرف ---------- */
function labMakeFind(lv,pool){
  const c=labLetter(pool),total=[6,9,12][lv-1],tg=[2,3,4][lv-1];
  const ds=labDist(c,Math.min(total-tg,lv===1?3:5),lv,pool);const cells=[];
  for(let i=0;i<tg;i++)cells.push({h:c,t:1});
  let j=0;while(cells.length<total){cells.push({h:ds[j%ds.length],t:0});j++}
  return{c,cells:sh(cells),tg,cols:total>9?4:3,say:['جد كل حرف',byC[c].name]};
}
function labFind(){
  const q=RS.tasks[RS.i];RS.cur=q.say;let found=0,mist=false;
  show(`${labHead(`جد كل حرف <b style="font-size:30px;color:var(--teal2)">${q.c}</b>`,q.say)}
   <div class="lt-grid" style="grid-template-columns:repeat(${q.cols},1fr)">${q.cells.map((x,i)=>`<button class="lt c${i%5}" data-t="${x.t}" style="font-size:52px;min-height:88px">${x.h}</button>`).join('')}</div>
   <p class="sub" id="fb">وجدتَ <b id="fc">0</b> من ${q.tg}</p>`);
  setTimeout(()=>say(q.say),300);
  document.querySelectorAll('.lt').forEach(b=>b.onclick=()=>{
    if(b.dataset.t==='1'&&!b.classList.contains('ok')){b.classList.add('ok');found++;good();labCheer();$('#fc').textContent=found;
      if(found>=q.tg){document.querySelectorAll('.lt').forEach(x=>x.onclick=null);labOK(!mist);if(!mist&&LABS.miss[q.c])LABS.miss[q.c]--;labSave();$('#fb').textContent='وجدتَ كل الأحرف!';say(['وجدتَ كل الأحرف!']);setTimeout(labNext,1800)}}
    else if(b.dataset.t==='0'){b.classList.add('no');bad();mist=true;LABS.miss[q.c]=(LABS.miss[q.c]||0)+1;labSave();setTimeout(()=>b.classList.remove('no'),400)}
  });
}

/* ---------- التصنيف ---------- */
function labMakeSort(id,lv,pool){
  const nb=lv===1?2:3,n=[4,5,6][lv-1];
  if(id==='c1'){
    const cat=c=>Math.min(LAB_DOTS[c],2);const cats=[0,1,2].slice(0,nb);
    const lab_=[['بلا نقطة','○'],['نقطة واحدة','●'],['نقطتان أو أكثر','●●']];
    const items=[];cats.forEach((ct,i)=>{const want=Math.floor(n/nb)+(i<n%nb?1:0);
      let cand=sh(pool.filter(c=>cat(c)===ct));if(cand.length<want)cand=[...cand,...sh(L.map(x=>x.c).filter(c=>cat(c)===ct&&!cand.includes(c)))];
      cand.slice(0,want).forEach(c=>items.push({h:`<div class="x" style="font-size:96px">${c}</div>`,cat:String(ct),say:[byC[c].name],chip:c}))});
    return{text:'ضع كل حرف في مجموعته',say:['ضع كل حرف في مجموعته'],bins:cats.map(ct=>({id:String(ct),h:`<div class="h" style="color:#7c3aed">${lab_[ct][1]}</div>`,n:lab_[ct][0],say:[lab_[ct][0]]})),items:sh(items)};
  }
  if(id==='c2'){
    const first=w=>w[0][0];const cnt={};WORDS.forEach(w=>cnt[first(w)]=(cnt[first(w)]||0)+1);
    let cand=Object.keys(cnt).filter(c=>cnt[c]>=2&&byC[c]&&pool.includes(c));if(cand.length<nb)cand=Object.keys(cnt).filter(c=>cnt[c]>=2&&byC[c]);
    const bl=pick(cand,nb);const items=[];const per=Math.max(1,Math.floor(n/nb));
    bl.forEach(c=>pick(WORDS.filter(w=>first(w)===c),per).forEach(w=>items.push({h:`<div class="x">${w[1]}</div>${w[0]}`,cat:c,say:[w[0]],chip:w[1]})));
    return{text:'ضع كل صورة تحت الحرف الذي تبدأ به',say:['ضع كل صورة تحت الحرف الذي تبدأ به'],bins:bl.map(c=>({id:c,h:`<div class="h" style="font-size:46px;color:#0d9488">${c}</div>`,n:byC[c].name,say:[byC[c].name]})),items:sh(items).slice(0,Math.max(n,nb*per))};
  }
  const cs=['animal','food','thing'].slice(0,nb);const nm={animal:['حيوانات','🐾'],food:['طعام','🍎'],thing:['أشياء','🧸']};
  const items=[];cs.forEach((ct,i)=>{const want=Math.floor(n/nb)+(i<n%nb?1:0);pick(LAB_CATS[ct],want).forEach(w=>{const x=L.find(y=>y.word===w);items.push({h:`<div class="x">${x.emoji}</div>${w}`,cat:ct,say:[w],chip:x.emoji})})});
  return{text:'ضع كل صورة في مجموعتها',say:['ضع كل صورة في مجموعتها'],bins:cs.map(ct=>({id:ct,h:`<div class="h">${nm[ct][1]}</div>`,n:nm[ct][0],say:[nm[ct][0]]})),items:sh(items)};
}
function labSortStep(){
  const S_=RS.sort,it=S_.items[RS.i];RS.cur=[...S_.say];let tries=0;
  RS.curItem=it;
  show(`${labHead(S_.text,S_.say)}
   <div class="litem" id="lit">${it.h} <button class="sp" style="width:40px;height:40px;font-size:18px" onclick="say(RS.curItem.say)">🔊</button></div>
   <div class="lbins" style="grid-template-columns:repeat(${S_.bins.length},1fr)">${S_.bins.map(b=>`<button class="lbin" data-b="${b.id}">${b.h}<div class="n">${b.n}</div><div class="chips" id="ch_${b.id}">${(RS.placed.filter(p=>p.cat===b.id)).map(p=>p.chip||'•').join(' ')}</div></button>`).join('')}</div>
   <p class="sub" id="fb">&nbsp;</p>`);
  setTimeout(()=>say(RS.i===0?[...S_.say,...it.say]:it.say),300);
  const bs=[...document.querySelectorAll('.lbin')];const lock=()=>bs.forEach(x=>x.onclick=null);
  bs.forEach(b=>b.onclick=()=>{
    if(b.dataset.b===it.cat){b.classList.add('ok');labCheer();const first=tries===0;labOK(first);RS.placed.push({cat:it.cat,chip:it.chip});lock();const P=praise();$('#fb').textContent=P;say([P]);setTimeout(labNext,1100)}
    else{b.classList.add('no');bad();tries++;$('#fb').textContent='حاول مرة ثانية';say(['حاول مرة ثانية']);setTimeout(()=>b.classList.remove('no'),400);
      if(tries>=2){bs.forEach(x=>{if(x.dataset.b===it.cat)x.classList.add('ok')});lock();RS.i++;RS.placed.push({cat:it.cat,chip:it.chip});$('#fb').textContent='هذا هو الصحيح';setTimeout(()=>say(['هذا هو الصحيح']),200);setTimeout(labNext,1900)}}
  });
}

/* ---------- نهاية الجولة والتكيّف ---------- */
function labFormsStep(){
  const c=RS.fc,d=LAB_FORMS[c],f=forms(c),join=!NOJOIN.includes(c);
  const LBL=[['في أول الكلمة','فِي أَوَّلِ الْكَلِمَةِ'],['في وسط الكلمة','فِي وَسَطِ الْكَلِمَةِ'],['في آخر الكلمة','فِي آخِرِ الْكَلِمَةِ']];
  if(!RS.taught){
    const shape=i=>!join?f.iso:(i===0?f.ini:i===1?f.mid:f.fin);
    const rows=d.w.map((x,i)=>`<button class="frow" onclick="say(['${LBL[i][1]}','${x[0]}'])"><span class="fshape">${shape(i)}</span><span class="fpos">${LBL[i][0]}</span><span class="fword">${x[1]} ${x[0]}</span></button>`).join('');
    const iso=d.iso?`<button class="frow" onclick="say(['مُنْفَصِلٌ','${d.iso[0]}'])"><span class="fshape">${f.iso}</span><span class="fpos">منفصل</span><span class="fword">${d.iso[1]} ${d.iso[0]}</span></button>`:'';
    RS.cur=['أَشْكَالُ الْحَرْفِ',byC[c].name];
    show(labHead('أشكال حرف '+byC[c].name)+`<div class="lbig" style="font-size:84px">${c}</div><div class="frows">${rows}${iso}</div><p class="sub" style="text-align:center">اضغط كل شكل واسمعه</p><button class="btn" id="fgo">جاهز 🎧</button>`);
    $('#fgo').onclick=()=>{RS.taught=true;labFormsStep()};
    setTimeout(()=>say(['أَشْكَالُ الْحَرْفِ',byC[c].name,'اِضْغَطْ كُلَّ شَكْلٍ وَاسْمَعْهُ']),400);
    return;
  }
  const ri=RS.qrows[RS.i%RS.qrows.length],x=d.w[ri];
  const ltrs=[...x[0]].filter(ch=>!/[ً-ْٰ]/.test(ch));
  const occ=[];ltrs.forEach((ch,i)=>{if(normL(ch)===c)occ.push(i)});
  const target=ri===0?occ[0]:ri===2?occ[occ.length-1]:occ[0];
  let li=0,dispW='';for(const ch of x[0]){if(/[ً-ْٰ]/.test(ch)){dispW+=ch;continue}dispW+=(li===target?'<span class="fred">'+ch+'</span>':ch);li++}
  const opts=sh([0,1,2]);
  RS.cur=['أَيْنَ تَرَى الْحَرْفَ فِي الْكَلِمَةِ؟'];
  show(labHead('أين ترى حرف '+byC[c].name+'؟')+`<div class="card" style="text-align:center"><div style="font-size:44px">${x[1]}</div><div style="font-size:54px;font-weight:800">${dispW}</div></div><div class="lt-grid" style="grid-template-columns:1fr">${opts.map(p=>`<button class="lt c${p}" data-p="${p}">${LBL[p][0]}</button>`).join('')}</div><div class="small" id="fb" style="text-align:center"></div>`);
  let mist=false;
  document.querySelectorAll('.lt').forEach(b=>b.onclick=()=>{const p=+b.dataset.p;
    if(p===ri){b.classList.add('ok');labCheer();labOK(!mist);if(!mist&&LABS.miss[c])LABS.miss[c]--;if(window.SK_REC)SK_REC(c+':pos:'+['first','mid','end'][ri],x[0],true,!mist,false);labSave();$('#fb').textContent='أحسنت!';say([LBL[p][1],'أحسنت!']);setTimeout(labNext,1500)}
    else{b.classList.add('no');if(!mist&&window.SK_REC)SK_REC(c+':pos:'+['first','mid','end'][ri],x[0],false,false,false);mist=true;RS.mistake=true;LABS.miss[c]=(LABS.miss[c]||0)+1;labSave();bad();say('حاول مرة أخرى')}});
  setTimeout(()=>say('أَيْنَ تَرَى الْحَرْفَ فِي الْكَلِمَةِ؟'),300);
}

function labFinish(){
  const id=RS.id,acc=RS.first/RS.n;let up=false;const old=labLv(id);
  if(acc>=.8&&old<3){LABS.lv[id]=old+1;up=true}else if(acc<=.5&&old>1){LABS.lv[id]=old-1}
  const stk=LAB_STK[LABS.st.length%LAB_STK.length];LABS.st.push(stk);labSave();
  const k=kid();if(k){k.stars=(k.stars||0)+RS.stars;save()}
  const total=RS.stars,stars=Math.max(1,Math.round(acc*3));
  show(`<div class="top"><button class="sp" onclick="lab()">›</button><h3>أحسنت!</h3><span class="stars">⭐ ${total}</span></div>
   <div class="card" style="text-align:center"><div class="lab-av" style="font-size:70px">${RS.a.av}</div><h3>أنهيتَ الجولة! 🎉</h3>
   <div style="font-size:44px">${'⭐'.repeat(stars)}${'☆'.repeat(3-stars)}</div>
   <div class="small">ملصق جديد لك:</div><div class="lstk">${stk}</div>
   ${up?`<div class="lvl">⬆️ مستوى جديد! أنت بطل</div>`:''}</div>
   <button class="btn" onclick="labStart('${id}')">🔁 جولة جديدة</button>
   <button class="btn alt" onclick="lab()">رجوع إلى الورشة</button>`);
  confetti();fanfare();setTimeout(()=>say(['أنهيتَ الجولة! أحسنت!','حصلتَ على ملصق جديد!',...(up?['مستوى جديد! أنت بطل!']:[])]),500);
}
