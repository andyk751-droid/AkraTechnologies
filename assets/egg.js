/* Easter egg: tap the moon for "Night School", a short moon and owl quiz */
(function(){
  var btn = document.getElementById('moon-egg'), d = document.getElementById('egg');
  if (!btn || !d) return;
  if (!d.showModal) { btn.hidden = true; return; } /* very old browsers: no quiz */
  var step = d.querySelector('.egg-step'), q = d.querySelector('.egg-q'), list = d.querySelector('.egg-choices'),
      why = d.querySelector('.egg-why'), next = d.querySelector('.egg-next'),
      clip = d.querySelector('.egg-clip'), still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* the first answer in each list is the right one; the order is shuffled on screen */
  var bank = [
    ['Why does the moon shine?', ['It reflects sunlight', 'It makes its own light', 'It reflects light from the stars'], 'The moon has no light of its own. What we call moonlight is sunlight bouncing off its surface.'],
    ['How far can an owl turn its head in either direction?', ['About 270 degrees', 'About 90 degrees', 'All the way around, 360 degrees'], 'That is three quarters of a full circle. Extra neck bones and special blood vessels make it possible.'],
    ['Why do we always see the same side of the moon?', ['It spins once for each trip around Earth', 'It does not spin at all', 'The other side is always dark'], 'Its spin and its orbit take the same time. The far side still gets sunlight.'],
    ['Why can many owls fly almost silently?', ['Soft, fringed feathers', 'They only glide and never flap', 'Their bones absorb sound'], 'Comb-like edges and a velvety surface on the feathers break up the rush of air.'],
    ['About how long is it from one new moon to the next?', ['29 and a half days', '7 days', '365 days'], 'That cycle of phases is where the idea of a month comes from.'],
    ['How does an owl look to the side?', ['It turns its whole head', 'It rolls its eyes', 'It has a third eye'], 'An owl\u2019s eyes are shaped like tubes and stay fixed in place, so the head does the moving.']
  ];
  var order, at, score;
  clip.addEventListener('error', function(){ if (clip.getAttribute('src')) clip.hidden = true; }); /* can't play here: show the words only */
  function stopClip(){ clip.pause(); clip.hidden = true; clip.removeAttribute('src'); clip.load(); }
  /* one short animation per question, shown with the explanation so it gives nothing away */
  function playClip(item){
    clip.src = 'assets/quiz/q' + (bank.indexOf(item) + 1) + '.mp4';
    clip.setAttribute('aria-label', 'Animation: ' + item[2]);
    clip.controls = still; clip.hidden = false;
    if (!still) { var p = clip.play(); if (p) p.catch(function(){ clip.controls = true; }); }
  }
  function shuffle(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function ask(){
    var item = order[at];
    step.textContent = 'Question ' + (at + 1) + ' of ' + order.length;
    q.textContent = item[0]; why.textContent = ''; next.hidden = true; stopClip(); list.textContent = '';
    shuffle(item[1]).forEach(function(text){
      var b = document.createElement('button'); b.type = 'button'; b.textContent = text;
      b.addEventListener('click', function(){ answer(b, item); });
      list.appendChild(b);
    });
    q.focus();
  }
  function answer(picked, item){
    var right = picked.textContent === item[1][0]; if (right) score++;
    Array.prototype.forEach.call(list.children, function(b){
      b.disabled = true;
      if (b.textContent === item[1][0]) { b.className = 'right'; b.textContent += ' \u2713'; }
    });
    if (!right) { picked.className = 'wrong'; picked.textContent += ' \u2717'; }
    /* keep the right answer and the picked one, so the clip has room */
    Array.prototype.forEach.call(list.children, function(b){ if (!b.className) b.hidden = true; });
    playClip(item);
    why.textContent = (right ? 'Correct. ' : 'Not quite. ') + item[2];
    next.textContent = at === order.length - 1 ? 'See your score' : 'Next question';
    next.hidden = false; next.focus();
  }
  function done(){
    stopClip();
    step.textContent = 'Class dismissed';
    q.textContent = 'You got ' + score + ' of ' + order.length + '.';
    list.textContent = ''; why.textContent = 'Educate. Illuminate. Inspire.';
    next.textContent = 'Play again'; q.focus();
  }
  function start(){ order = shuffle(bank); at = 0; score = 0; ask(); }
  next.addEventListener('click', function(){
    if (at === order.length) return start();
    at++; if (at === order.length) done(); else ask();
  });
  btn.addEventListener('click', function(){ d.showModal(); start(); });
  d.addEventListener('click', function(e){ if (e.target === d || e.target.closest('.egg-close')) d.close(); });
  d.addEventListener('close', stopClip);
})();
