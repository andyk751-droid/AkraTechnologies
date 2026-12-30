/* Easter egg: tap the moon to play "Night Flight" */
(function(){
  var btn = document.getElementById('moon-egg'), d = document.getElementById('egg');
  if (!btn || !d || !d.showModal) return;
  var cv = d.querySelector('canvas'), c = cv.getContext('2d'), note = d.querySelector('.egg-note'), again = d.querySelector('.egg-again');
  var W = 360, H = 480, owl = new Image(); owl.src = 'assets/owl-pro.webp';
  var x, aim, stars, score, left, last, spawn, raf = 0, keys = {};
  function best(v){
    try { if (v !== undefined) localStorage.setItem('akra-stars', v); return +localStorage.getItem('akra-stars') || 0; }
    catch (e) { return v || 0; }
  }
  function star(sx, sy, r){
    c.beginPath();
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r;
      c.lineTo(sx + Math.cos(a) * q, sy + Math.sin(a) * q);
    }
    c.closePath(); c.fill();
  }
  function draw(){
    c.clearRect(0, 0, W, H);
    c.fillStyle = '#F2B33D'; c.shadowColor = '#F2B33D'; c.shadowBlur = 12;
    stars.forEach(function(s){ star(s.x, s.y, 13); });
    c.shadowBlur = 0;
    var w = 78, h = owl.naturalWidth ? w * owl.naturalHeight / owl.naturalWidth : w;
    if (owl.naturalWidth) c.drawImage(owl, x - w / 2, H - h - 10, w, h);
    c.fillStyle = '#fff'; c.font = '700 18px Archivo, sans-serif';
    c.textAlign = 'left'; c.fillText('Stars ' + score, 14, 28);
    c.textAlign = 'right'; c.fillText(Math.ceil(left) + 's', W - 14, 28);
  }
  function tick(t){
    var dt = Math.min(.05, (t - last) / 1000 || 0); last = t; left -= dt; spawn -= dt;
    if (keys.ArrowLeft) aim -= 360 * dt;
    if (keys.ArrowRight) aim += 360 * dt;
    aim = Math.max(40, Math.min(W - 40, aim));
    x += (aim - x) * Math.min(1, dt * 14);
    if (spawn <= 0) { stars.push({x: 20 + Math.random() * (W - 40), y: -14, v: 120 + Math.random() * 80 + (30 - left) * 4}); spawn = .55; }
    stars = stars.filter(function(s){
      s.y += s.v * dt;
      if (s.y > H - 100 && s.y < H - 30 && Math.abs(s.x - x) < 44) { score++; return false; }
      return s.y < H + 20;
    });
    if (left <= 0) { left = 0; draw(); return over(); }
    draw(); raf = requestAnimationFrame(tick);
  }
  function over(){
    var was = best(), top = Math.max(was, score); if (score > was) best(score);
    note.textContent = 'You caught ' + score + (score === 1 ? ' star' : ' stars') + '. Best: ' + top + '. Educate. Illuminate. Inspire.';
    again.hidden = false; again.focus();
  }
  function start(){
    cancelAnimationFrame(raf);
    x = aim = W / 2; stars = []; score = 0; left = 30; spawn = .3; last = performance.now(); keys = {};
    note.textContent = 'Catch the falling stars. Drag, or use the arrow keys.'; again.hidden = true;
    raf = requestAnimationFrame(tick);
  }
  function point(e){ var r = cv.getBoundingClientRect(); aim = (e.clientX - r.left) * W / r.width; }
  cv.addEventListener('pointerdown', point);
  cv.addEventListener('pointermove', point);
  d.addEventListener('keydown', function(e){ if (/^Arrow(Left|Right)$/.test(e.key)) { keys[e.key] = true; e.preventDefault(); } });
  d.addEventListener('keyup', function(e){ keys[e.key] = false; });
  btn.addEventListener('click', function(){ d.showModal(); start(); });
  again.addEventListener('click', start);
  d.addEventListener('click', function(e){ if (e.target === d || e.target.closest('.egg-close')) d.close(); });
  d.addEventListener('close', function(){ cancelAnimationFrame(raf); });
})();
