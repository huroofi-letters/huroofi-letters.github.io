/* Original teacher-led formative assessment; independent of the published RAMA items. */
document.addEventListener('DOMContentLoaded', () => {
  const oldHome = window.rtHome;
  const official = 'https://rama.gov.il/tools/mivdak-reading-arab-grade1';
  const item = (prompt,key='') => ({prompt,key});
  const stageLabels = ['الصوت والحرف','قراءة المقاطع','قراءة الكلمات وكتابتها','النص والفهم'];
  const textRead = 'ذَهَبَتْ رِيمُ إِلَى حَدِيقَةِ الْمَدْرَسَةِ. رَأَتْ عُصْفُورًا قُرْبَ الشَّجَرَةِ. وَضَعَتْ مَاءً فِي إِنَاءٍ صَغِيرٍ، ثُمَّ جَلَسَتْ تُرَاقِبُهُ.';
  const textUnderstand = 'صَنَعَ مَازِنٌ قَارِبًا مِنْ وَرَقٍ. وَضَعَهُ فِي حَوْضِ الْمَاءِ. تَبَلَّلَ الْوَرَقُ وَغَرِقَ الْقَارِبُ. صَنَعَ مَازِنٌ قَارِبًا آخَرَ مِنْ قِطْعَةِ فِلِّينٍ، فَبَقِيَ فَوْقَ الْمَاءِ.';
  const textListen = 'قَبْلَ الْخُرُوجِ، نَظَرَتْ سَلْمَى مِنَ النَّافِذَةِ. رَأَتِ الْمَطَرَ، فَأَخَذَتْ مِظَلَّتَهَا. فِي الطَّرِيقِ رَأَتْ صَدِيقَتَهَا هُدَى بِلَا مِظَلَّةٍ، فَدَعَتْهَا لِتَمْشِيَ مَعَهَا.';
  const tasks = [
    {stage:0,title:'الوعي الصوتي',aud:'teacher',note:'فرديّ وشفهيّ. اقرأ السؤال من غير عرض الكلمة. مثال غير محسوب: «مَا الصَّوْتُ الْأَوَّلُ فِي سَمَكْ؟» الجواب صوت س، لا اسم الحرف «سِين». قِفْ على آخر الكلمة بلا حركة إعراب. لا تلمّح للإجابة.',items:[item('مَا الصَّوْتُ الْأَوَّلُ فِي تُوتْ؟','ت'),item('مَا الصَّوْتُ الْأَخِيرُ فِي حُوتْ؟','ت'),item('صَفِّقْ مَعَ كُلِّ مَقْطَعٍ فِي كِتَابْ.','كِ / تَابْ'),item('اِجْمَعِ الْمَقْطَعَيْنِ: قَ / مَرْ.','قَمَرْ'),item('قُلْ «كِتَابْ» مِنْ دُونِ الْمَقْطَعِ «كِ».','تَابْ'),item('قُلْ «لَيْمُونْ» مِنْ دُونِ الْمَقْطَعِ «لَيْ».','مُونْ')]},
    {stage:0,title:'معرفة صوت الحرف',timed:true,note:'فرديّ. اعرض بطاقة واحدة في كل مرة. اطلب صوت الحرف لا اسمه، ومن دون إضافة فتحة أو ضمّة أو كسرة. مثال بحرف خارج القائمة: صوت «ه» لا اسمه «هَاء». اختر الحروف التي سبق تدريسها؛ سجّل «غير مفحوص» للباقي.',items:['م','ب','ل','ت','س','ر','ف','ن','د','ك','ج','ح','ز','ق','ش','ع'].map(x=>item(x))},
    {stage:1,title:'قراءة مقاطع',timed:true,note:'فرديّ. اطلب قراءة المقطع كاملًا. ابدأ بعد مثال غير محسوب، من دون قراءة المقاطع للتلميذ.',items:['مَ','بِ','تُ','لَا','سِي','نُو','بَلْ','مِنْ','رُحْ','قُو','جَا','فِي'].map(x=>item(x))},
    {stage:2,title:'قراءة كلمات مألوفة',timed:true,note:'فرديّ. اطلب قراءة الكلمة كاملة من دون صور أو صوت. تُقرأ الكلمات المفردة بالوقف: بلا حركة إعراب على الآخر، مع إبقاء الشدّة حيث كُتبت. سجّل ما قاله التلميذ على ورقة منفصلة عند الحاجة.',items:['نَجْمَة','مِفْتَاح','بُرْتُقَال','سَحَاب','مَدْرَسَة','أَسَد','كُرْسِيّ','طَبَق','صَنْدُوق','جِسْر'].map(x=>item(x))},
    {stage:2,title:'قراءة كلمات غير حقيقية',timed:true,note:'فرديّ. وضّح أن المقاطع التالية تؤلّف كلمات مخترعة. اطلب قراءتها كما كُتبت، مع الوقف على آخرها، لا البحث عن معناها.',items:['بُومِت','تِيفَس','مَسُوب','فَتُول','سُورِب','لَكِيم','دُولَس','كَتُومِف'].map(x=>item(x))},
    {stage:2,title:'كتابة كلمات من الإملاء',aud:'teacher',note:'فرديّ أو صفّيّ على ورقة. اقرأ الكلمة مرّتين من غير عرضها: للاستماع أولًا ثم للكتابة. قِفْ على آخر الكلمة بلا حركة إعراب. في الوقف على التاء المربوطة تُنطَق هاءً ساكنة وتبقى «ة» في الكتابة. دوّن التقييم بعد مراجعة الورقة.',items:['جَبَل','دَفْتَر','شُبَّاك','سَفِينَة','مَطَر','عُصْفُور','قُبَّعَة','مَدِينَة'].map(x=>item(x))},
    {stage:3,title:'قراءة نصّ جهرًا',text:textRead,timed:true,list:true,unit:'كلمة',note:'فرديّ. اعرض النص للتلميذ، وابدأ الوقت عند أول كلمة. بعد القراءة، سجّل الكلمات التي نطقها كما كُتبت، واقبل الوقف الصحيح عند علامات الترقيم. لا تُحسَب حركة الإعراب المحذوفة عند الوقف خطأً.',items:textRead.replace(/[.،]/g,'').split(' ').map(x=>item(x))},
    {stage:3,title:'فهم المقروء',text:textUnderstand,note:'فرديّ أو صفّيّ. يقرأ التلميذ النص بنفسه ثم يجيب. لا تقرأ النص له في هذه المهمة. اقبل الإجابة التي تؤدي المعنى.',items:[item('مِمَّ صَنَعَ مَازِنٌ قَارِبَهُ الْأَوَّلَ؟','مِنَ الْوَرَقِ'),item('أَيْنَ وَضَعَ الْقَارِبَ؟','فِي حَوْضِ الْمَاءِ'),item('مَاذَا حَدَثَ بَعْدَ أَنْ تَبَلَّلَ الْوَرَقُ؟','غَرِقَ الْقَارِبُ'),item('أَيُّ الْقَارِبَيْنِ بَقِيَ فَوْقَ الْمَاءِ؟','الْقَارِبُ الْمَصْنُوعُ مِنَ الْفِلِّينِ')]},
    {stage:3,title:'فهم المسموع',text:textListen,aud:'teacher',note:'فرديّ. اقرأ النص بصوتك بالفصحى كما هو مشكول، مع الوقف عند علامات الترقيم، من غير عرضه. ثم اقرأ الأسئلة واحدًا واحدًا. اقبل الإجابة التي تؤدّي المعنى.',items:[item('مَاذَا رَأَتْ سَلْمَى مِنَ النَّافِذَةِ؟','الْمَطَرَ'),item('مَاذَا أَخَذَتْ مَعَهَا؟','مِظَلَّتَهَا'),item('مَنْ رَأَتْ فِي الطَّرِيقِ؟','صَدِيقَتَهَا هُدَى'),item('لِمَاذَا دَعَتْ سَلْمَى صَدِيقَتَهَا لِتَمْشِيَ مَعَهَا؟','لِأَنَّ هُدَى لَمْ تَكُنْ مَعَهَا مِظَلَّةٌ') ]}
  ];
  const state = tasks.map(t=>({marks:t.items.map(()=>null), elapsed:0, start:null, at:0}));
  let tick;
  const clock = j => state[j].elapsed+(state[j].start===null?0:performance.now()-state[j].start);
  const seconds = ms => Math.floor(ms/1000);
  const time = ms => `${Math.floor(seconds(ms)/60)}:${String(seconds(ms)%60).padStart(2,'0')}`;
  const top = (title,label='رجوع') => `<div class="top"><button id="g1-back" class="sp" aria-label="${label}">›</button><h3>${title}</h3><span></span></div>`;
  const btn = (id, label, type='alt') => `<button class="btn ${type}" id="${id}" type="button">${label}</button>`;
  const go = (id,f) => {document.getElementById(id).onclick=f;};
  const card = (content) => `<div class="card" style="line-height:1.85">${content}</div>`;
  const big = v => `<div style="font-size:clamp(26px,7vw,38px);font-weight:800;text-align:center;line-height:1.9;overflow-wrap:break-word">${v}</div>`;
  const secure = () => {try{return localStorage.getItem('huroofi_teacher')===RTGATE;}catch{return false;}};
  const screen = html => {clearInterval(tick);rtShow('<section id="g1-assessment">'+html+'</section>');};
  const result = j => {const x=state[j];return {ok:x.marks.filter(v=>v===1).length,no:x.marks.filter(v=>v===0).length,skip:x.marks.filter(v=>v===-1).length,pending:x.marks.filter(v=>v===null).length};};
  const pause = j => {if(state[j].start!==null){state[j].elapsed=clock(j);state[j].start=null;}};
  function hub(){
    if(!secure())return rtGate();
    screen(top('فحص القراءة والكتابة: الصف الأول','العودة لفحص الصف الثاني')+card('<b>فحص تكويني للمعلم</b><br>اختر المرحلة التي تناسب ما تعلّمه التلميذ. هذه مهام أصلية من حروفي وليست اختبار «أساسات» الرسمي. لا تُسجّل أسماء أو أصوات، والنتائج تبقى في هذه الصفحة حتى إعادة تحميلها.')+stageLabels.map((title,s)=>`<h3>المرحلة ${s+1}: ${title}</h3>`+tasks.map((t,j)=>t.stage===s?`<button type="button" class="opt" data-g1="${j}" style="justify-content:space-between"><span>${t.title}</span><bdi class="small" dir="ltr">${result(j).ok+result(j).no+result(j).skip} / ${t.items.length}</bdi></button>`:'').join('')).join('')+btn('g1-summary','ملخّص الأداء','')+`<p class="small">مرجع ترتيب المهارات: <a href="${official}" target="_blank" rel="noopener noreferrer">أداة «أساسات» من راما</a>. لا تُطبَّق معاييرها الرسمية على موادّ حروفي.</p>`);
    go('g1-back',oldHome); document.querySelectorAll('[data-g1]').forEach(e=>e.onclick=()=>task(Number(e.dataset.g1)));go('g1-summary',summary);
  }
  function task(j){
    const t=tasks[j], s=state[j], n=s.at, it=t.items[n], r=result(j);
    const tag=t.aud==='teacher'?'للمعلم فقط':'بطاقة التلميذ متاحة';
    screen(top(t.title,'العودة إلى مهارات الصف الأول')+`<p class="sub">${tag} · <bdi dir="ltr">${n+1} / ${t.items.length}</bdi></p>`+
      card(`<details ${n===0&&s.marks[n]===null?'open':''}><summary>تعليمات للمعلم</summary><p>${t.note}</p></details>${t.text?`<details><summary>${t.aud==='teacher'?'النص ليقرأه المعلم':'نصّ المهمة'}</summary><p>${t.text}</p></details>`:''}`)+
      (t.aud==='teacher'?'':btn('g1-student',t.list?'عرض النص للتلميذ':'عرض للتلميذ'))+
      (t.timed?`<div class="row" style="align-items:center"><bdi id="g1-time" style="font-weight:800">${time(clock(j))}</bdi>${btn('g1-timer',s.start===null?'ابدأ التوقيت':'أوقف التوقيت')}</div>`:'')+
      card(`${big(it.prompt)}${it.key?`<details><summary>الإجابة المتوقعة للمعلم</summary><p>${it.key}</p></details>`:''}`)+
      `<div class="row" style="flex-wrap:wrap">${[[1,'صحيح'],[0,'غير صحيح'],[-1,'غير مفحوص']].map(([v,label])=>`<button class="btn ${s.marks[n]===v?'':'alt'}" aria-pressed="${s.marks[n]===v}" type="button" data-mark="${v}" style="flex:1 1 84px;margin:0;font-size:15px">${label}</button>`).join('')}</div><p class="small" role="status">صحيح: ${r.ok} · غير صحيح: ${r.no} · غير مفحوص: ${r.skip} · لم يُسجّل: ${r.pending}</p>`+
      `<div class="row">${btn('g1-prev','السابق')}${btn('g1-next',n+1===t.items.length?'إنهاء المهمة':'التالي','')}</div>`);
    go('g1-back',()=>{pause(j);hub();});
    if(t.aud!=='teacher')go('g1-student',()=>student(j));
    if(t.timed){const timer=document.getElementById('g1-time');tick=setInterval(()=>{if(!timer.isConnected){clearInterval(tick);pause(j);return;}timer.textContent=time(clock(j));},250);go('g1-timer',()=>{if(s.start===null)s.start=performance.now();else pause(j);task(j);});}
    document.querySelectorAll('[data-mark]').forEach(e=>e.onclick=()=>{s.marks[n]=Number(e.dataset.mark);task(j);});
    document.getElementById('g1-prev').disabled=n===0;
    go('g1-prev',()=>{if(s.at){s.at--;task(j);}});
    go('g1-next',()=>{if(s.at+1<t.items.length){s.at++;task(j);}else{pause(j);hub();}});
  }
  function student(j){
    const t=tasks[j], it=t.items[state[j].at];
    screen(top(t.title,'العودة إلى تسجيل المعلم')+card(t.text?big(t.text)+(t.list?'':`<hr>${big(it.prompt)}`):big(it.prompt)));
    go('g1-back',()=>task(j));
  }
  function summary(){
    screen(top('ملخّص فحص الصف الأول')+card('الملخّص للمعلم فقط. الأعداد تصف الأداء في هذه المهام ولا تعطي تشخيصًا أو درجة معيارية. البنود غير المفحوصة وغير المسجّلة لا تُحسب أخطاء.')+tasks.map((t,j)=>{const r=result(j);return card(`<h3>${t.title}</h3>صحيح: ${r.ok} من ${r.ok+r.no} مفحوصة<br>غير صحيح: ${r.no} · غير مفحوص: ${r.skip} · لم يُسجّل: ${r.pending}${t.timed&&state[j].elapsed>0?`<br>الوقت المسجّل: <bdi>${time(state[j].elapsed)}</bdi>`:''}`);}).join('')+btn('g1-reset','مسح هذه الجلسة')+`<div id="g1-confirm" hidden class="card">سيُمسح التقييم الحالي فقط. ${btn('g1-yes','نعم، ابدأ جلسة جديدة')}${btn('g1-no','إلغاء')}</div>`);
    go('g1-back',hub);go('g1-reset',()=>document.getElementById('g1-confirm').hidden=false);go('g1-no',()=>document.getElementById('g1-confirm').hidden=true);go('g1-yes',()=>{state.forEach(s=>{s.marks.fill(null);s.at=0;s.elapsed=0;s.start=null;});hub();});
  }
  window.rtHome = function(){
    oldHome();
    const launch=document.createElement('button');launch.type='button';launch.className='btn alt';launch.id='g1-launch';launch.textContent='فحص القراءة والكتابة: الصف الأول';launch.onclick=hub;
    const first=app.querySelector('.top');if(first)first.after(launch);
  };
});
