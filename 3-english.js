/* ===== الإنجليزية للصف الثاني: كلمات منطوقة، نسمع ثم نختار (قسم منفصل عن العربية) ===== */
(function(){
const WORLDS=[{"id": "things", "en": "Things", "ar": "أشياء", "emoji": "🎒", "words": [["bag", "حقيبة", "🎒"], ["box", "صندوق", "📦"], ["bed", "سرير", "🛏️"], ["hat", "قبعة", "👒"], ["pen", "قلم", "🖊️"], ["egg", "بيضة", "🥚"], ["milk", "حليب", "🥛"], ["sun", "شمس", "☀️"], ["bus", "حافلة", "🚌"], ["hand", "يد", "✋"]]}, {"id": "people", "en": "People", "ar": "أشخاص", "emoji": "👪", "words": [["mom", "ماما", "👩"], ["dad", "بابا", "👨"], ["boy", "ولد", "👦"], ["girl", "بنت", "👧"]]}, {"id": "colors", "en": "Colors", "ar": "الألوان", "emoji": "🎨", "words": [["red", "أحمر", "#e53935"], ["blue", "أزرق", "#1e63d6"], ["yellow", "أصفر", "#fdd835"], ["green", "أخضر", "#43a047"], ["black", "أسود", "#212121"], ["white", "أبيض", "#ffffff"], ["orange", "برتقالي", "#fb8c00"], ["pink", "وردي", "#f48fb1"], ["brown", "بني", "#8d5a2b"], ["purple", "بنفسجي", "#8e44ad"]]}, {"id": "numbers", "en": "Numbers", "ar": "الأرقام", "emoji": "🔢", "words": [["one", "واحد", "1"], ["two", "اثنان", "2"], ["three", "ثلاثة", "3"], ["four", "أربعة", "4"], ["five", "خمسة", "5"], ["six", "ستة", "6"], ["seven", "سبعة", "7"], ["eight", "ثمانية", "8"], ["nine", "تسعة", "9"], ["ten", "عشرة", "10"], ["eleven", "أحد عشر", "11"], ["twelve", "اثنا عشر", "12"], ["thirteen", "ثلاثة عشر", "13"], ["fourteen", "أربعة عشر", "14"], ["fifteen", "خمسة عشر", "15"], ["sixteen", "ستة عشر", "16"], ["seventeen", "سبعة عشر", "17"], ["eighteen", "ثمانية عشر", "18"], ["nineteen", "تسعة عشر", "19"], ["twenty", "عشرون", "20"]]}, {"id": "animals", "en": "Animals", "ar": "الحيوانات", "emoji": "🐶", "words": [["cat", "قطة", "🐱"], ["dog", "كلب", "🐶"], ["bird", "عصفور", "🐦"], ["fish", "سمكة", "🐟"], ["duck", "بطة", "🦆"], ["horse", "حصان", "🐴"], ["cow", "بقرة", "🐮"], ["frog", "ضفدع", "🐸"], ["bear", "دب", "🐻"], ["sheep", "خروف", "🐑"]]}, {"id": "days", "en": "Days of the week", "ar": "أيام الأسبوع", "emoji": "🌅", "words": [["Sunday", "الأحد", "الأحد"], ["Monday", "الاثنين", "الاثنين"], ["Tuesday", "الثلاثاء", "الثلاثاء"], ["Wednesday", "الأربعاء", "الأربعاء"], ["Thursday", "الخميس", "الخميس"], ["Friday", "الجمعة", "الجمعة"], ["Saturday", "السبت", "السبت"]]}, {"id": "phrases", "en": "Words and phrases", "ar": "كلمات وعبارات", "emoji": "💬", "words": [["Hello", "مرحبا", "مرحبا"], ["Goodbye", "مع السلامة", "مع السلامة"], ["Good morning", "صباح الخير", "صباح الخير"], ["Good night", "تصبح على خير", "تصبح على خير"], ["How are you?", "كيف حالك؟", "كيف حالك؟"], ["Thank you", "شكرًا", "شكرًا"], ["Excuse me", "عفوًا (لو سمحت)", "عفوًا (لو سمحت)"], ["Be quiet", "اهدأ", "اهدأ"], ["Sit down", "اجلس", "اجلس"], ["Stand up", "قف", "قف"], ["Well done", "أحسنت", "أحسنت"], ["Happy birthday", "عيد ميلاد سعيد", "عيد ميلاد سعيد"]]}];
const st=document.createElement('style');st.textContent=`
.en-hero{display:flex;align-items:center;gap:10px;margin:4px 0 8px}
.en-hero .bub{flex:1;background:#fff;border:2px solid var(--line);border-radius:22px;padding:10px 14px;font-weight:700;font-size:18px;box-shadow:0 5px 14px rgba(43,58,85,.08)}
.en-av{font-size:58px;line-height:1;animation:bob 2.4s ease-in-out infinite}
.en-w{display:flex;align-items:center;gap:12px;width:100%;border:0;border-radius:24px;padding:12px 14px;margin:10px 0;font:inherit;color:#fff;cursor:pointer;text-align:right;box-shadow:0 6px 0 rgba(0,0,0,.16)}
.en-w:active{transform:translateY(3px)}
.en-w .e{font-size:42px}.en-w b{display:block;font-size:20px}.en-w small{display:block;opacity:.95;font-size:13.5px}
.en-w .st{margin-inline-start:auto;font-size:14px;white-space:nowrap}
.en-grid{display:grid;gap:12px;margin:12px 0}
.en-opt{border:4px solid #fff;border-radius:26px;min-height:112px;font:inherit;font-size:64px;font-weight:800;color:var(--ink);cursor:pointer;display:flex;align-items:center;justify-content:center;background:#fff;box-shadow:0 7px 0 rgba(43,58,85,.16)}
.en-opt:active{transform:translateY(4px)}
.en-opt.ok{border-color:#19b36b;animation:jump .5s}.en-opt.no{border-color:#ee5d5d;animation:sh .35s;opacity:.5;pointer-events:none}
.en-patch{display:block;width:78px;height:78px;border-radius:22px;border:3px solid rgba(0,0,0,.12)}
.en-spk{display:block;margin:6px auto 8px;width:104px;height:104px;border-radius:50%;border:0;font-size:50px;background:linear-gradient(135deg,#38bdf8,#6366f1);box-shadow:0 7px 0 #3730a355;cursor:pointer;animation:bob 1.8s ease-in-out infinite}
.en-pic{display:flex;justify-content:center;align-items:center;font-size:130px;height:170px;line-height:1}
.en-pic .en-patch{width:140px;height:140px}
.en-word{text-align:center;direction:ltr;font-size:40px;font-weight:800;color:#2563eb;margin:2px 0}
.en-ar{text-align:center;font-size:24px;font-weight:700;margin:2px 0 8px}
.en-prog{text-align:center;font-size:20px;letter-spacing:2px;margin:6px 0}
`;document.head.appendChild(st);
const KEY='huroofi_en_v1';
let H={known:{},lv:{},stk:[]};
try{const j=JSON.parse(localStorage.getItem(KEY)||'null');if(j&&typeof j==='object')H=Object.assign(H,j)}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(H))}catch(e){}};
let HEA=null,hLoading=false,hTok=0,hCur=null;
function hLoad(cb){if(HEA)return cb&&cb();if(hLoading){setTimeout(()=>hLoad(cb),400);return}hLoading=true;Promise.all([fetch('1-en-audio.json').then(r=>r.json()),fetch('2-en-abc-audio.json').then(r=>r.json()).catch(()=>({})),fetch('4-4-en-more.json').then(r=>r.json()).catch(()=>({}))]).then(([j,d,e])=>{HEA=Object.assign(j,d,e);hLoading=false;cb&&cb()}).catch(()=>{hLoading=false;HEA={};cb&&cb()})}
function hStop(){hTok++;try{hCur&&hCur.pause()}catch(e){}if('speechSynthesis' in window)speechSynthesis.cancel()}
// يشغّل مقاطع صوتية مولّدة فقط (عبرية وعربية). لا نستخدم صوت الجهاز للعبرية أبدًا.
function hSay(items){hStop();const tok=hTok;const list=(Array.isArray(items)?items:[items]).filter(Boolean);
 const run=i=>{if(tok!==hTok)return;if(i>=list.length){try{duck(.07)}catch(e){}return}try{duck(.03)}catch(e){}
  const k=list[i];const src=HEA&&HEA[k];if(!src){setTimeout(()=>run(i+1),50);return}
  const a=new Audio(src);hCur=a;a.onended=()=>setTimeout(()=>run(i+1),320);a.onerror=()=>run(i+1);const p=a.play();if(p&&p.catch)p.catch(()=>run(i+1))};
 run(0)}
const hw=h=>'en:'+h,ar=t=>'ar:'+t;
const wl=w=>WORLDS.find(x=>x.id===w);
const isPatch=w=>w==='colors',isNum=w=>w==='numbers',isDay=w=>w==='days'||w==='phrases';
const pic=(w,e,big)=>isDay(w)?`<span style="font-size:${w==='phrases'?(big?40:21):(big?56:25)}px;font-weight:800;line-height:1.2">${e}</span>`:isPatch(w)?`<span class="en-patch" style="background:${e}"></span>`:(isNum(w)?`<span style="font-size:${big?110:60}px;font-weight:800">${e}</span>`:e);
const stars=w=>{const x=wl(w);const n=x.words.filter(t=>(H.known[t[0]]||0)>=2).length;return n+'/'+x.words.length};
const COL=['linear-gradient(135deg,#38bdf8,#6366f1)','linear-gradient(135deg,#f472b6,#fb923c)','linear-gradient(135deg,#14b8a6,#84cc16)','linear-gradient(135deg,#f59e0b,#ef4444)','linear-gradient(135deg,#8b5cf6,#ec4899)','linear-gradient(135deg,#0ea5e9,#22c55e)','linear-gradient(135deg,#6366f1,#14b8a6)'];
window.en=function(){hStop();hLoad();
 show(`<div class="top"><button class="sp" onclick="home()">›</button><h3>الإنجليزية للصف الثاني</h3><span></span></div>
 <div class="en-hero"><div class="en-av">🦉</div><div class="bub">Listen and choose! نسمع الكلمة بالإنجليزية ونختار الصورة.</div></div>
 ${WORLDS.map((w,i)=>`<button class="en-w" style="background:${COL[i%COL.length]}" onclick="enWorld('${w.id}')"><span class="e">${w.emoji}</span><span><b>${w.ar}</b><small dir="ltr">${w.en}</small></span><span class="st">⭐ ${stars(w.id)}</span></button>`).join('')}
 <p class="small" style="text-align:center">بدون وقت وبدون خسارة. الكلمات من وثيقة وزارة التربية لمرحلة ما قبل القراءة بالإنجليزية (استماع وكلام أولًا). الصوت مولّد بالحاسوب.</p>`)};
window.enWorld=function(id){hStop();const w=wl(id);
 show(`<div class="top"><button class="sp" onclick="en()">›</button><h3>${w.ar}</h3><span></span></div>
 <div class="en-hero"><div class="en-av">${w.emoji}</div><div class="bub" dir="ltr">${w.en}</div></div>
 <button class="btn" onclick="enLearn('${id}',0)">🔊 نتعلّم الكلمات</button>
 <button class="btn alt" onclick="enPlay('${id}')">👂 اسمع واختر</button>
 <p class="small" style="text-align:center">الكلمات: ${stars(id)} صارت معروفة</p>`);
 hLoad(()=>hSay([ar(w.ar)]))};
window.enLearn=function(id,i){const w=wl(id),t=w.words[i];hLoad(()=>hSay([hw(t[0]),ar(t[1]),hw(t[0])]));
 const last=i+1>=w.words.length;
 show(`<div class="top"><button class="sp" onclick="enWorld('${id}')">›</button><h3>${w.ar}</h3><span class="num">${i+1}/${w.words.length}</span></div>
 <div class="en-pic">${pic(id,t[2],true)}</div>
 <div class="en-word">${t[0]}</div><div class="en-ar">${t[1]}</div>
 <button class="en-spk" onclick="enAgain('${id}',${i})">🔊</button>
 <button class="btn" onclick="${last?`enPlay('${id}')`:`enLearn('${id}',${i+1})`}">${last?'هيا نلعب':'التالي'}</button>`)};
window.enAgain=function(id,i){const t=wl(id).words[i];hSay([hw(t[0])])};
let R=null;
window.enPlay=function(id){hStop();const w=wl(id);const lv=H.lv[id]||1;
 const pool=w.words.slice();
 // الكلمات الأقل تعلّمًا أولًا
 const order=pool.map(t=>[(H.known[t[0]]||0)+Math.random()*1.5,t]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
 const n=Math.min(8,pool.length);
 R={id,lv,list:order.slice(0,n),i:0,first:0,miss:0,wrong:0};
 hLoad(()=>enQ())};
function enQ(){const w=wl(R.id);if(R.i>=R.list.length)return enDone();
 const t=R.list[R.i];const k=R.lv>=2?4:3;
 const others=sh(w.words.filter(x=>x[0]!==t[0])).slice(0,k-1);
 const opts=sh([t,...others]);R.cur=t;R.tries=0;
 const prompt=isPatch(R.id)?'اسمع ثم اختر اللون':isNum(R.id)?'اسمع ثم اختر الرقم':R.id==='phrases'?'اسمع ثم اختر المعنى':isDay(R.id)?'اسمع ثم اختر اليوم':'اسمع ثم اختر الصورة';
 const prog='⭐'.repeat(R.i)+'☆'.repeat(R.list.length-R.i);
 show(`<div class="top"><button class="sp" onclick="enWorld('${R.id}')">›</button><h3>${w.ar}</h3><span></span></div>
 <div class="en-prog">${prog}</div>
 <div class="say" style="text-align:center">${prompt}</div>
 <button class="en-spk" onclick="enSayCur()">🔊</button>
 <div class="en-grid" style="grid-template-columns:repeat(${k>3?2:3},1fr)">${opts.map(o=>`<button class="en-opt" data-w="${o[0]}" onclick="enAns(this,'${o[0].replace(/'/g,"\\'")}')">${pic(R.id,o[2],false)}</button>`).join('')}</div>`);
 hSay([ar(prompt),hw(t[0])])}
window.enR=()=>R;
window.enSayCur=function(){if(R&&R.cur)hSay([hw(R.cur[0])])};
window.enAns=function(btn,word){if(!R)return;const t=R.cur;
 if(word===t[0]){btn.classList.add('ok');good();H.known[word]=(H.known[word]||0)+(R.tries===0?1:.5);if(R.tries===0)R.first++;save();
  document.querySelectorAll('.en-opt').forEach(b=>b.style.pointerEvents='none');
  hSay([ar(pick(['أحسنت!','ممتاز!','رائع!'],1)[0]),hw(t[0])]);R.i++;setTimeout(enQ,1800)}
 else{btn.classList.add('no');bad();R.tries++;R.miss++;
  if(R.tries>=2){const c=document.querySelector(`.en-opt[data-w="${t[0]}"]`);if(c)c.classList.add('ok');document.querySelectorAll('.en-opt').forEach(b=>b.style.pointerEvents='none');hSay([ar('هذا هو الصحيح'),hw(t[0])]);R.i++;setTimeout(enQ,2300)}
  else hSay([ar('حاول مرة ثانية'),hw(t[0])])}};
function enDone(){const w=wl(R.id);const good8=R.first>=Math.ceil(R.list.length*.85);let up=false;
 if(good8&&(H.lv[R.id]||1)<2){H.lv[R.id]=2;up=true}
 const stk=w.emoji;if(R.first>=Math.ceil(R.list.length*.6)&&!H.stk.includes(R.id)){H.stk.push(R.id)}
 save();try{fanfare();confetti()}catch(e){}
 show(`<div class="spacer"></div><div class="en-pic">${w.emoji}</div><h2 style="text-align:center">أنهيتَ الجولة! أحسنت!</h2>
 <div class="en-prog">${'⭐'.repeat(R.list.length)}</div>
 ${up?'<p class="sub" style="text-align:center">مستوى جديد! أنت بطل!</p>':''}
 ${H.stk.includes(R.id)?`<p class="sub" style="text-align:center">ملصقك: ${stk}</p>`:''}
 <div class="spacer"></div><button class="btn" onclick="enPlay('${R.id}')">لعبة جديدة</button><button class="btn alt" onclick="en()">المواضيع</button>`);
 hSay([ar('أنهيتَ الجولة! أحسنت!')].concat(up?[ar('مستوى جديد! أنت بطل!')]:[]))}
// ===== الحروف الإنجليزية (A-Z): نسمع الاسم ثم نختار، وحرف كبير وصغير =====
const LET=[["A", "ay", "apple", "تفاحة", "🍎"], ["B", "bee", "ball", "كرة", "⚽"], ["C", "see", "cat", "قطة", "🐱"], ["D", "dee", "dog", "كلب", "🐶"], ["E", "ee", "egg", "بيضة", "🥚"], ["F", "eff", "fish", "سمكة", "🐟"], ["G", "gee", "goat", "ماعز", "🐐"], ["H", "aitch", "hat", "قبعة", "👒"], ["I", "eye", "ice cream", "بوظة", "🍦"], ["J", "jay", "juice", "عصير", "🧃"], ["K", "kay", "kite", "طائرة ورقية", "🪁"], ["L", "el", "lion", "أسد", "🦁"], ["M", "em", "moon", "قمر", "🌙"], ["N", "en", "nose", "أنف", "👃"], ["O", "oh", "orange", "برتقالة", "🍊"], ["P", "pee", "pig", "خنزير", "🐷"], ["Q", "cue", "queen", "ملكة", "👸"], ["R", "ar", "rabbit", "أرنب", "🐰"], ["S", "ess", "sun", "شمس", "☀️"], ["T", "tee", "tree", "شجرة", "🌳"], ["U", "you", "umbrella", "مظلة", "☂️"], ["V", "vee", "van", "سيارة فان", "🚐"], ["W", "double you", "watch", "ساعة", "⌚"], ["X", "ex", "box", "صندوق", "📦"], ["Y", "why", "yo-yo", "يويو", "🪀"], ["Z", "zee", "zebra", "حمار وحشي", "🦓"]];
const lname=c=>'en:letter-'+c;
window.abcHome=function(){hStop();hLoad();
 show(`<div class="top"><button class="sp" onclick="en()">›</button><h3>الحروف الإنجليزية</h3><span></span></div>
 <div class="en-hero"><div class="en-av">🔤</div><div class="bub" dir="ltr">Letters A-Z</div></div>
 <p class="sub">اضغط على حرف: نسمع اسمه وكلمة تبدأ به.</p>
 <div dir="ltr" style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px">${LET.map((l,i)=>`<button class="ch" aria-label="${l[0]}" style="height:62px;font-size:26px;font-weight:800" onclick="abcLearn(${i})">${l[0]}${l[0].toLowerCase()}</button>`).join('')}</div>
 <div class="spacer"></div><button class="btn" onclick="abcMatch()">🔗 نوصّل الصغير بالكبير</button><button class="btn alt" onclick="abcPlay()">👂 نلعب بالحروف</button>
 <p class="small" style="text-align:center">نسمع أولًا، بدون وقت وبدون خسارة. الصوت مولّد بالحاسوب.</p>`);
 hLoad(()=>hSay([ar('الحروف')]))};
window.abcLearn=function(i){const l=LET[i];hLoad(()=>hSay([lname(l[0]),'en:'+l[2]]));
 show(`<div class="top"><button class="sp" onclick="abcHome()">›</button><h3>الحروف</h3><span class="num">${i+1}/26</span></div>
 <div dir="ltr" style="text-align:center;font-size:120px;font-weight:800;color:#2563eb;line-height:1.1;margin-top:6px">${l[0]}${l[0].toLowerCase()}</div>
 <div class="en-pic" style="height:110px;font-size:90px">${l[4]}</div>
 <div class="en-word">${l[2]}</div><div class="en-ar">${l[3]}</div>
 <button class="en-spk" onclick="hSay([lname('${l[0]}'),'en:${l[2]}'])">🔊</button>
 <button class="btn" onclick="${i<25?`abcLearn(${i+1})`:'abcPlay()'}">${i<25?'التالي':'هيا نلعب'}</button>`)};
let AQ=null;
window.abcPlay=function(){hStop();const pool=sh(LET.map((x,i)=>i));AQ={list:pool.slice(0,8),i:0,first:0,tries:0};hLoad(()=>abcQ())};
function abcQ(){const z=AQ;if(z.i>=z.list.length){save();try{fanfare();confetti()}catch(e){}
 show(`<div class="spacer"></div><div class="en-pic">🔤</div><h2 style="text-align:center">أنهيتَ الجولة! أحسنت!</h2><div class="en-prog">${'⭐'.repeat(z.list.length)}</div><div class="spacer"></div><button class="btn" onclick="abcPlay()">لعبة جديدة</button><button class="btn alt" onclick="abcHome()">الحروف</button>`);
 hSay([ar('أنهيتَ الجولة! أحسنت!')]);return}
 const l=LET[z.list[z.i]],mode=z.i%2;z.tries=0;
 const opts=sh([l,...sh(LET.filter(x=>x[0]!==l[0])).slice(0,2)]);
 const prog='⭐'.repeat(z.i)+'☆'.repeat(z.list.length-z.i);
 const prompt=mode===0?'اسمع ثم اختر الحرف':'اختر الحرف الكبير المناسب';
 AQ.cur=l;AQ.mode=mode;
 show(`<div class="top"><button class="sp" onclick="abcHome()">›</button><h3>الحروف</h3><span></span></div><div class="en-prog">${prog}</div>
 <div class="say" style="text-align:center">${prompt}</div>
 ${mode===0?`<button class="en-spk" onclick="abcSay()">🔊</button>`:`<div dir="ltr" style="text-align:center;font-size:96px;font-weight:800;color:#2563eb;line-height:1.1">${l[0].toLowerCase()}</div>`}
 <div dir="ltr" class="en-grid" style="grid-template-columns:repeat(3,1fr)">${opts.map(o=>`<button class="en-opt abcOpt" data-w="${o[0]}" style="font-size:64px" onclick="abcAns(this,'${o[0]}')">${o[0]}</button>`).join('')}</div>`);
 hSay(mode===0?[ar(prompt),lname(l[0])]:[ar(prompt)])}
window.abcSay=function(){if(AQ&&AQ.cur)hSay([lname(AQ.cur[0])])};
window.abcAns=function(btn,c){const z=AQ;if(!z)return;const l=z.cur;
 if(c===l[0]){btn.classList.add('ok');good();if(z.tries===0)z.first++;document.querySelectorAll('.abcOpt').forEach(b=>b.style.pointerEvents='none');
  hSay([ar(pick(['أحسنت!','ممتاز!','رائع!'],1)[0]),lname(l[0])]);z.i++;setTimeout(abcQ,1800)}
 else{btn.classList.add('no');bad();z.tries++;
  if(z.tries>=2){const c2=document.querySelector('.abcOpt[data-w="'+l[0]+'"]');if(c2)c2.classList.add('ok');document.querySelectorAll('.abcOpt').forEach(b=>b.style.pointerEvents='none');hSay([ar('هذا هو الصحيح'),lname(l[0])]);z.i++;setTimeout(abcQ,2300)}
  else hSay([ar('حاول مرة ثانية')])}};

// ===== توصيل الحرف الصغير بالكبير (نضغط على حرف ثم على ما يقابله، بالاتجاهين) =====
let MQ=null,MSEL=null;
window.abcMatch=function(){hStop();const pool=sh(LET.map((x,i)=>i));MQ={rounds:[pool.slice(0,5),pool.slice(5,10),pool.slice(10,15)],r:0,miss:0};hLoad(()=>abcMRound())};
function abcMRound(){const z=MQ;MSEL=null;
 if(z.r>=z.rounds.length){save();try{fanfare();confetti()}catch(e){}
  show(`<div class="spacer"></div><div class="en-pic">🔗</div><h2 style="text-align:center">أحسنت! وصّلتَ كل الحروف!</h2><div class="en-prog">${'⭐'.repeat(z.rounds.length)}</div><div class="spacer"></div><button class="btn" onclick="abcMatch()">لعبة جديدة</button><button class="btn alt" onclick="abcHome()">الحروف</button>`);
  hSay([ar('أحسنت! وصّلتَ كل الحروف!')]);return}
 const ids=z.rounds[z.r],sm=sh(ids.slice()),cp=sh(ids.slice());z.left=ids.length;
 const prog='⭐'.repeat(z.r)+'☆'.repeat(z.rounds.length-z.r);
 const cell=(k,i)=>`<button class="en-opt mt" data-k="${k}" data-i="${i}" style="min-height:84px;font-size:52px;width:100%" onclick="abcMTap(this)">${k==='s'?LET[i][0].toLowerCase():LET[i][0]}</button>`;
 show(`<div class="top"><button class="sp" onclick="abcHome()">›</button><h3>نوصّل الحروف</h3><span></span></div><div class="en-prog">${prog}</div>
 <div class="say" style="text-align:center">اضغط حرفًا صغيرًا ثم الحرف الكبير الذي يشبهه (أو العكس)</div>
 <div dir="ltr" style="display:grid;grid-template-columns:1fr 1fr;gap:10px 22px;margin-top:6px"><div style="display:grid;gap:10px">${sm.map(i=>cell('s',i)).join('')}</div><div style="display:grid;gap:10px">${cp.map(i=>cell('c',i)).join('')}</div></div>`);
 hSay([ar('اضغط حرفًا صغيرًا ثم الحرف الكبير الذي يشبهه')])}
window.abcMTap=function(b){if(!MQ||b.classList.contains('done'))return;
 if(!MSEL){MSEL=b;b.style.borderColor='#2563eb';b.style.background='#e0ecff';hSay([lname(LET[+b.dataset.i][0])]);return}
 if(MSEL===b){b.style.borderColor='';b.style.background='';MSEL=null;return}
 if(MSEL.dataset.k===b.dataset.k){MSEL.style.borderColor='';MSEL.style.background='';MSEL=b;b.style.borderColor='#2563eb';b.style.background='#e0ecff';hSay([lname(LET[+b.dataset.i][0])]);return}
 const a=MSEL;MSEL=null;
 if(a.dataset.i===b.dataset.i){[a,b].forEach(x=>{x.style.borderColor='';x.style.background='';x.classList.add('ok','done');x.style.pointerEvents='none';x.style.background='#d9f7e7'});good();hSay([lname(LET[+b.dataset.i][0])]);MQ.left--;
  if(MQ.left<=0){MQ.r++;setTimeout(abcMRound,1700)}}
 else{bad();[a,b].forEach(x=>{x.style.borderColor='';x.style.background='';x.classList.remove('no');void x.offsetWidth;x.classList.add('no');setTimeout(()=>{x.classList.remove('no');x.style.opacity='';x.style.pointerEvents=''},700)});hSay([ar('حاول مرة ثانية')])}};
// بطاقة الحروف في قائمة المواضيع
const _en=window.en;
window.en=function(){_en.apply(this,arguments);
 const first=document.querySelector('.en-w');
 if(first)first.insertAdjacentHTML('beforebegin',`<button class="en-w" style="background:linear-gradient(135deg,#ef4444,#f59e0b)" onclick="abcHome()"><span class="e">🔤</span><span><b>الحروف</b><small dir="ltr">Letters A-Z</small></span><span class="st">A a</span></button>`)};

})();
