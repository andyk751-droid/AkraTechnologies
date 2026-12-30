/* Screens that slide over each other, plus tap-to-open panels */
(function(){
  var head = document.querySelector('.site-head'), main = document.getElementById('main');
  var cards = Array.prototype.slice.call(main.children).filter(function(e){ return e.classList.contains('screen-card'); });
  function size(){
    var h = head.offsetHeight;
    document.documentElement.style.setProperty('--head', h + 'px');
    /* a screen taller than the window scrolls all the way through before the next one covers it */
    cards.forEach(function(c){ c.style.top = Math.min(h, window.innerHeight - c.offsetHeight) + 'px'; });
  }
  function flowTop(el){
    var y = main.offsetTop;
    for (var i = 0; i < cards.length && cards[i] !== el; i++) y += cards[i].offsetHeight;
    return y - head.offsetHeight;
  }
  function go(id){
    var el = document.getElementById(id);
    if (cards.indexOf(el) < 0) return false;
    window.scrollTo(0, Math.max(0, flowTop(el)));
    return true;
  }
  document.addEventListener('click', function(e){
    var a = e.target.closest('a[href^="#"]'), o = e.target.closest('[data-open]');
    if (a && go(a.getAttribute('href').slice(1))) { e.preventDefault(); history.replaceState(null, '', a.getAttribute('href')); }
    if (o) { var d = document.getElementById(o.dataset.open); d.showModal(); d.querySelector('.panel-body').scrollTop = 0; }
    if (e.target.closest('[data-close]') || e.target.matches('dialog.panel')) e.target.closest('dialog').close();
  });
  document.querySelectorAll('dialog.panel').forEach(function(d){
    d.addEventListener('close', function(){ d.querySelectorAll('video[controls]').forEach(function(v){ v.pause(); }); });
  });
  /* keyboard users: bring a covered screen back into view when it takes focus */
  main.addEventListener('focusin', function(e){
    var c = e.target.closest('.screen-card');
    if (c && e.target.matches(':focus-visible') && c.getBoundingClientRect().top <= head.offsetHeight) go(c.id);
  });
  var reel = document.getElementById('reel');
  if (reel && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { reel.removeAttribute('autoplay'); reel.pause(); }
  /* old links that carried a form choice now go to the form page */
  if (/[?&]need=/.test(location.search)) location.replace('contact/' + location.search);
  /* old section links now have their own pages */
  var moved = {'#work': 'examples/', '#prices': 'prices/'}[location.hash];
  if (moved) location.replace(moved);
  window.addEventListener('resize', size);
  window.addEventListener('load', function(){ size(); if (location.hash) go(location.hash.slice(1)); });
  if (window.ResizeObserver) { var ro = new ResizeObserver(size); cards.forEach(function(c){ ro.observe(c); }); }
  size();
})();
