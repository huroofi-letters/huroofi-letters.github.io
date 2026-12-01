/* ===== العبرية للصف الأول: كلمات منطوقة، نسمع ثم نختار (قسم منفصل عن العربية) ===== */
(function(){
const WORLDS=[{"id": "body", "he": "הגוף שלי", "ar": "جسمي", "emoji": "🧍", "words": [["אוזן", "أذن", "👂"], ["עין", "عين", "👁️"], ["אף", "أنف", "👃"], ["פה", "فم", "👄"], ["שן", "سن", "🦷"], ["לשון", "لسان", "👅"], ["יד", "يد", "✋"], ["רגל", "رجل", "🦶"], ["אצבע", "إصبع", "☝️"]]}, {"id": "family", "he": "המשפחה", "ar": "العائلة", "emoji": "👪", "words": [["אבא", "أب", "👨"], ["אמא", "أم", "👩"], ["ילד", "ولد", "👦"], ["ילדה", "بنت", "👧"], ["תינוק", "طفل رضيع", "👶"], ["סבא", "جد", "👴"], ["סבתא", "جدة", "👵"]]}, {"id": "school", "he": "בית הספר", "ar": "المدرسة", "emoji": "🏫", "words": [["כיתה", "صف", "🏫"], ["ספר", "كتاب", "📖"], ["עפרון", "قلم رصاص", "✏️"], ["מחברת", "دفتر", "📓"], ["סרגל", "مسطرة", "📏"], ["ילקוט", "حقيبة", "🎒"], ["כיסא", "كرسي", "🪑"], ["דלת", "باب", "🚪"], ["חלון", "شباك", "🪟"], ["מורה", "معلمة", "👩‍🏫"]]}, {"id": "food", "he": "אוכל", "ar": "الطعام", "emoji": "🍎", "words": [["לחם", "خبز", "🍞"], ["חלב", "حليب", "🥛"], ["גבינה", "جبنة", "🧀"], ["ביצה", "بيضة", "🥚"], ["תפוח", "تفاحة", "🍎"], ["בננה", "موز", "🍌"], ["תפוז", "برتقال", "🍊"], ["עגבניה", "بندورة", "🍅"], ["מלפפון", "خيار", "🥒"], ["אבטיח", "بطيخ", "🍉"], ["תות", "فراولة", "🍓"], ["גלידה", "بوظة", "🍦"], ["פיצה", "بيتزا", "🍕"], ["עוגה", "كعكة", "🍰"], ["פלאפל", "فلافل", "🧆"]]}, {"id": "animals", "he": "בעלי חיים", "ar": "الحيوانات", "emoji": "🐶", "words": [["חתול", "قطة", "🐱"], ["כלב", "كلب", "🐶"], ["ארנב", "أرنب", "🐰"], ["דג", "سمكة", "🐟"], ["סוס", "حصان", "🐴"], ["פרה", "بقرة", "🐮"], ["כבשה", "خروف", "🐑"], ["תרנגולת", "دجاجة", "🐔"], ["אריה", "أسد", "🦁"], ["פיל", "فيل", "🐘"], ["קוף", "قرد", "🐒"], ["דב", "دب", "🐻"], ["נחש", "ثعبان", "🐍"], ["צפרדע", "ضفدع", "🐸"], ["צב", "سلحفاة", "🐢"], ["ג'ירפה", "زرافة", "🦒"], ["ציפור", "عصفور", "🐦"], ["פרפר", "فراشة", "🦋"], ["דבורה", "نحلة", "🐝"], ["נמלה", "نملة", "🐜"]]}, {"id": "colors", "he": "צבעים", "ar": "الألوان", "emoji": "🎨", "words": [["אדום", "أحمر", "#e53935"], ["צהוב", "أصفر", "#fdd835"], ["ירוק", "أخضر", "#43a047"], ["כחול", "أزرق", "#1e63d6"], ["שחור", "أسود", "#212121"], ["לבן", "أبيض", "#ffffff"], ["כתום", "برتقالي", "#fb8c00"], ["ורוד", "وردي", "#f48fb1"], ["תכלת", "سماوي", "#4fc3f7"], ["אפור", "رمادي", "#9e9e9e"], ["חום", "بني", "#8d5a2b"], ["סגול", "بنفسجي", "#8e44ad"]]}, {"id": "shapes", "he": "צורות", "ar": "أشكال", "emoji": "🔷", "words": [["עיגול", "دائرة", "<svg viewBox=\"0 0 100 100\" style=\"width:1em;height:1em;display:block\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"5\"><circle cx=\"50\" cy=\"50\" r=\"42\"/></svg>"], ["ריבוע", "مربع", "<svg viewBox=\"0 0 100 100\" style=\"width:1em;height:1em;display:block\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"5\"><rect x=\"10\" y=\"10\" width=\"80\" height=\"80\"/></svg>"], ["משולש", "مثلث", "<svg viewBox=\"0 0 100 100\" style=\"width:1em;height:1em;display:block\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"5\"><polygon points=\"50,8 94,90 6,90\"/></svg>"], ["מלבן", "مستطيل", "<svg viewBox=\"0 0 100 100\" style=\"width:1em;height:1em;display:block\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"5\"><rect x=\"4\" y=\"25\" width=\"92\" height=\"50\"/></svg>"], ["כוכב", "نجمة", "<svg viewBox=\"0 0 100 100\" style=\"width:1em;height:1em;display:block\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"5\"><polygon points=\"50,6 62,38 96,38 68,58 78,92 50,72 22,92 32,58 4,38 38,38\"/></svg>"], ["לב", "قلب", "<svg viewBox=\"0 0 100 100\" style=\"width:1em;height:1em;display:block\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"5\"><path d=\"M50 90 C10 58 6 28 28 18 C40 13 48 20 50 28 C52 20 60 13 72 18 C94 28 90 58 50 90Z\"/></svg>"], ["אליפסה", "بيضاوي", "<svg viewBox=\"0 0 100 100\" style=\"width:1em;height:1em;display:block\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"5\"><ellipse cx=\"50\" cy=\"50\" rx=\"46\" ry=\"30\"/></svg>"]]}, {"id": "lines", "he": "קווים", "ar": "الخطوط", "emoji": "📏", "words": [["קו ישר", "خط مستقيم", "<svg viewBox=\"0 0 120 120\" style=\"width:1em;height:1em;display:block\" fill=\"none\" stroke=\"#1e3a8a\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M16 88 104 34\"/></svg>"], ["קו אנכי", "خط عمودي", "<svg viewBox=\"0 0 120 120\" style=\"width:1em;height:1em;display:block\" fill=\"none\" stroke=\"#1e3a8a\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M60 10v100\"/></svg>"], ["קו אופקי", "خط أفقي", "<svg viewBox=\"0 0 120 120\" style=\"width:1em;height:1em;display:block\" fill=\"none\" stroke=\"#1e3a8a\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 60h100\"/></svg>"], ["קו עקום", "خط منحني", "<svg viewBox=\"0 0 120 120\" style=\"width:1em;height:1em;display:block\" fill=\"none\" stroke=\"#1e3a8a\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 84C30 20 50 20 60 60S90 100 110 36\"/></svg>"], ["קו שבור", "خط منكسر", "<svg viewBox=\"0 0 120 120\" style=\"width:1em;height:1em;display:block\" fill=\"none\" stroke=\"#1e3a8a\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 88 36 32 62 88 88 32 110 70\"/></svg>"]]}, {"id": "numbers", "he": "מספרים", "ar": "الأرقام", "emoji": "🔢", "words": [["אחד", "واحد", "1"], ["שניים", "اثنان", "2"], ["שלושה", "ثلاثة", "3"], ["ארבעה", "أربعة", "4"], ["חמישה", "خمسة", "5"], ["שישה", "ستة", "6"], ["שבעה", "سبعة", "7"], ["שמונה", "ثمانية", "8"], ["תשעה", "تسعة", "9"], ["עשרה", "عشرة", "10"], ["אחד עשר", "أحد عشر", "11"], ["שנים עשר", "اثنا عشر", "12"], ["שלושה עשר", "ثلاثة عشر", "13"], ["ארבעה עשר", "أربعة عشر", "14"], ["חמישה עשר", "خمسة عشر", "15"], ["שישה עשר", "ستة عشر", "16"], ["שבעה עשר", "سبعة عشر", "17"], ["שמונה עשר", "ثمانية عشر", "18"], ["תשעה עשר", "تسعة عشر", "19"], ["עשרים", "عشرون", "20"]]}, {"id": "days", "he": "ימות השבוע", "ar": "أيام الأسبوع", "emoji": "🌅", "words": [["יום ראשון", "الأحد", "الأحد"], ["יום שני", "الاثنين", "الاثنين"], ["יום שלישי", "الثلاثاء", "الثلاثاء"], ["יום רביעי", "الأربعاء", "الأربعاء"], ["יום חמישי", "الخميس", "الخميس"], ["יום שישי", "الجمعة", "الجمعة"], ["שבת", "السبت", "السبت"]]}];
window.HEB_WORLDS=WORLDS;
const st=document.createElement('style');st.textContent=`
.he-hero{display:flex;align-items:center;gap:10px;margin:4px 0 8px}
.he-hero .bub{flex:1;background:#fff;border:2px solid var(--line);border-radius:22px;padding:10px 14px;font-weight:700;font-size:18px;box-shadow:0 5px 14px rgba(43,58,85,.08)}
.he-av{font-size:58px;line-height:1;animation:bob 2.4s ease-in-out infinite}
.he-w{display:flex;align-items:center;gap:12px;width:100%;border:0;border-radius:24px;padding:12px 14px;margin:10px 0;font:inherit;color:#fff;cursor:pointer;text-align:right;box-shadow:0 6px 0 rgba(0,0,0,.16)}
.he-w:active{transform:translateY(3px)}
.he-w .e{font-size:42px}.he-w b{display:block;font-size:20px}.he-w small{display:block;opacity:.95;font-size:13.5px}
.he-w .st{margin-inline-start:auto;font-size:14px;white-space:nowrap}
.he-grid{display:grid;gap:12px;margin:12px 0}
.he-opt{border:4px solid #fff;border-radius:26px;min-height:112px;font:inherit;font-size:64px;font-weight:800;color:var(--ink);cursor:pointer;display:flex;align-items:center;justify-content:center;background:#fff;box-shadow:0 7px 0 rgba(43,58,85,.16)}
.he-opt:active{transform:translateY(4px)}
.he-opt.ok{border-color:#19b36b;animation:jump .5s}.he-opt.no{border-color:#ee5d5d;animation:sh .35s;opacity:.5;pointer-events:none}
.he-patch{display:block;width:78px;height:78px;border-radius:22px;border:3px solid rgba(0,0,0,.12)}
.he-spk{display:block;margin:6px auto 8px;width:104px;height:104px;border-radius:50%;border:0;font-size:50px;background:linear-gradient(135deg,#38bdf8,#6366f1);box-shadow:0 7px 0 #3730a355;cursor:pointer;animation:bob 1.8s ease-in-out infinite}
.he-pic{display:flex;justify-content:center;align-items:center;font-size:130px;height:170px;line-height:1}
.he-pic .he-patch{width:140px;height:140px}
.he-word{text-align:center;direction:rtl;font-size:40px;font-weight:800;color:#2563eb;margin:2px 0}
.he-ar{text-align:center;font-size:24px;font-weight:700;margin:2px 0 8px}
.he-prog{text-align:center;font-size:20px;letter-spacing:2px;margin:6px 0}
`;document.head.appendChild(st);
const KEY='huroofi_he_v1';
let H={known:{},lv:{},stk:[]};
try{const j=JSON.parse(localStorage.getItem(KEY)||'null');if(j&&typeof j==='object')H=Object.assign(H,j)}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(H))}catch(e){}};
let HEA=null,hLoading=false,hTok=0,hCur=null;
function hLoad(cb){if(HEA)return cb&&cb();if(hLoading){setTimeout(()=>hLoad(cb),400);return}hLoading=true;Promise.all([fetch('1-he-audio.json').then(r=>r.json()),fetch('4-he-days.json').then(r=>r.json()).catch(()=>({})),fetch('5-5-he-more.json').then(r=>r.json()).catch(()=>({})),fetch('2-lines-audio.json').then(r=>r.json()).catch(()=>({}))]).then(([j,d,e,f])=>{HEA=Object.assign(j,d,e,f);hLoading=false;cb&&cb()}).catch(()=>{hLoading=false;HEA={};cb&&cb()})}
function hStop(){hTok++;try{hCur&&hCur.pause()}catch(e){}if('speechSynthesis' in window)speechSynthesis.cancel()}
// يشغّل مقاطع صوتية مولّدة فقط (عبرية وعربية). لا نستخدم صوت الجهاز للعبرية أبدًا.
function hSay(items){hStop();const tok=hTok;const list=(Array.isArray(items)?items:[items]).filter(Boolean);
 const run=i=>{if(tok!==hTok)return;if(i>=list.length){try{duck(.07)}catch(e){}return}try{duck(.03)}catch(e){}
  const k=list[i];const src=HEA&&HEA[k];if(!src){setTimeout(()=>run(i+1),50);return}
  const a=new Audio(src);hCur=a;a.onended=()=>setTimeout(()=>run(i+1),320);a.onerror=()=>run(i+1);const p=a.play();if(p&&p.catch)p.catch(()=>run(i+1))};
 run(0)}
const hw=h=>'he:'+h,ar=t=>'ar:'+t;
const wl=w=>WORLDS.find(x=>x.id===w);
const isPatch=w=>w==='colors',isNum=w=>w==='numbers',isDay=w=>w==='days';
const pic=(w,e,big)=>isDay(w)?`<span style="font-size:${big?56:25}px;font-weight:800;line-height:1.2">${e}</span>`:isPatch(w)?`<span class="he-patch" style="background:${e}"></span>`:(isNum(w)?`<span style="font-size:${big?110:60}px;font-weight:800">${e}</span>`:e);
const stars=w=>{const x=wl(w);const n=x.words.filter(t=>(H.known[t[0]]||0)>=2).length;return n+'/'+x.words.length};
const COL=['linear-gradient(135deg,#38bdf8,#6366f1)','linear-gradient(135deg,#f472b6,#fb923c)','linear-gradient(135deg,#14b8a6,#84cc16)','linear-gradient(135deg,#f59e0b,#ef4444)','linear-gradient(135deg,#8b5cf6,#ec4899)','linear-gradient(135deg,#0ea5e9,#22c55e)','linear-gradient(135deg,#6366f1,#14b8a6)'];
window.he=function(){hStop();hLoad();
 show(`<div class="top"><button class="sp" onclick="home()">›</button><h3>العبرية للصف الأول</h3><span></span></div>
 <div class="he-hero"><div class="he-av">🦉</div><div class="bub">נשמע ונבחר! نسمع الكلمة بالعبرية ونختار الصورة.</div></div>
 ${WORLDS.map((w,i)=>`<button class="he-w" style="background:${COL[i%COL.length]}" onclick="heWorld('${w.id}')"><span class="e">${w.emoji}</span><span><b>${w.ar}</b><small dir="rtl">${w.he}</small></span><span class="st">⭐ ${stars(w.id)}</span></button>`).join('')}
 <p class="small" style="text-align:center">بدون وقت وبدون خسارة. الكلمات من مواضيع برنامج وزارة التربية للصف الأول (كلام واستماع). الصوت مولّد بالحاسوب.</p>`)};
window.heWorld=function(id){hStop();const w=wl(id);
 show(`<div class="top"><button class="sp" onclick="he()">›</button><h3>${w.ar}</h3><span></span></div>
 <div class="he-hero"><div class="he-av">${w.emoji}</div><div class="bub" dir="rtl">${w.he}</div></div>
 <button class="btn" onclick="heLearn('${id}',0)">🔊 نتعلّم الكلمات</button>
 <button class="btn alt" onclick="hePlay('${id}')">👂 اسمع واختر</button>
 <p class="small" style="text-align:center">الكلمات: ${stars(id)} صارت معروفة</p>`);
 hLoad(()=>hSay([ar(w.ar)]))};
window.heLearn=function(id,i){const w=wl(id),t=w.words[i];hLoad(()=>hSay([hw(t[0]),ar(t[1]),hw(t[0])]));
 const last=i+1>=w.words.length;
 show(`<div class="top"><button class="sp" onclick="heWorld('${id}')">›</button><h3>${w.ar}</h3><span class="num">${i+1}/${w.words.length}</span></div>
 <div class="he-pic">${pic(id,t[2],true)}</div>
 <div class="he-word">${t[0]}</div><div class="he-ar">${t[1]}</div>
 <button class="he-spk" onclick="heAgain('${id}',${i})">🔊</button>
 <button class="btn" onclick="${last?`hePlay('${id}')`:`heLearn('${id}',${i+1})`}">${last?'هيا نلعب':'التالي'}</button>`)};
window.heAgain=function(id,i){const t=wl(id).words[i];hSay([hw(t[0])])};
let R=null;
window.hePlay=function(id){hStop();const w=wl(id);const lv=H.lv[id]||1;
 const pool=w.words.slice();
 // الكلمات الأقل تعلّمًا أولًا
 const order=pool.map(t=>[(H.known[t[0]]||0)+Math.random()*1.5,t]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
 const n=Math.min(8,pool.length);
 R={id,lv,list:order.slice(0,n),i:0,first:0,miss:0,wrong:0};
 hLoad(()=>heQ())};
function heQ(){const w=wl(R.id);if(R.i>=R.list.length)return heDone();
 const t=R.list[R.i];const k=R.lv>=2?4:3;
 const others=sh(w.words.filter(x=>x[0]!==t[0])).slice(0,k-1);
 const opts=sh([t,...others]);R.cur=t;R.tries=0;
 const prompt=isPatch(R.id)?'اسمع ثم اختر اللون':isNum(R.id)?'اسمع ثم اختر الرقم':isDay(R.id)?'اسمع ثم اختر اليوم':'اسمع ثم اختر الصورة';
 const prog='⭐'.repeat(R.i)+'☆'.repeat(R.list.length-R.i);
 show(`<div class="top"><button class="sp" onclick="heWorld('${R.id}')">›</button><h3>${w.ar}</h3><span></span></div>
 <div class="he-prog">${prog}</div>
 <div class="say" style="text-align:center">${prompt}</div>
 <button class="he-spk" onclick="heSayCur()">🔊</button>
 <div class="he-grid" style="grid-template-columns:repeat(${k>3?2:3},1fr)">${opts.map(o=>`<button class="he-opt" data-w="${o[0]}" onclick="heAns(this,'${o[0].replace(/'/g,"\\'")}')">${pic(R.id,o[2],false)}</button>`).join('')}</div>`);
 hSay([ar(prompt),hw(t[0])])}
window.heR=()=>R;
window.heSayCur=function(){if(R&&R.cur)hSay([hw(R.cur[0])])};
window.heAns=function(btn,word){if(!R)return;const t=R.cur;
 if(word===t[0]){btn.classList.add('ok');good();H.known[word]=(H.known[word]||0)+(R.tries===0?1:.5);if(R.tries===0)R.first++;save();
  document.querySelectorAll('.he-opt').forEach(b=>b.style.pointerEvents='none');
  hSay([ar(pick(['أحسنت!','ممتاز!','رائع!'],1)[0]),hw(t[0])]);R.i++;setTimeout(heQ,1800)}
 else{btn.classList.add('no');bad();R.tries++;R.miss++;
  if(R.tries>=2){const c=document.querySelector(`.he-opt[data-w="${t[0]}"]`);if(c)c.classList.add('ok');document.querySelectorAll('.he-opt').forEach(b=>b.style.pointerEvents='none');hSay([ar('هذا هو الصحيح'),hw(t[0])]);R.i++;setTimeout(heQ,2300)}
  else hSay([ar('حاول مرة ثانية'),hw(t[0])])}};
function heDone(){const w=wl(R.id);const good8=R.first>=Math.ceil(R.list.length*.85);let up=false;
 if(good8&&(H.lv[R.id]||1)<2){H.lv[R.id]=2;up=true}
 const stk=w.emoji;if(R.first>=Math.ceil(R.list.length*.6)&&!H.stk.includes(R.id)){H.stk.push(R.id)}
 save();try{fanfare();confetti()}catch(e){}
 show(`<div class="spacer"></div><div class="he-pic">${w.emoji}</div><h2 style="text-align:center">أنهيتَ الجولة! أحسنت!</h2>
 <div class="he-prog">${'⭐'.repeat(R.list.length)}</div>
 ${up?'<p class="sub" style="text-align:center">مستوى جديد! أنت بطل!</p>':''}
 ${H.stk.includes(R.id)?`<p class="sub" style="text-align:center">ملصقك: ${stk}</p>`:''}
 <div class="spacer"></div><button class="btn" onclick="hePlay('${R.id}')">لعبة جديدة</button><button class="btn alt" onclick="he()">المواضيع</button>`);
 hSay([ar('أنهيتَ الجولة! أحسنت!')].concat(up?[ar('مستوى جديد! أنت بطل!')]:[]))}
})();
