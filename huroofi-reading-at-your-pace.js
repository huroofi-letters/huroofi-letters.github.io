/* Huroofi: child-paced rounds for the existing اقرأ واختر game. */
(()=>{
  'use strict';
  if(typeof readChooseGame!=='function'||typeof RC_ALL==='undefined') return;
  const audioIcon='<svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/></svg>';
  const targetPool=RC_ALL.filter(w=>w[0]!=='وَرْدَة'); // No recorded prompt or standalone word in the game's existing banks.
  const ask=w=>'فين كلمة '+w[0]+'؟';
  let audio=null, game=null, watcher=null;
  const style=document.createElement('style');
  style.textContent=`#rc-paced{width:100%;max-width:500px;margin:0 auto;color:var(--ink)}
  #rc-paced .rc-head{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:6px;text-align:center;margin:0 0 12px}
  #rc-paced .rc-head h3{margin:0}#rc-paced .rc-back{width:44px;height:44px;padding:0;line-height:1}
  #rc-paced .rc-progress{display:flex;flex-direction:column;gap:7px;text-align:center;color:#435476;font-size:14px;font-weight:800;margin:0 auto 14px}
  #rc-paced progress{display:block;width:100%;height:9px;border:0;border-radius:99px;appearance:none;background:#e9e8ff;overflow:hidden;color:var(--teal2)}
  #rc-paced progress::-webkit-progress-bar{background:#e9e8ff}#rc-paced progress::-webkit-progress-value{background:var(--teal2)}#rc-paced progress::-moz-progress-bar{background:var(--teal2)}
  #rc-paced .rc-panel{padding:14px 10px 12px;text-align:center;margin:0 0 12px}
  #rc-paced .rc-panel h2{font-size:clamp(20px,5.8vw,26px);line-height:1.5;margin:0 0 5px}
  #rc-paced p{margin:0 0 9px;line-height:1.5}#rc-paced .rc-list{display:grid;gap:8px}
  #rc-paced .rc-word{min-height:58px;line-height:1.5;font-size:clamp(29px,9vw,39px);font-weight:800;padding:3px 8px}
  #rc-paced .rc-word.rc-tried{border-color:#c4ccdc;background:#f1f4fa;color:#566785;opacity:1}
  #rc-paced .rc-word.rc-correct{border-color:#228869;background:#e5f7eb;color:#15513e;opacity:1}
  #rc-paced .rc-word:disabled:not(.rc-correct):not(.rc-tried){opacity:.6}
  #rc-paced .rc-audio{display:inline-flex;justify-content:center;align-items:center;gap:7px;width:auto;min-height:44px;padding:6px 13px;margin:2px auto 0;font-size:16px}
  #rc-paced .rc-feedback{min-height:25px;margin:7px 0 0;text-align:center;font-weight:750;color:#27566a}
  #rc-paced .rc-next{display:block;width:100%;min-height:48px;margin:9px 0 0}#rc-paced .rc-next[hidden]{display:none}
  #rc-paced .rc-error{font-size:13px;color:#804239;margin:5px 0 0}`;
  document.head.append(style);
  function stop(){if(audio){audio.pause();audio=null;}}
  function play(key,root){
    stop();
    const source=ML_AUD?.[key], err=root.querySelector('.rc-error');
    const fail=()=>{if(root.isConnected)err.hidden=false;};
    err.hidden=true;
    if(!source){fail();return;}
    const a=new Audio(source);audio=a;
    a.onerror=()=>{if(a===audio)fail();};a.play()?.catch(()=>{if(a===audio)fail();});
  }
  function leave(){stop();game=null;games();}
  function heading(){return '<header class="rc-head"><button class="sp rc-back" type="button" aria-label="رجوع إلى الألعاب">›</button><h3>اقرأ واختر</h3><span></span></header>';}
  function round(){
    const st=game,w=st.words[st.i], n=st.i+1,total=st.words.length;
    const cards=sh([w,...sh(RC_ALL.filter(x=>x[0]!==w[0])).slice(0,2)]);
    show(`<section id="rc-paced" dir="rtl">${heading()}
      <label class="rc-progress">الجولة ${n} من ${total}<progress value="${n-1}" max="${total}"></progress></label>
      <section class="card rc-panel"><h2>اسمع، ثم اختر الكلمة</h2><p>اقرأ الاختيارات على مهل.</p><button type="button" class="btn alt rc-audio">${audioIcon}<span>اسمع السؤال</span></button><p class="rc-error" role="status" hidden>الصوت غير جاهز. جرّب زرّ الاستماع مرة أخرى.</p></section>
      <div class="rc-list">${cards.map((c,i)=>`<button type="button" class="ch rc-word" data-rc="${i}">${c[0]}</button>`).join('')}</div>
      <p class="rc-feedback" role="status" aria-live="polite"></p>
      <button type="button" class="btn rc-next" hidden>${n===total?'شاهد النتيجة':'الكلمة التالية'}</button></section>`);
    const root=document.getElementById('rc-paced'), replay=root.querySelector('.rc-audio'), feedback=root.querySelector('.rc-feedback'), next=root.querySelector('.rc-next');
    watcher?.disconnect();const watch=new MutationObserver(()=>{if(!root.isConnected){watch.disconnect();stop();}});watch.observe(app,{childList:true});watcher=watch;
    const buttons=[...root.querySelectorAll('.rc-word')];let solved=false;
    root.querySelector('.rc-back').onclick=leave;
    replay.onclick=()=>play(solved?w[0]:ask(w),root);
    buttons.forEach((b,i)=>b.onclick=()=>{
      if(solved)return;
      if(cards[i]!==w){b.classList.add('rc-tried');b.disabled=true;feedback.textContent='حاول مرة أخرى. يمكنك سماع السؤال من جديد.';replay.focus({preventScroll:true});return;}
      solved=true;buttons.forEach(x=>x.disabled=true);b.classList.add('rc-correct');
      st.score++;st.k.stars++;save();root.querySelector('progress').value=n;
      root.querySelector('h2').textContent='اقرأ الكلمة';root.querySelector('.rc-panel p').hidden=true;
      feedback.textContent='أحسنت! اقرأها بصوتك.';
      replay.querySelector('span').textContent='اسمع الكلمة';next.hidden=false;
      replay.focus({preventScroll:true});play(w[0],root);
    });
    next.onclick=()=>{if(!solved||game!==st||!root.isConnected)return;stop();if(++st.i<total)round();else finishRound();};
    replay.click();
  }
  function finishRound(){
    const st=game;
    show(`<section id="rc-paced" dir="rtl">${heading()}<section class="card rc-panel"><h2>أحسنت!</h2><p>قرأتَ ${st.score} من ${st.words.length} كلمات.</p></section><button type="button" class="btn rc-next">العب مرة أخرى</button></section>`);
    const root=document.getElementById('rc-paced');root.querySelector('.rc-back').onclick=leave;
    root.querySelector('.rc-next').onclick=readChooseGame;
  }
  readChooseGame=function(){
    stop();say([]);if(mlA){mlA.onended=null;mlA.onerror=null;mlA.pause();}
    game={words:sh(targetPool).slice(0,8),i:0,score:0,k:kid()};round();
  };
})();
