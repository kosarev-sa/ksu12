(function () {
  'use strict';

  /* ── Гирлянда ── */
  var garland = document.getElementById('garland');
  if (garland) {
    var colors = ['#ff5fa8', '#b07ce0', '#ff1f3d', '#7de8f5', '#ffd166'];
    for (var i = 0; i < 26; i++) {
      var b = document.createElement('i');
      b.className = 'bulb';
      var c = colors[i % colors.length];
      b.style.background = c;
      b.style.boxShadow = '0 0 10px ' + c + ', 0 0 22px ' + c + '66';
      b.style.animationDelay = (i % 7) * 0.35 + 's';
      garland.appendChild(b);
    }
  }

  /* ── Споры ── */
  document.querySelectorAll('[data-spores]').forEach(function (box) {
    var n = parseInt(box.getAttribute('data-spores'), 10) || 20;
    for (var i = 0; i < n; i++) {
      var s = document.createElement('i');
      s.className = 'spore';
      var size = 3 + Math.random() * 3.5;
      s.style.width = size + 'px';
      s.style.height = size + 'px';
      s.style.left = Math.random() * 100 + '%';
      s.style.animationDuration = (9 + Math.random() * 15) + 's';
      s.style.animationDelay = (-Math.random() * 24) + 's';
      s.style.opacity = (0.25 + Math.random() * 0.55).toFixed(2);
      box.appendChild(s);
    }
  });

  /* ── Стена алфавита в подвале ── */
  var wall = document.getElementById('alphabet');
  if (wall) {
    var letters = 'АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЩЭЮЯ'.split('');
    var lit = { 'К': 1, 'С': 1, 'Ю': 1 };
    letters.forEach(function (ch) {
      var sp = document.createElement('span');
      sp.textContent = ch;
      if (lit[ch]) sp.className = 'lit';
      wall.appendChild(sp);
    });
  }

  /* ── Появление при скролле ── */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('visible'); });
  }

  /* ── Обратный отсчёт до 11 декабря ── */
  var cd = document.getElementById('countdown');
  if (cd) {
    cd.hidden = false;
    var cdLabel = document.getElementById('cd-label');
    var cdValue = document.getElementById('cd-value');
    var now = new Date();
    var target = new Date(2026, 11, 11);
    var next = new Date(2026, 11, 12);
    var DAY = 86400000;
    var plural = function (n, forms) {
      var n10 = n % 10, n100 = n % 100;
      if (n10 === 1 && n100 !== 11) return forms[0];
      if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return forms[1];
      return forms[2];
    };
    if (now >= target && now < next) {
      cdLabel.textContent = 'Премьера состоялась:';
      cdValue.textContent = 'С ДНЁМ РОЖДЕНИЯ, КСЮША!';
    } else if (now < target) {
      var days = Math.ceil((target - now) / DAY);
      cdValue.textContent = days + ' ' + plural(days, ['день', 'дня', 'дней']);
    } else {
      cdLabel.textContent = 'Ксюше уже 12 —';
      cdValue.textContent = '12-й сезон идёт';
    }
  }

  /* ── Лайтбокс ── */
  var lb = document.getElementById('lightbox');
  if (lb) {
    var items = [];
    document.querySelectorAll('.ph-btn').forEach(function (btn) {
      var fig = btn.closest('.polaroid');
      var cap = fig ? fig.querySelector('figcaption') : null;
      items.push({ src: btn.getAttribute('data-full'), cap: cap ? cap.textContent : '' });
      btn.addEventListener('click', function () { open(items.indexOf(itemOf(btn))); });
    });
    function itemOf(btn) {
      for (var i = 0; i < items.length; i++) {
        if (btn.getAttribute('data-full') === items[i].src) return items[i];
      }
      return items[0];
    }
    var lbImg = document.getElementById('lbImg');
    var lbCap = document.getElementById('lbCap');
    var idx = 0;
    function open(i) {
      idx = (i + items.length) % items.length;
      lbImg.src = items[idx].src;
      lbImg.alt = items[idx].cap;
      lbCap.textContent = items[idx].cap;
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function close() {
      lb.classList.remove('open');
      document.body.style.overflow = '';
    }
    function step(d) { open(idx + d); }
    document.getElementById('lbClose').addEventListener('click', close);
    document.getElementById('lbPrev').addEventListener('click', function () { step(-1); });
    document.getElementById('lbNext').addEventListener('click', function () { step(1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });
  }

  /* ── Пасхалка: перевернуть мир ── */
  var flipBtn = document.getElementById('flipBtn');
  if (flipBtn) {
    var flipTimer = null;
    flipBtn.addEventListener('click', function () {
      document.body.classList.add('flip');
      clearTimeout(flipTimer);
      flipTimer = setTimeout(function () {
        document.body.classList.remove('flip');
      }, 5200);
    });
  }
})();
