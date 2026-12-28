/* Huroofi: look at the picture, build the word, and the owl walks the path. */
(()=>{
  'use strict';
  if(typeof games!=='function'||typeof WORDS==='undefined'||typeof show!=='function')return;

  const OWL='<svg class="pp-owl-svg" viewBox="0 0 64 64" aria-hidden="true">'+
    '<path d="M15 21 18 5l11 10z" fill="#0d7f72"/><path d="M49 21 46 5 35 15z" fill="#0d7f72"/>'+
    '<ellipse cx="32" cy="34" rx="20" ry="22" fill="#12a594"/>'+
    '<ellipse cx="32" cy="44" rx="12.5" ry="11" fill="#fff8ec"/>'+
    '<circle cx="24" cy="29" r="8" fill="#fff"/><circle cx="40" cy="29" r="8" fill="#fff"/>'+
    '<circle cx="24.5" cy="30" r="3.8" fill="#2b3a55"/><circle cx="39.5" cy="30" r="3.8" fill="#2b3a55"/>'+
    '<circle cx="26" cy="28.5" r="1.2" fill="#fff"/><circle cx="41" cy="28.5" r="1.2" fill="#fff"/>'+
    '<path d="M32 36.5l4.5 5h-9z" fill="#ff8a3d"/>'+
    '<path d="M13 45q-7 5-2 12" stroke="#0d7f72" stroke-width="4.5" fill="none" stroke-linecap="round"/>'+
    '<path d="M51 45q7 5 2 12" stroke="#0d7f72" stroke-width="4.5" fill="none" stroke-linecap="round"/>'+
    '<path d="M27 58h10" stroke="#ff8a3d" stroke-width="3" stroke-linecap="round"/></svg>';

  const svg=inner=>'<svg class="pp-pic-svg" viewBox="0 0 96 96" role="img" aria-hidden="true">'+inner+'</svg>';
  const PICS={
    'باب':svg('<rect x="24" y="12" width="48" height="72" rx="7" fill="#b4703a"/><rect x="30" y="18" width="36" height="60" rx="5" fill="#d99a5b"/><rect x="37" y="26" width="22" height="18" rx="3" fill="#c2854c"/><rect x="37" y="50" width="22" height="18" rx="3" fill="#c2854c"/><circle cx="60" cy="48" r="3.6" fill="#4a2f14"/><rect x="18" y="82" width="60" height="6" rx="3" fill="#8a5a2b"/>'),
    'نار':svg('<path d="M48 8c15 19 24 28 24 43a24 24 0 0 1-48 0c0-15 9-24 24-43z" fill="#f2892b"/><path d="M48 40c8 10 12 15 12 22a12 12 0 0 1-24 0c0-7 4-12 12-22z" fill="#f7c948"/><path d="M48 58c3 4 4 6 4 9a4 4 0 0 1-8 0c0-3 1-5 4-9z" fill="#fff4c9"/>'),
    'سمك':svg('<ellipse cx="42" cy="48" rx="26" ry="18" fill="#4aa3c7"/><path d="M66 48 90 30v36z" fill="#2f7f9e"/><path d="M36 30c4-8 12-10 16-8-2 5-6 8-9 10z" fill="#2f7f9e"/><circle cx="28" cy="43" r="3.6" fill="#123b52"/><circle cx="29" cy="42" r="1.2" fill="#fff"/><path d="M14 48c4-3 8-3 12 0" stroke="#2f7f9e" stroke-width="3" fill="none" stroke-linecap="round"/>'),
    'قمر':svg('<path d="M60 12a36 36 0 1 0 0 72 40 40 0 0 1 0-72z" fill="#f7c948"/><circle cx="74" cy="30" r="3" fill="#ffe89a"/><circle cx="80" cy="50" r="2" fill="#ffe89a"/>'),
    'شمس':svg('<circle cx="48" cy="48" r="20" fill="#f7c948"/><g stroke="#f2892b" stroke-width="5" stroke-linecap="round"><path d="M48 10v10"/><path d="M48 76v10"/><path d="M10 48h10"/><path d="M76 48h10"/><path d="M21 21l7 7"/><path d="M68 68l7 7"/><path d="M75 21l-7 7"/><path d="M28 68l-7 7"/></g><circle cx="41" cy="44" r="2.6" fill="#a06a00"/><circle cx="55" cy="44" r="2.6" fill="#a06a00"/><path d="M40 55c5 4 11 4 16 0" stroke="#a06a00" stroke-width="2.6" fill="none" stroke-linecap="round"/>'),
    'كتاب':svg('<path d="M48 26c-9-7-21-9-32-5v50c11-4 23-2 32 5z" fill="#fdf6e6" stroke="#c9a45c" stroke-width="3"/><path d="M48 26c9-7 21-9 32-5v50c-11-4-23-2-32 5z" fill="#fdf6e6" stroke="#c9a45c" stroke-width="3"/><path d="M48 26v50" stroke="#c9a45c" stroke-width="3"/><g stroke="#cbb98f" stroke-width="2.4" stroke-linecap="round"><path d="M26 36h14"/><path d="M26 46h14"/><path d="M26 56h10"/><path d="M56 36h14"/><path d="M56 46h14"/><path d="M56 56h10"/></g>'),
    'نجمة':svg('<path d="M48 8l12 25 27 3-20 19 5 27-24-13-24 13 5-27L9 36l27-3z" fill="#f7c948" stroke="#e0a800" stroke-width="3" stroke-linejoin="round"/>'),
    'شجرة':svg('<rect x="42" y="58" width="12" height="30" rx="4" fill="#8a5a2b"/><circle cx="48" cy="34" r="22" fill="#3f9a63"/><circle cx="30" cy="48" r="15" fill="#4bb073"/><circle cx="66" cy="48" r="15" fill="#4bb073"/><circle cx="40" cy="30" r="6" fill="#5cc284"/>'),
    'كرسي':svg('<rect x="26" y="10" width="44" height="44" rx="8" fill="#c98a4b"/><rect x="20" y="52" width="56" height="12" rx="6" fill="#a9743f"/><rect x="24" y="64" width="8" height="22" rx="3" fill="#8a5a2b"/><rect x="64" y="64" width="8" height="22" rx="3" fill="#8a5a2b"/><rect x="38" y="22" width="20" height="20" rx="4" fill="#e0a869"/>'),
    'سيارة':svg('<path d="M12 62c0-6 4-10 10-10h6l8-12c2-3 5-4 8-4h16c4 0 7 2 9 5l6 11h3c4 0 6 3 6 6v6c0 3-2 5-5 5H17c-3 0-5-2-5-5z" fill="#e05a4b"/><path d="M38 40h34l6 12H32z" fill="#bfe3ef"/><circle cx="30" cy="70" r="9" fill="#37435b"/><circle cx="30" cy="70" r="3.6" fill="#c9d2e0"/><circle cx="68" cy="70" r="9" fill="#37435b"/><circle cx="68" cy="70" r="3.6" fill="#c9d2e0"/>')
  };
  const STAR='<svg class="pp-star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.6 7 .8-5.2 4.9 1.4 7-6.2-3.5L5.8 21l1.4-7L2 9.4l7-.8z" fill="#f7c948" stroke="#d99a00" stroke-width="1.4" stroke-linejoin="round"/></svg>';

  const STAGES=[
    {id:'s1',title:'كلمات من 3 حروف',sub:'رتّب الحروف على الطريق',mode:'tiles',words:['باب','نار','سمك','قمر','شمس']},
    {id:'s2',title:'كلمات أطول',sub:'4 و5 حروف',mode:'tiles',words:['كتاب','نجمة','شجرة','كرسي','سيارة']},
    {id:'s3',title:'اكتب الكلمة',sub:'مرحلة متقدّمة: اكتب الكلمة بنفسك',mode:'write',words:['نار','كتاب','شمس','كرسي','سمك']}
  ];
  const BY=Object.fromEntries(WORDS.map(w=>[w[0],w]));
  const PRAISE=['أحسنت!','برافو!','ممتاز!'];
  const DEAC=/[\u064B-\u0652\u0670\u0640]/g;
  const norm=s=>String(s||'').replace(DEAC,'').replace(/[\u0623\u0625\u0622\u0671]/g,'ا').replace(/\u0649/g,'ي').replace(/\u0629/g,'ه').replace(/\u0624/g,'و').replace(/\u0626/g,'ي').replace(/[\s\u200b-\u200f]/g,'');

  let state=null, audio=null, watcher=null;

  const css=document.createElement('style');
  css.textContent=`
  #pp{width:100%;max-width:560px;margin:0 auto;color:var(--ink)}
  #pp .pp-head{display:grid;grid-template-columns:44px 1fr auto;align-items:center;gap:8px;margin:0 0 12px}
  #pp .pp-head h3{margin:0;text-align:center}
  #pp .pp-back{width:44px;height:44px;padding:0;line-height:1}
  #pp .pp-stars{display:inline-flex;align-items:center;gap:4px;font-weight:800;color:#8a5a00;font-size:16px;white-space:nowrap}
  #pp .pp-star{width:19px;height:19px;display:block}
  #pp .pp-card{background:#fff;border:2px solid #e6e1d6;border-radius:20px;padding:14px 12px;margin:0 0 12px;text-align:center;position:relative}
  #pp .pp-count{text-align:center;font-weight:800;color:#4c5c79;font-size:14px;margin:0 0 8px}
  #pp .pp-pic-svg{width:110px;height:110px;display:block;margin:2px auto 6px}
  #pp .pp-pic-svg.big{width:120px;height:120px}
  #pp .pp-q{font-size:17px;font-weight:800;margin:0 0 8px;color:#2b3a55}
  #pp .pp-listen{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:44px;padding:5px 14px;border-radius:12px;border:2px solid #b9c8dd;background:#fff;color:#274060;font-weight:800;font-size:15px;cursor:pointer}
  #pp .pp-listen svg{width:20px;height:20px}
  #pp .pp-aerr{color:#8a3a1e;font-size:13px;margin:6px 0 0}
  #pp .pp-path{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:6px;direction:rtl;margin:0 0 14px}
  #pp .pp-cell{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:0}
  #pp .pp-owl{height:36px;display:flex;align-items:flex-end;justify-content:center}
  #pp .pp-owl svg{width:32px;height:32px;display:block;animation:pp-hop .35s ease}
  @keyframes pp-hop{0%{transform:translateY(-7px) scale(.9)}100%{transform:none}}
  #pp .pp-stone{width:100%;min-height:56px;display:grid;place-items:center;border-radius:14px;border:3px dashed #c9d2e0;background:#f5f7fc;font-size:clamp(26px,8vw,36px);font-weight:800;color:#fff;line-height:1}
  #pp .pp-stone.done{border:3px solid #0d7f72;background:#12a594}
  #pp .pp-stone.end{border-style:solid;border-color:#f0c34a;background:#fff7dc}
  #pp .pp-stone.end.done{background:#f7c948;color:#5a3d00;border-color:#d99a00}
  #pp .pp-tiles{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:0 0 8px;direction:rtl}
  #pp .pp-tile{min-width:58px;min-height:58px;padding:0 8px;border-radius:14px;border:2px solid #dfba5f;background:#fff8d9;color:#37435b;font-size:clamp(26px,8vw,34px);font-weight:800;cursor:pointer;box-shadow:0 3px 0 #dfba5f}
  #pp .pp-tile:disabled{opacity:.3;box-shadow:none}
  #pp .pp-tile.wrong{animation:pp-shake .3s}
  @keyframes pp-shake{0%,100%{transform:none}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
  #pp .pp-input{width:100%;min-height:60px;border:3px solid #b9c8dd;border-radius:14px;padding:6px 12px;font-size:clamp(26px,8vw,34px);font-weight:800;text-align:center;color:#2b3a55;background:#fff}
  #pp .pp-input:focus{outline:3px solid #12a594;outline-offset:1px}
  #pp .pp-row{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin:10px 0 0}
  #pp .pp-row button{min-height:46px;border-radius:12px;padding:6px 16px;font-size:16px;font-weight:800;cursor:pointer}
  #pp .pp-check{background:#12a594;color:#fff;border:2px solid #0d7f72}
  #pp .pp-hint{background:#fff;color:#274060;border:2px solid #b9c8dd}
  #pp .pp-next{display:block;width:100%;min-height:48px;margin:10px 0 0;background:#ff8a3d;color:#fff;border:2px solid #e0742c;border-radius:12px;font-size:17px;font-weight:800;cursor:pointer}
  #pp .pp-feedback{min-height:28px;margin:8px 0 0;text-align:center;font-weight:800;color:#22586b;font-size:15px;line-height:1.5}
  #pp .pp-done-word{font-size:clamp(38px,12vw,52px);font-weight:800;color:#0d7f72;line-height:1.5;margin:4px 0}
  #pp [hidden]{display:none!important}
  #pp .pp-modes{display:grid;gap:10px}
  #pp .pp-mode{display:block;text-align:right;padding:12px 14px;border-radius:16px;border:2px solid #e6e1d6;background:#fff;color:#2b3a55;font-size:17px;font-weight:800;cursor:pointer;min-height:56px}
  #pp .pp-mode small{display:block;font-weight:600;color:#54658a;font-size:13px;margin-top:3px}
  #pp .pp-spark{position:absolute;width:9px;height:9px;border-radius:50%;pointer-events:none;animation:pp-spark .7s ease-out forwards}
  @keyframes pp-spark{0%{opacity:1;transform:translate(0,0) scale(1)}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.3)}}
  @media (min-width:700px){#pp .pp-stone{min-height:66px}#pp .pp-pic-svg{width:132px;height:132px}#pp .pp-owl svg{width:38px;height:38px}#pp .pp-owl{height:42px}}`;
  document.head.append(css);

  function stopAudio(){if(audio){try{audio.pause()}catch(e){}audio=null;}}
  function clip(rec){
    const v=rec[2];
    if(typeof ML_AUD!=='undefined'&&ML_AUD&&ML_AUD[v])return ML_AUD[v];
    if(typeof AUD!=='undefined'&&AUD&&typeof RMAP!=='undefined'&&RMAP[v]&&AUD[RMAP[v]])return AUD[RMAP[v]];
    if(typeof AUD!=='undefined'&&AUD&&AUD[v])return AUD[v];
    return null;
  }
  function playWord(rec,root){
    stopAudio();
    const box=root.querySelector('.pp-aerr');if(box)box.hidden=true;
    const src=clip(rec);
    if(!src){if(box)box.hidden=false;return;}
    const a=new Audio(src);audio=a;
    a.onerror=()=>{if(box&&root.isConnected)box.hidden=false;};
    const pr=a.play();if(pr&&pr.catch)pr.catch(()=>{if(box&&root.isConnected)box.hidden=false;});
  }
  function sparkle(root){
    const card=root.querySelector('.pp-card');if(!card)return;
    const cols=['#f7c948','#12a594','#ff8a3d','#4aa3c7','#e05a4b'];
    for(let i=0;i<10;i++){
      const d=document.createElement('i');d.className='pp-spark';
      const a=Math.PI*2*i/10,r=50+Math.random()*30;
      d.style.cssText=`left:50%;top:24%;background:${cols[i%cols.length]};--dx:${Math.cos(a)*r}px;--dy:${Math.sin(a)*r}px`;
      card.appendChild(d);setTimeout(()=>d.remove(),760);
    }
  }

  function shell(inner){
    show(`<section id="pp" dir="rtl"><header class="pp-head"><button class="sp pp-back" type="button" aria-label="رجوع إلى الألعاب">›</button><h3>اقرأ وامشِ</h3><span class="pp-stars" aria-label="النجوم">${STAR}<span>0</span></span></header>${inner}</section>`);
    const root=document.getElementById('pp');
    root.querySelector('.pp-back').addEventListener('click',leave);
    watcher?.disconnect();
    const w=new MutationObserver(()=>{if(!root.isConnected){w.disconnect();stopAudio();}});
    w.observe(app,{childList:true});watcher=w;
    return root;
  }
  function setStars(n){const el=document.querySelector('#pp .pp-stars span');if(el)el.textContent=n;}
  function leave(){state=null;stopAudio();games();}

  function menu(){
    stopAudio();state=null;
    const root=shell(`<section class="pp-card">${OWL.replace('class="pp-owl-svg"','class="pp-owl-svg" style="width:84px;height:84px;margin:0 auto"')}
      <p class="pp-q">شاهد الصورة، ابنِ الكلمة، وسِر بالبومة على الطريق.</p></section>
      <div class="pp-modes">
        ${STAGES.map(s=>`<button class="pp-mode" type="button" data-stage="${s.id}">${s.title}<small>${s.sub}</small></button>`).join('')}
      </div>`);
    root.querySelectorAll('[data-stage]').forEach(b=>b.addEventListener('click',()=>start(b.dataset.stage)));
  }

  function start(id){
    const st=STAGES.find(s=>s.id===id);if(!st)return;
    state={stage:st,words:st.words.slice(),i:0,score:0,k:kid()};
    st.mode==='write'?writeRound():tilesRound();
  }

  function pathHTML(letters,endClass){
    return `<div class="pp-path" style="--n:${letters.length}">${letters.map((c,i)=>`<div class="pp-cell"><div class="pp-owl">${i===0?OWL:''}</div><div class="pp-stone${i===letters.length-1?' end':''}" data-cell="${i}"></div></div>`).join('')}</div>`;
  }
  const LISTEN='<button class="pp-listen" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z"/><path d="M16 8a6 6 0 0 1 0 8"/><path d="M19 5a10 10 0 0 1 0 14"/></svg> اسمع الكلمة</button><p class="pp-aerr" role="status" hidden>الصوت غير جاهز. جرّب مرة أخرى.</p>';

  function tilesRound(){
    const st=state, rec=BY[st.words[st.i]], letters=[...rec[0]], n=letters.length;
    let filled=0, solved=false;
    const order=sh(letters.map((c,i)=>i));
    const root=shell(`<p class="pp-count">الكلمة ${st.i+1} من ${st.words.length}</p>
      <section class="pp-card"><span class="pp-pic">${PICS[rec[0]]||''}</span>
      <p class="pp-q">ابنِ الكلمة حرفًا حرفًا</p>${LISTEN}</section>
      ${pathHTML(letters)}
      <div class="pp-tiles">${order.map(i=>`<button class="pp-tile" type="button" data-letter="${letters[i]}">${letters[i]}</button>`).join('')}</div>
      <p class="pp-feedback" role="status" aria-live="polite"></p>
      <button class="pp-next" type="button" hidden>${st.i+1===st.words.length?'شاهد النتيجة':'الكلمة التالية'}</button>`);
    setStars(st.score);
    const tiles=[...root.querySelectorAll('.pp-tile')], cells=[...root.querySelectorAll('.pp-stone')], owlRow=[...root.querySelectorAll('.pp-owl')];
    const fb=root.querySelector('.pp-feedback'), next=root.querySelector('.pp-next'), listen=root.querySelector('.pp-listen');
    listen.addEventListener('click',()=>playWord(rec,root));
    next.addEventListener('click',()=>{if(!solved)return;advance();});
    const moveOwl=()=>{owlRow.forEach((o,i)=>{o.innerHTML=i===Math.min(filled,n-1)?OWL:''});};
    tiles.forEach(t=>t.addEventListener('click',()=>{
      if(solved)return;
      if(t.dataset.letter!==letters[filled]){
        t.classList.add('wrong');setTimeout(()=>t.classList.remove('wrong'),320);
        fb.textContent='ليس هذا الحرف. جرّب حرفًا آخر.';return;
      }
      cells[filled].textContent=letters[filled];cells[filled].classList.add('done');
      t.disabled=true;filled++;moveOwl();
      if(filled<n){fb.textContent='أحسنت! الحرف التالي.';return;}
      solved=true;st.score++;st.k.stars++;save();setStars(st.score);
      fb.textContent=PRAISE[Math.floor(Math.random()*PRAISE.length)];
      root.querySelector('.pp-q').textContent='اقرأ الكلمة بصوتك';
      const w=document.createElement('div');w.className='pp-done-word';w.textContent=rec[2];
      root.querySelector('.pp-card').appendChild(w);
      root.querySelector('.pp-tiles').hidden=true;
      sparkle(root);playWord(rec,root);next.hidden=false;next.focus({preventScroll:true});
    }));
    moveOwl();
  }

  function writeRound(){
    const st=state, rec=BY[st.words[st.i]], letters=[...rec[0]];
    const root=shell(`<p class="pp-count">الكلمة ${st.i+1} من ${st.words.length}</p>
      <section class="pp-card"><span class="pp-pic">${PICS[rec[0]]||''}</span>
      <p class="pp-q">اكتب الكلمة التي تراها في الصورة</p>${LISTEN}</section>
      ${pathHTML(letters)}
      <label class="pp-q" for="pp-write" style="display:block;text-align:center">الكلمة فيها ${letters.length} حروف</label>
      <input id="pp-write" class="pp-input" type="text" dir="rtl" lang="ar" inputmode="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="اكتب الكلمة هنا">
      <div class="pp-row"><button class="pp-check" type="button">تحقّق</button><button class="pp-hint" type="button">تلميح</button></div>
      <p class="pp-feedback" role="status" aria-live="polite"></p>
      <button class="pp-next" type="button" hidden>${st.i+1===st.words.length?'شاهد النتيجة':'الكلمة التالية'}</button>`);
    setStars(st.score);
    const input=root.querySelector('.pp-input'), check=root.querySelector('.pp-check'), hint=root.querySelector('.pp-hint');
    const fb=root.querySelector('.pp-feedback'), next=root.querySelector('.pp-next'), listen=root.querySelector('.pp-listen');
    const cells=[...root.querySelectorAll('.pp-stone')], owlRow=[...root.querySelectorAll('.pp-owl')];
    let solved=false, tries=0;
    listen.addEventListener('click',()=>playWord(rec,root));
    const submit=()=>{
      if(solved)return;
      const typed=norm(input.value);
      if(!typed){fb.textContent='اكتب الكلمة أولًا.';input.focus();return;}
      if(typed!==norm(rec[0])){
        tries++;
        fb.textContent=tries===1?'ليست الكلمة الصحيحة. جرّب مرة أخرى.':'اقرأ الحروف واحدًا واحدًا ثم اكتبها.';
        input.select();return;
      }
      solved=true;st.score++;st.k.stars++;save();setStars(st.score);
      cells.forEach((c,i)=>{c.textContent=letters[i];c.classList.add('done');});
      owlRow.forEach((o,i)=>{o.innerHTML=i===letters.length-1?OWL:''});
      fb.textContent=PRAISE[Math.floor(Math.random()*PRAISE.length)];
      root.querySelector('.pp-q').textContent='اقرأ الكلمة بصوتك';
      const w=document.createElement('div');w.className='pp-done-word';w.textContent=rec[2];
      root.querySelector('.pp-card').appendChild(w);
      sparkle(root);playWord(rec,root);
      input.disabled=true;root.querySelector('.pp-row').hidden=true;
      const lab=root.querySelector('label[for="pp-write"]');if(lab)lab.hidden=true;
      next.hidden=false;next.focus({preventScroll:true});
    };
    check.addEventListener('click',submit);
    input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();submit();}});
    hint.addEventListener('click',()=>{fb.textContent='الحرف الأول: '+letters[0]+' — الكلمة فيها '+letters.length+' حروف.';input.focus();});
    next.addEventListener('click',()=>{if(!solved)return;stopAudio();advance();});
    setTimeout(()=>input.focus({preventScroll:true}),250);
  }

  function advance(){
    const st=state;if(!st)return;
    stopAudio();
    if(++st.i<st.words.length){st.stage.mode==='write'?writeRound():tilesRound();return;}
    const root=shell(`<section class="pp-card">${OWL.replace('class="pp-owl-svg"','class="pp-owl-svg" style="width:84px;height:84px;margin:0 auto"')}
      <h2 style="margin:6px 0;font-size:24px">وصلت البومة!</h2>
      <p class="pp-q">قرأتَ ${st.words.length} كلمات في هذه المرحلة.</p></section>
      <div class="pp-modes">
        <button class="pp-mode" type="button" data-again>العب المرحلة مرة أخرى</button>
        <button class="pp-mode" type="button" data-menu>اختر مرحلة أخرى</button>
      </div>`);
    sparkle(root);setStars(st.score);
    root.querySelector('[data-again]').addEventListener('click',()=>start(st.stage.id));
    root.querySelector('[data-menu]').addEventListener('click',menu);
  }

  const gamesMenu=games;
  games=function(...args){
    const out=gamesMenu.apply(this,args);
    const ref=app.querySelector('button[onclick="assembleGame()"]');
    if(ref&&!app.querySelector('button[onclick="picturePath()"]')){
      const b=document.createElement('button');
      b.className='opt';b.setAttribute('onclick','picturePath()');
      b.innerHTML=`<span class="e">${OWL.replace('class="pp-owl-svg"','class="pp-owl-svg" style="width:26px;height:26px;vertical-align:-6px"')}</span>لعبة اقرأ وامشِ — صورة، حروف، وطريق`;
      ref.after(b);
    }
    return out;
  };
  window.picturePath=menu;
})();
