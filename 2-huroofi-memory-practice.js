/* Memory practice: keep existing letter/word selection and reward. */
window.memoryGame = function () {
  const k = kid();
  if (!k || k.done.length < 4) return games();
  const words = readable(k.done);
  const useWords = words.length >= 4 && Math.random() < .5;
  const pairs = useWords ? pick(words, 4).map(w => [w[0], w[1]]) : pick(k.done, 4).map(c => [c, byC[c].emoji]);
  const cards = sh(pairs.flatMap(([label, image], i) => [{i, value:label}, {i, value:image}]));
  let open = null, waiting = false, matched = 0;
  const pairType = useWords ? 'الكلمة' : 'الحرف';
  show(`<div class="top"><button class="sp" aria-label="العودة إلى الألعاب" onclick="games()">›</button><h3>لعبة الذاكرة</h3><span></span></div>
  <p class="sub">اقلب بطاقتين وطابق ${pairType} مع صورته.</p>
  <div class="card" style="text-align:center;padding:10px 12px;font-weight:800;color:var(--teal2)">الأزواج المطابَقة: <bdi id="mem-count">0 / 4</bdi></div>
  <div class="mem" id="mm" style="grid-template-columns:repeat(4,minmax(0,1fr))">${cards.map((_,i)=>`<button type="button" style="font-size:clamp(16px,5vw,28px);line-height:1.25;padding:2px" aria-label="البطاقة ${i+1}: مخفية">؟</button>`).join('')}</div>
  <p class="sub" id="mfb" role="status" style="min-height:2.3em"></p>
  <button class="btn alt" id="mem-replay" hidden style="display:none">العب مرة أخرى</button>`);
  const board = document.getElementById('mm');
  const feedback = document.getElementById('mfb');
  const count = document.getElementById('mem-count');
  const replay = document.getElementById('mem-replay');
  const buttons = Array.from(board.querySelectorAll('button'));
  const state = (i, label, text, className) => {
    buttons[i].className = className;
    buttons[i].textContent = text;
    buttons[i].setAttribute('aria-label', `البطاقة ${i+1}: ${label}`);
  };
  replay.onclick = () => window.memoryGame();
  say('لعبة الذاكرة: طابق '+ pairType +' مع صورته');
  buttons.forEach((btn, i) => btn.onclick = () => {
    if (waiting || open === i || btn.disabled || !board.isConnected) return;
    state(i, cards[i].value, cards[i].value, 'open');
    if (open === null) {
      open = i;
      feedback.textContent = 'اختر البطاقة الثانية.';
      return;
    }
    const j = open;
    open = null;
    if (cards[i].i !== cards[j].i) {
      waiting = true;
      feedback.textContent = 'ليستا زوجًا. حاول مرة أخرى!';
      setTimeout(() => {
        if (!board.isConnected) return;
        [i, j].forEach(n => state(n, 'مخفية', '؟', ''));
        waiting = false;
      }, 850);
      return;
    }
    [i, j].forEach(n => {
      state(n, 'مطابَقة: '+cards[n].value, cards[n].value, 'done');
      buttons[n].disabled = true;
    });
    count.textContent = `${++matched} / 4`;
    good();
    const text = pairs[cards[i].i][0];
    say(byC[text] ? byC[text].name : text);
    if (matched === 4) {
      confetti();
      k.stars += 3;
      save();
      feedback.textContent = 'رائع! طابقت كل البطاقات! +3 نجوم';
      replay.hidden = false;
      replay.style.removeProperty('display');
    } else {
      feedback.textContent = 'أحسنت! وجدت زوجًا.';
    }
  });
};
