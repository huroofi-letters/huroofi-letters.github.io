/* Huroofi: build a word from its syllables, then read the joined word. */
(()=>{
  'use strict';
  if(typeof assembleGame!=='function'||typeof ML_AUD==='undefined')return;
  const samples=[
    ['سَمَك',['سَ','مَك']],['قَمَر',['قَ','مَر']],['جَمَل',['جَ','مَل']],['كِتَاب',['كِ','تَاب']],
    ['وَلَد',['وَ','لَد']],['حِصَان',['حِ','صَان']],['قَلَم',['قَ','لَم']],['خَرُوف',['خَ','رُوف']],['قِطَار',['قِ','طَار']],
    ['شَجَرَة',['شَ','جَ','رَة']],['بَقَرَة',['بَ','قَ','رَة']],['دَجَاجَة',['دَ','جَا','جَة']],['فَرَاشَة',['فَ','رَا','شَة']]
  ];
  const svg='<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/></svg>';
  const colors=['#06787a','#6942b4','#a34c05'];
  let active=null,audio=null,watcher=null;
  const css=document.createElement('style');css.textContent=`#hb-builder{width:100%;max-width:520px;margin:0 auto;color:var(--ink)}
  #hb-builder h3,#hb-builder h2,#hb-builder p{margin:0}#hb-builder button{touch-action:manipulation}
  #hb-builder .hb-head{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;text-align:center;gap:8px;margin-bottom:12px}
  #hb-builder .hb-back{width:44px;height:44px;padding:0;line-height:1}#hb-builder .hb-count{text-align:center;color:#4c5c79;font-weight:800;font-size:14px;margin-bottom:9px}
  #hb-builder .hb-card{text-align:center;padding:15px 13px;margin-bottom:11px}#hb-builder .hb-card h2{font-size:clamp(20px,5.5vw,26px);line-height:1.5}
  #hb-builder .hb-card p{margin-top:4px;color:#4b5b79;line-height:1.6;font-size:15px}
  #hb-builder .hb-audio{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:44px;width:auto;margin:9px 0 0;padding:5px 12px;font-size:16px}
  #hb-builder .hb-aerr{font-size:13px;color:#803f20}#hb-builder .hb-label{font-weight:850;color:#415471;margin:0 0 5px;font-size:14px}
  #hb-builder .hb-row{display:grid;grid-template-columns:repeat(var(--hb-count),minmax(0,1fr));gap:8px}
  #hb-builder .hb-slot,#hb-builder .hb-tile{display:grid;place-items:center;line-height:1.55;min-height:62px;border-radius:14px;min-width:0;padding:0 4px;font-weight:850;font-size:clamp(29px,9vw,40px)}
  #hb-builder .hb-slot{border:2px dashed #aab9d0;background:#f4f6ff;color:#4d5e7d;font-size:19px}#hb-builder .hb-slot.hb-active{border-color:#0f766e;background:#e6fbf6}
  #hb-builder .hb-slot.hb-filled{border:2px solid currentColor;background:#fff;font-size:clamp(29px,9vw,40px)}
  #hb-builder .hb-tile{background:#fff8d9;border:2px solid #dfba5f;color:#37435b;cursor:pointer;box-shadow:0 3px 0 #dfba5f}#hb-builder .hb-tile:disabled{opacity:.34;box-shadow:none}
  #hb-builder .hb-hinted{outline:3px solid #0f766e;outline-offset:2px}
  #hb-builder .hb-parts{margin-top:13px}#hb-builder .hb-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:9px}#hb-builder .hb-actions button{min-height:44px;border-radius:12px;padding:5px 10px;background:#fff;border:2px solid #c2cfe2;color:#304864;font-size:14px;font-weight:800}#hb-builder .hb-actions button:disabled{opacity:.45}
  #hb-builder .hb-feedback{min-height:28px;margin-top:8px;text-align:center;color:#22586b;font-size:15px;font-weight:800;line-height:1.5}
  #hb-builder .hb-word{font-size:clamp(43px,13vw,57px);line-height:1.52;font-weight:850;color:#0e7167;margin:3px 0}
  #hb-builder .hb-next{display:block;margin:8px 0 0;width:100%;min-height:47px}#hb-builder .hb-mode{display:block;margin:9px 0 0;min-height:48px;text-align:right;padding:9px 14px}#hb-builder .hb-mode small{display:block;color:#4c5b77;font-size:13px;margin-top:2px}
  #hb-builder [hidden]{display:none!important}`;document.head.append(css);
  function stop(){if(audio){audio.pause();audio=null;}}
  function quit(){active=null;stop();games();}
  function play(word,root){
    stop();const message=root.querySelector('.hb-aerr');message.hidden=true;
    const key=RMAP[word];
    const src=ML_AUD?.[word]||(key&&AUD[key]);
    const fail=()=>{if(root.isConnected)message.hidden=false;};
    if(!src){fail();return;}
    const sound=new Audio(src);audio=sound;sound.onerror=()=>{if(audio===sound)fail();};sound.play()?.catch(()=>{if(audio===sound)fail();});
  }
  function mount(content,go){
    show(`<section id="hb-builder" dir="rtl"><header class="hb-head"><button class="sp hb-back" aria-label="رجوع" type="button">›</button><h3>ركّب واقرأ</h3><span></span></header>${content}</section>`);
    const root=document.getElementById('hb-builder');root.querySelector('.hb-back').onclick=go;
    watcher?.disconnect();const watch=new MutationObserver(()=>{if(!root.isConnected){watch.disconnect();stop();}});watch.observe(app,{childList:true});watcher=watch;return root;
  }
  const listen=`<button class="btn alt hb-audio" type="button">${svg} اسمع الكلمة</button><p class="hb-aerr" role="status" hidden>الصوت غير جاهز. جرّب مرة أخرى.</p>`;
  function menu(){
    stop();active=null;loadSec(3);
    const root=mount(`<section class="card hb-card"><h2>المقاطع تصنع كلمة</h2><p>اسمع الكلمة. رتّب مقاطعها من اليمين، ثم اقرأها بصوتك.</p></section>
      <button class="opt hb-mode" data-parts="2" type="button">مقطعان<small>ابدأ بكلمات أقصر</small></button>
      <button class="opt hb-mode" data-parts="3" type="button">3 مقاطع<small>جرّب كلمات أطول</small></button>
      <button class="opt hb-mode hb-isolate" type="button">أوّل مقطع أم آخر مقطع؟<small>اسمع الكلمة واختر المقطع</small></button>`,quit);
    root.querySelector('.hb-isolate').onclick=practice;
    root.querySelectorAll('[data-parts]').forEach(b=>b.onclick=()=>start(+b.dataset.parts));
  }
  function practice(){
    stop();const k=kid();
    // Reuse existing whole-word clips, never isolated pseudo-syllable speech.
    const ready=samples.filter(([word])=>ML_AUD?.[word]);
    if(ready.length<8){
      const root=mount(`<section class="card hb-card"><h2>أوّل مقطع أم آخر مقطع؟</h2><p>نحمّل تسجيلات الكلمات. جرّب مرة أخرى بعد قليل.</p></section><button class="btn hb-next" type="button">جرّب مرة أخرى</button>`,menu);
      root.querySelector('.hb-next').onclick=practice;return;
    }
    const isLearned=([word])=>[...word.replace(/[\u064B-\u065F]/g,'')].every(c=>c==='ة'||k.done.includes(c));
    const words=[...sh(ready.filter(isLearned)),...sh(ready.filter(w=>!isLearned(w)))].slice(0,8);
    const st={words,i:0,k};active=st;isolate(st);
  }
  function isolate(st){
    const [word,parts]=st.words[st.i], first=st.i<4,index=first?0:parts.length-1,right=parts[index];
    const extra=sh([...new Set(samples.flatMap(([,ps])=>ps))]).filter(s=>!parts.includes(s));
    const choices=sh([...parts,...extra.slice(0,3-parts.length)]);
    const root=mount(`<p class="hb-count">${first?'بداية الكلمة':'نهاية الكلمة'} · ${st.i%4+1} من 4</p>
      <section class="card hb-card"><h2>${first?'ما المقطع الأوّل؟':'ما المقطع الأخير؟'}</h2><p class="hb-copy">اسمع الكلمة وقل المقطع قبل أن تختاره.</p>${listen}
      <div class="hb-word" hidden>${word}</div></section>
      <div class="hb-row hb-isolate-slots" aria-hidden="true" style="--hb-count:${parts.length}">${parts.map((_,i)=>`<span class="hb-slot${i===index?' hb-active':''}">${i+1}</span>`).join('')}</div>
      <div class="hb-parts"><p class="hb-label">اختر المقطع الذي سمعتَه</p><div class="hb-row" style="--hb-count:3">${choices.map((s,i)=>`<button class="hb-tile" type="button" data-syllable="${i}">${s}</button>`).join('')}</div></div>
      <p class="hb-feedback" role="status" aria-live="polite"></p><button class="btn hb-next" type="button" hidden>${st.i===7?'شاهد النتيجة':st.i===3?'إلى المقطع الأخير':'الكلمة التالية'}</button>`,menu);
    const replay=root.querySelector('.hb-audio'),tiles=[...root.querySelectorAll('.hb-tile')],slots=[...root.querySelectorAll('.hb-slot')],next=root.querySelector('.hb-next'),fb=root.querySelector('.hb-feedback');let solved=false;
    replay.onclick=()=>play(word,root);
    tiles.forEach((b,i)=>b.onclick=()=>{
      if(solved)return;
      if(choices[i]!==right){b.disabled=true;fb.textContent='جرّب مرة أخرى. يمكنك سماع الكلمة من جديد.';replay.focus({preventScroll:true});return;}
      solved=true;st.k.stars++;save();tiles.forEach(x=>x.disabled=true);root.querySelector('.hb-parts').hidden=true;
      root.querySelector('.hb-word').hidden=false;root.querySelector('.hb-copy').textContent='اقرأ الكلمة كاملةً، وانتبه إلى المقطع المحدّد.';
      slots.forEach((s,j)=>{s.textContent=parts[j];s.classList.add('hb-filled');if(j===index){s.classList.add('hb-hinted');s.style.color=colors[0];}});
      fb.textContent='أحسنت! «'+right+'» هو '+(first?'المقطع الأوّل.':'المقطع الأخير.');next.hidden=false;replay.focus({preventScroll:true});
    });
    next.onclick=()=>{if(!solved||active!==st||!root.isConnected)return;stop();if(++st.i<8)isolate(st);else{
      const final=mount('<section class="card hb-card"><h2>أحسنت!</h2><p>تدرّبتَ على المقاطع الأولى والأخيرة في 8 كلمات.</p></section><button class="btn hb-next" type="button">العب مرة أخرى</button><button class="btn alt hb-next hb-menu" type="button">رجوع إلى التدريبات</button>',menu);
      final.querySelector('.hb-next').onclick=practice;final.querySelector('.hb-menu').onclick=menu;
    }};
    replay.click();
  }
  function start(parts){
    const k=kid();const pool=samples.filter(x=>x[1].length===parts);
    const isLearned=x=>[...x[0].replace(/[\u064B-\u065F]/g,'')].every(c=>c==='ة'||k.done.includes(c));
    const words=[...sh(pool.filter(isLearned)),...sh(pool.filter(x=>!isLearned(x)))].slice(0,parts===2?5:4);
    active={parts,words,i:0,k};round();
  }
  function round(){
    const st=active,[word,parts]=st.words[st.i];let order=sh(parts.map((_,i)=>i)),filled=0,solved=false;
    const root=mount(`<p class="hb-count">الكلمة ${st.i+1} من ${st.words.length}</p>
      <section class="card hb-card"><h2>رتّب المقاطع من اليمين</h2><p class="hb-copy">اسمع الكلمة، ثم اضغط المقاطع بالترتيب.</p>${listen}
      <div class="hb-word" hidden>${word}</div></section>
      <div class="hb-work"><p class="hb-label">ترتيب المقاطع</p><div class="hb-row" style="--hb-count:${parts.length}">${parts.map((_,i)=>`<span class="hb-slot" aria-label="المقطع ${i+1}">${i+1}</span>`).join('')}</div>
      <div class="hb-parts"><p class="hb-label">اختر المقاطع</p><div class="hb-row" style="--hb-count:${parts.length}">${order.map(i=>`<button class="hb-tile" type="button" data-piece="${i}">${parts[i]}</button>`).join('')}</div></div>
      <div class="hb-actions"><button class="hb-undo" disabled type="button">تراجع</button><button class="hb-help" type="button">تلميح</button></div></div>
      <p class="hb-feedback" role="status" aria-live="polite"></p><button class="btn hb-next" type="button" hidden>${st.i+1===st.words.length?'شاهد النتيجة':'الكلمة التالية'}</button>`,menu);
    const tiles=[...root.querySelectorAll('.hb-tile')], slots=[...root.querySelectorAll('.hb-slot')];
    const replay=root.querySelector('.hb-audio'), undo=root.querySelector('.hb-undo'), hint=root.querySelector('.hb-help'), feedback=root.querySelector('.hb-feedback'), next=root.querySelector('.hb-next');
    const sync=()=>{slots.forEach((s,i)=>{s.classList.toggle('hb-filled',i<filled);s.classList.toggle('hb-active',i===filled);s.textContent=i<filled?parts[i]:i+1;s.style.color=i<filled?colors[i]:'';s.setAttribute('aria-label',i<filled?`المقطع ${i+1}: ${parts[i]}`:`المقطع ${i+1}`);});tiles.forEach(b=>{b.classList.remove('hb-hinted');b.disabled=+b.dataset.piece<filled;});undo.disabled=!filled;};
    replay.onclick=()=>play(word,root);
    hint.onclick=()=>{tiles.find(b=>+b.dataset.piece===filled)?.classList.add('hb-hinted');feedback.textContent=filled?'جرّب المقطع المحدّد.':'ابدأ بالمقطع المحدّد.';};
    undo.onclick=()=>{if(filled&&!solved){filled--;sync();feedback.textContent='أعد ترتيب المقاطع.';}};
    tiles.forEach(b=>b.onclick=()=>{
      if(solved)return;
      if(+b.dataset.piece!==filled){feedback.textContent=filled?'أعد الاستماع وجرّب مقطعًا آخر.':'أعد الاستماع. أيّ مقطع تسمع أولًا؟';return;}
      filled++;sync();
      if(filled<parts.length){feedback.textContent='أحسنت! اختر المقطع التالي.';return;}
      solved=true;st.k.stars++;save();root.querySelector('.hb-card h2').textContent='اقرأ الكلمة بصوتك';root.querySelector('.hb-copy').textContent='ركّبتَ المقاطع! الآن اقرأها كلمةً واحدة.';
      root.querySelector('.hb-word').hidden=false;root.querySelector('.hb-work').hidden=true;
      feedback.textContent='أحسنت!';next.hidden=false;replay.focus({preventScroll:true});
    });
    next.onclick=()=>{if(!solved||!root.isConnected||active!==st)return;stop();if(++st.i<st.words.length)round();else done();};
    sync();play(word,root);
  }
  function done(){
    const st=active;
    const root=mount(`<section class="card hb-card"><h2>أحسنت!</h2><p>ركّبتَ وقرأتَ ${st.words.length} كلمات.</p></section><button class="btn hb-next" type="button">اختر تدريبًا آخر</button>`,menu);root.querySelector('.hb-next').onclick=menu;
  }
  const gamesMenu=games;
  games=function(...args){const result=gamesMenu.apply(this,args);const entry=app.querySelector('button[onclick="assembleGame()"]');if(entry?.lastChild?.nodeType===Node.TEXT_NODE)entry.lastChild.textContent='لعبة ركّب واقرأ: رتّب المقاطع واقرأ الكلمة';return result;};
  assembleGame=function(){say([]);if(mlA){mlA.onended=null;mlA.onerror=null;mlA.pause();}menu();};
})();
