/* Content creation section: carousel post, tap-through stories, reels */
(function () {
  var $ = function (id) { return document.getElementById(id); };

  // ---- feed post carousel ----
  var car = $('ct-car');
  if (car) {
    var n = car.children.length, dots = $('ct-dots'), cnt = $('ct-n'), prev = $('ct-prev'), next = $('ct-next');
    for (var i = 0; i < n; i++) dots.appendChild(document.createElement('i'));
    var idx = function () { return Math.round(car.scrollLeft / car.clientWidth); };
    var go = function (i) { car.scrollTo({ left: Math.max(0, Math.min(n - 1, i)) * car.clientWidth, behavior: 'smooth' }); };
    var upd = function () {
      var i = idx();
      cnt.textContent = (i + 1) + '/' + n;
      [].forEach.call(dots.children, function (d, j) { d.classList.toggle('on', j === i); });
      prev.hidden = i === 0; next.hidden = i === n - 1;
    };
    car.addEventListener('scroll', upd, { passive: true });
    prev.addEventListener('click', function () { go(idx() - 1); });
    next.addEventListener('click', function () { go(idx() + 1); });
    car.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(idx() + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(idx() - 1); }
    });
    upd();
    var like = $('ct-like'), pop = $('ct-pop');
    var setLike = function (on) { like.classList.toggle('liked', on); like.setAttribute('aria-pressed', on); };
    like.addEventListener('click', function () { setLike(!like.classList.contains('liked')); });
    car.addEventListener('dblclick', function () {
      setLike(true); pop.classList.remove('pop'); void pop.offsetWidth; pop.classList.add('pop');
    });
    var save = $('ct-save');
    save.addEventListener('click', function () { save.classList.toggle('saved'); });
  }

  // ---- stories: tap left / right, stickers are tappable ----
  var st = $('ct-st');
  if (st) {
    var fr = st.querySelectorAll('.st-f'), bars = st.querySelectorAll('.st-bars span'), cur = 0, sheet = $('ct-sheet');
    var show = function (i) {
      cur = (i + fr.length) % fr.length;
      [].forEach.call(fr, function (f, j) { f.classList.toggle('on', j === cur); });
      [].forEach.call(bars, function (b, j) { b.classList.toggle('done', j <= cur); });
      sheet.classList.remove('open');
    };
    st.querySelector('.st-tap.l').addEventListener('click', function () { if (sheet.classList.contains('open')) return sheet.classList.remove('open'); show(cur - 1); });
    st.querySelector('.st-tap.r').addEventListener('click', function () { if (sheet.classList.contains('open')) return sheet.classList.remove('open'); show(cur + 1); });
    st.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') show(cur + 1);
      if (e.key === 'ArrowLeft') show(cur - 1);
    });
    $('ct-loc').addEventListener('click', function () { sheet.classList.add('open'); });
    var poll = $('ct-poll');
    [].forEach.call(poll.querySelectorAll('button'), function (b, j) {
      b.addEventListener('click', function () {
        if (poll.classList.contains('voted')) return;
        poll.classList.add('voted'); b.classList.add('pick');
        [].forEach.call(poll.querySelectorAll('button'), function (o) { o.querySelector('em').textContent = o === b ? '100%' : '0%'; });
      });
    });
    show(0);
  }

  // ---- reels: swipe or arrows, tap to play, sound toggle ----
  var rl = $('ct-rl');
  if (rl) {
    var items = rl.querySelectorAll('.rl-item'), lab = $('ct-rlab'), snd = $('ct-snd'), muted = true, ri = 0;
    var vids = [].map.call(items, function (it) { return it.querySelector('video'); });
    var stopAll = function (except) { vids.forEach(function (v, j) { if (j !== except) { v.pause(); items[j].classList.remove('playing'); } }); };
    vids.forEach(function (v, j) {
      v.addEventListener('click', function () {
        if (v.paused) { stopAll(j); v.muted = muted; var p = v.play(); if (p && p.catch) p.catch(function () {}); items[j].classList.add('playing'); }
        else { v.pause(); items[j].classList.remove('playing'); }
      });
    });
    var setLab = function () {
      var it = items[ri];
      lab.innerHTML = '';
      var b = document.createElement('b'); b.textContent = it.dataset.t; lab.appendChild(b);
      lab.appendChild(document.createTextNode(it.dataset.s + ' · ' + (ri + 1) + '/' + items.length));
    };
    rl.addEventListener('scroll', function () {
      var i = Math.round(rl.scrollLeft / rl.clientWidth);
      if (i !== ri) { ri = i; stopAll(-1); setLab(); }
    }, { passive: true });
    var rgo = function (i) { rl.scrollTo({ left: Math.max(0, Math.min(items.length - 1, i)) * rl.clientWidth, behavior: 'smooth' }); };
    $('ct-rprev').addEventListener('click', function () { rgo(ri - 1); });
    $('ct-rnext').addEventListener('click', function () { rgo(ri + 1); });
    snd.addEventListener('click', function () {
      muted = !muted;
      vids.forEach(function (v) { v.muted = muted; });
      snd.querySelector('use').setAttribute('href', muted ? '#ct-mute' : '#ct-sound');
      snd.setAttribute('aria-label', muted ? 'Turn sound on' : 'Turn sound off');
    });
    setLab();
  }
})();
