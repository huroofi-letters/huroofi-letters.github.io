/* Five first-attempt items alongside the existing picture-based practice. */
document.addEventListener('DOMContentLoaded', () => {
  const practice = window.missingLetterGame;
  const rounds = [
    ['','مَر','ق','ص','قَمَر','ق'],
    ['شَمْـ','','س','ج','شَمْس','ش'],
    ['كِـ','ـاب','ت','ش','كِتَاب','ك'],
    ['','د','ي','ظ','يَد','ي'],
    ['عِـ','ـب','ن','ث','عِنَب','ع']
  ];
  let wordAudio;
  function stopWord(){if(wordAudio){wordAudio.pause();wordAudio=null;}}
  function playWord(key){
    stopWord();
    wordAudio=new Audio(WAUD[key]);
    wordAudio.play().catch(()=>{});
  }
  const header = (title, back, detail='') => `<div class="top"><button id="mf-back" class="sp" aria-label="${back}">›</button><h3>${title}</h3>${detail || '<span></span>'}</div>`;
  const click = (id, f) => {document.getElementById(id).onclick=f;};
  const start = () => {
    const items = sh(rounds);
    const k = kid();
    let i=0, score=0;
    function finish(){
      stopWord();
      show(header('تحدّي الحرف الناقص','اختر طريقة اللعب')+`<div class="card" style="text-align:center"><p class="sub">نتيجتك من أول محاولة</p><h2 id="mf-result" dir="ltr" style="font-size:48px;line-height:1.4;color:var(--teal2)">${score} / 5</h2><p class="sub">أجبتَ عن الكلمات الخمس!</p></div><button id="mf-play-again" class="btn">العب من جديد</button><button id="mf-modes" class="btn alt">اختر طريقة اللعب</button>`);
      click('mf-back',modes);click('mf-modes',modes);click('mf-play-again',start);
    }
    function turn(){
      stopWord();
      const [left,right,letter,distractor,word,voiceKey]=items[i];
      const opts=sh([letter,distractor]);
      const step=header('تحدّي الحرف الناقص','اختر طريقة اللعب',`<bdi class="stars" dir="ltr">${i+1} / 5</bdi>`);
      show(step+`<p class="sub">اقرأ الكلمة واختر الحرف الناقص. لكلّ كلمة محاولة واحدة.</p><div class="card" id="mf-word" dir="rtl" style="text-align:center;font-weight:800;font-size:clamp(45px,13vw,68px);line-height:1.65;color:var(--ink)"></div><div id="mf-choices" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px">${opts.map(c=>`<button class="ch" type="button">${c}</button>`).join('')}</div><p class="sub" id="mf-feedback" role="status" style="min-height:2.4em"></p><button id="mf-next" class="btn" style="display:none">${i===4?'اعرض النتيجة':'الكلمة التالية'}</button><button id="mf-listen" class="btn alt" style="display:none">اسمع الكلمة</button>`);
      const wordEl=document.getElementById('mf-word');
      const blank=document.createElement('span');
      blank.textContent='؟';blank.setAttribute('aria-label','حرف ناقص');
      blank.style.cssText='display:inline-block;min-width:1em;line-height:1.15;background:#fff1b8;border:3px solid #f59e0b;border-radius:14px;margin:0 3px';
      wordEl.replaceChildren(left,blank,right);
      const choices=[...document.querySelectorAll('#mf-choices button')];
      click('mf-back',modes);
      click('mf-next',()=>{++i===5 ? finish() : turn();});
      click('mf-listen',()=>playWord(voiceKey));
      let answered=false;
      choices.forEach((btn,n)=>btn.onclick=()=>{
        if(answered)return;
        answered=true;
        choices.forEach((b,j)=>{b.disabled=true;if(opts[j]===letter)b.classList.add('ok');});
        wordEl.textContent=word;
        const right=opts[n]===letter;
        if(right){++score;if(k){++k.stars;save();}good();}
        else{btn.style.background='#fee2e2';btn.style.color='#991b1b';}
        document.getElementById('mf-feedback').textContent=right?'أحسنت!':`الحرف الصحيح هو ${letter}.`;
        document.getElementById('mf-next').style.removeProperty('display');
        const listen=document.getElementById('mf-listen');
        if(WAUD[voiceKey])listen.style.removeProperty('display');
      });
    }
    turn();
  };
  function modes(){
    stopWord();
    show(header('لعبة الحرف الناقص','العودة إلى الألعاب')+`<p class="sub">كيف تحبّ أن تلعب؟</p><button id="mf-practice" class="opt">تدرّب مع الصور <span class="small">6 كلمات · يمكنك إعادة المحاولة</span></button><button id="mf-challenge" class="opt">تحدّي 5 كلمات <span class="small">محاولة واحدة لكلّ كلمة · نتيجة من 5</span></button>`);
    click('mf-back',games);
    click('mf-practice',practice);
    click('mf-challenge',start);
  }
  window.missingLetterGame=modes;
});
