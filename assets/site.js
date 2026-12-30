/* Layered scroll motion and the Main Street window lights */
(function(){
  var wins = Array.prototype.slice.call(document.querySelectorAll('.win'));
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var layers = document.querySelectorAll('[data-speed]'), drift = document.querySelectorAll('[data-drift]');
  var order = wins.map(function(_, i){ return (i * 17) % wins.length; }), queued = false;
  function light(n){ wins.forEach(function(w, i){ w.classList.toggle('on', order[i] < n); }); }
  if (still) { light(wins.length); return; }
  /* touch screens scroll faster than a script can move layers, so there the scene just scrolls with the page */
  var touch = window.matchMedia && window.matchMedia('(pointer:coarse)').matches;
  function move(){
    queued = false;
    var y = window.scrollY, h = window.innerHeight;
    if (!touch && y < h * 1.5) layers.forEach(function(el){ el.style.setProperty('--y', (y * el.dataset.speed).toFixed(1) + 'px'); });
    light(Math.round(wins.length * Math.min(1, .3 + y / 320)));
    drift.forEach(function(el){
      var r = el.parentNode.getBoundingClientRect();
      if (r.bottom > 0 && r.top < h) el.style.setProperty('--y', ((r.top + r.height / 2 - h / 2) * -.35).toFixed(1) + 'px');
    });
  }
  function ask(){ if (!queued) { queued = true; requestAnimationFrame(move); } }
  window.addEventListener('scroll', ask, {passive:true});
  window.addEventListener('resize', ask);
  move();
})();
