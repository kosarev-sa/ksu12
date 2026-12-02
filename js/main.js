(function () {
  'use strict';

  /* ── Ссылки на стикеры (в превью пути заменены на data:URI) ── */
  var AS = {};
  ['asDemo', 'asPiggy', 'asCatB', 'asNum', 'asDemo2', 'asCat2', 'asHeart'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) AS[id] = el.src;
  });

  /* ── Иконка вкладки (надёжно работает и во фрагменте-превью) ── */
  if (!document.querySelector('head link[rel="icon"]')) {
    var fav = document.createElement('link');
    fav.rel = 'icon';
    fav.href = "data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20100%20100'%3E%3Cpath%20d='M50%2088%20C20%2062%206%2044%206%2028%20A22%2022%200%200%201%2050%2020%20A22%2022%200%200%201%2094%2028%20C94%2044%2080%2062%2050%2088%20Z'%20fill='%23ff5fa8'/%3E%3C/svg%3E";
    document.head.appendChild(fav);
  }

  /* ── Пасхалка № 1: буквы имени КСЮША → KSU12 ── */
  document.querySelectorAll('.ltr').forEach(function (l) {
    l.addEventListener('click', function () {
      l.classList.toggle('on');
      if (window.__eggFound && document.querySelectorAll('.ltr').length > 0 &&
          document.querySelectorAll('.ltr.on').length === document.querySelectorAll('.ltr').length) {
        window.__eggFound('ksu12', 'Пасхалка № 1: КСЮША → KSU12! Все буквы встали на место.');
      }
    });
  });

  /* ── Гирлянда ── */
  var garland = document.getElementById('garland');
  if (garland) {
    var colors = ['#ff5fa8', '#b07ce0', '#ff1f3d', '#7de8f5', '#ffd166'];
    var bulbCount = (window.innerWidth < 600) ? 14 : 26;
    for (var i = 0; i < bulbCount; i++) {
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
      var size = box.classList.contains('ash') ? 3.5 + Math.random() * 4.5 : 3 + Math.random() * 3.5;
      s.style.width = size + 'px';
      s.style.height = size + 'px';
      s.style.left = Math.random() * 100 + '%';
      s.style.animationDuration = (9 + Math.random() * 15) + 's';
      s.style.animationDelay = (-Math.random() * 24) + 's';
      s.style.opacity = (0.25 + Math.random() * 0.55).toFixed(2);
      box.appendChild(s);
    }
  });

  /* ── Стены алфавита (шапка + подвал) ── */
  document.querySelectorAll('[data-alphabet]').forEach(function (wall) {
    var letters = 'АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЩЭЮЯ'.split('');
    var lit = { 'К': 1, 'С': 1, 'Ю': 1 };
    letters.forEach(function (ch) {
      var sp = document.createElement('span');
      sp.textContent = ch;
      if (lit[ch]) sp.className = 'lit';
      wall.appendChild(sp);
    });
  });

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
    var DAY = 86400000;
    var plural = function (n, forms) {
      var n10 = n % 10, n100 = n % 100;
      if (n10 === 1 && n100 !== 11) return forms[0];
      if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return forms[1];
      return forms[2];
    };
    var updateCountdown = function () {
      var now = new Date();
      var target = new Date(2026, 11, 11);
      var next = new Date(2026, 11, 12);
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
    };
    updateCountdown();
    setInterval(updateCountdown, 300000);
  }

  /* ── Лайтбокс ── */
  var lb = document.getElementById('lightbox');
  if (lb) {
    var items = [];
    document.querySelectorAll('.ph-btn').forEach(function (btn) {
      var fig = btn.closest('.polaroid');
      var capEl = fig ? fig.querySelector('figcaption') : null;
      items.push({ src: btn.getAttribute('data-full'), cap: btn.getAttribute('data-cap') || (capEl ? capEl.textContent : '') });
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
  try {
    var flipBtn = document.getElementById('flipBtn');
    if (flipBtn) {
      var flipTimer = null;
      var flipLabel = flipBtn.querySelector('.flip-label');
      var flipBack = function () {
        document.body.classList.remove('flip');
        if (flipLabel) flipLabel.textContent = 'Перевернуть мир';
      };
      flipBtn.addEventListener('click', function () {
        if (document.body.classList.contains('flip')) {
          clearTimeout(flipTimer);
          flipBack();
          return;
        }
        document.body.classList.add('flip');
        if (flipLabel) flipLabel.textContent = 'Вернуть как было…';
        clearTimeout(flipTimer);
        flipTimer = setTimeout(flipBack, 5200);
      });
    }
  } catch (e) { console.error('flip:', e); }

  /* ── Аркада: Поймай Демогоргона ── */
  try {
  var arena = document.getElementById('demoArena');
  if (arena) {
    var demoScoreEl = document.getElementById('demoScore');
    var demoTimeEl = document.getElementById('demoTime');
    var demoBestEl = document.getElementById('demoBest');
    var demoOver = document.getElementById('demoOver');
    var demoOverText = document.getElementById('demoOverText');
    var running = false, score = 0, timeLeft = 20, spawnTimer = null, tickTimer = null;
    var best = 0;
    try { best = parseInt(localStorage.getItem('ksu-demo-best') || '0', 10) || 0; } catch (e) { best = 0; }
    demoBestEl.textContent = best;
    var DEMO_TYPES = [
      { img: AS.asPiggy || 'stickers/piggy-blocky.png', pts: 3, w: 78 },
      { img: AS.asDemo || 'stickers/demo-blocky.png', pts: -2, w: 9 },
      { img: AS.asCatB || 'stickers/cat-blocky.png', pts: 1, w: 13 }
    ];
    function pickType() {
      var r = Math.random() * 100, acc = 0;
      for (var i = 0; i < DEMO_TYPES.length; i++) {
        acc += DEMO_TYPES[i].w;
        if (r < acc) return DEMO_TYPES[i];
      }
      return DEMO_TYPES[0];
    }
    function popPoints(el, pts) {
      var s = document.createElement('span');
      s.className = 'pop' + (pts < 0 ? ' neg' : (pts > 1 ? ' bonus' : ''));
      s.textContent = (pts > 0 ? '+' : '') + pts;
      s.style.left = el.style.left;
      s.style.top = el.style.top;
      arena.appendChild(s);
      setTimeout(function () { s.remove(); }, 800);
    }
    function spawn() {
      if (!running) return;
      var t = pickType();
      var el = document.createElement('button');
      el.type = 'button';
      el.className = 'ent';
      el.setAttribute('aria-label', 'персонаж');
      el.innerHTML = '<img src="' + t.img + '" alt="">';
      el.style.left = (7 + Math.random() * 86) + '%';
      el.style.top = (10 + Math.random() * 62) + '%';
      var gone = false;
      el.addEventListener('click', function () {
        if (gone || !running) return;
        gone = true;
        score += t.pts;
        demoScoreEl.textContent = score;
        popPoints(el, t.pts);
        el.classList.remove('show');
        setTimeout(function () { el.remove(); }, 160);
      });
      arena.appendChild(el);
      requestAnimationFrame(function () { el.classList.add('show'); });
      setTimeout(function () {
        if (gone) return;
        gone = true;
        el.classList.remove('show');
        setTimeout(function () { el.remove(); }, 180);
      }, 640 + Math.random() * 680);
    }
    function demoEnd() {
      running = false;
      clearInterval(spawnTimer);
      clearInterval(tickTimer);
      arena.querySelectorAll('.ent').forEach(function (e) { e.remove(); });
      if (score > best) {
        best = score;
        try { localStorage.setItem('ksu-demo-best', String(best)); } catch (e) {}
        demoBestEl.textContent = best;
      }
      var txt;
      if (score >= 20) txt = 'Легенда Хоукинса! Демогоргоны требуют пересмотра контракта.';
      else if (score >= 13) txt = 'Уровень Оди: телекинез официально работает.';
      else if (score >= 6) txt = 'Хоппер бы одобрил. Почти.';
      else txt = 'Сегодня Демогоргоны оказались быстрее. Коты в плюсе — они не пострадали.';
      demoOverText.textContent = 'Игра окончена! Счёт: ' + score + '. ' + txt;
      demoOver.hidden = false;
    }
    function demoStart() {
      if (running) return;
      running = true;
      score = 0;
      timeLeft = 20;
      demoScoreEl.textContent = '0';
      demoTimeEl.textContent = timeLeft;
      demoOver.hidden = true;
      arena.querySelectorAll('.ent').forEach(function (e) { e.remove(); });
      spawnTimer = setInterval(spawn, 420);
      tickTimer = setInterval(function () {
        timeLeft--;
        demoTimeEl.textContent = timeLeft;
        if (timeLeft <= 0) demoEnd();
      }, 1000);
      spawn();
    }
    document.getElementById('demoStart').addEventListener('click', demoStart);
    document.getElementById('demoAgain').addEventListener('click', demoStart);
  }
  } catch (e) { console.error('game:', e); }

  /* ── Аркада: Кто ты из Хоукинса? ── */
  try {
  var quizBox = document.getElementById('quizBox');
  if (quizBox) {
    var QUIZ_CHARS = {
      odi: { name: 'Оди', icon: AS.asNum || 'stickers/number.png', text: 'Тихая сила, которая двигает мир (и предметы тоже). Немного Изнанки — и много любви. Осторожно: твоё «нет» слышно на три вселенные.' },
      dustin: { name: 'Дастин', icon: AS.asDemo2 || 'stickers/demogorgon.png', text: 'Ум, любопытство и безграничный оптимизм. Если мир перевернётся, ты первым посчитаешь скорость вращения — и найдёшь выход.' },
      hopper: { name: 'Хоппер', icon: AS.asCat2 || 'stickers/cat.png', text: 'Снаружи спокойствие, внутри «я всё вижу». Защищаешь своих так надёжно, что даже Демогоргон стучится вежливо.' },
      steve: { name: 'Стив', icon: AS.asHeart || 'stickers/heart.png', text: 'Король доброты (и причёсок). Друзья — приоритет, забота — суперсила, а Боня тебя официально обожает.' }
    };
    var QUIZ_QS = [
      { q: 'Идеальный вечер пятницы — это:', a: [['Танцы до упаду', 'odi'], ['Кино с попкорном и Боней', 'steve'], ['Собрать всех друзей на подвиг', 'dustin'], ['Тишина, плед и «я никого не трогаю»', 'hopper']] },
      { q: 'В доме раздался странный звук. Твои действия:', a: [['Иду смотреть первой — я смелая', 'odi'], ['Проверяю: Боня или Пельмень?', 'steve'], ['Составляю карту и план операции', 'dustin'], ['«Это ты. Точно ты.»', 'hopper']] },
      { q: 'Твоя суперсила:', a: [['Телекинез (почти освоен)', 'odi'], ['Укрощать животных взглядом', 'steve'], ['Знать всё обо всём', 'dustin'], ['Выживать на футболе рядом с папой', 'hopper']] },
      { q: 'Пельмень смотрит на морковку. Это значит:', a: [['«Поделись. Немедленно»', 'hopper'], ['«Я всё оценила. Продолжай»', 'steve'], ['Мой научный объект изучает реакцию', 'dustin'], ['Он просит добавки, ясное дело', 'odi']] },
      { q: 'Лабубу для тебя — это:', a: [['Не коллекция, а семья', 'odi'], ['Интересный феномен для изучения', 'dustin'], ['Каждой — по охранному сертификату', 'hopper'], ['Источник идеальных луков', 'steve']] }
    ];
    var quizI = 0;
    var quizTally = null;
    function quizReset() {
      quizI = 0;
      quizTally = { odi: 0, dustin: 0, hopper: 0, steve: 0 };
      quizRender();
    }
    function quizRender() {
      var item = QUIZ_QS[quizI];
      var html = '<p class="quiz-step">Вопрос ' + (quizI + 1) + ' из ' + QUIZ_QS.length + '</p>';
      html += '<p class="quiz-q">' + item.q + '</p>';
      item.a.forEach(function (opt) {
        html += '<button type="button" class="quiz-ans" data-c="' + opt[1] + '">' + opt[0] + '</button>';
      });
      quizBox.innerHTML = html;
      quizBox.querySelectorAll('.quiz-ans').forEach(function (btn) {
        btn.addEventListener('click', function () {
          quizTally[btn.getAttribute('data-c')] += 1;
          quizI += 1;
          if (quizI < QUIZ_QS.length) quizRender(); else quizResult();
        });
      });
    }
    function quizResult() {
      var winner = 'odi';
      Object.keys(quizTally).forEach(function (k) {
        if (quizTally[k] > quizTally[winner]) winner = k;
      });
      var c = QUIZ_CHARS[winner];
      quizBox.innerHTML = '<div class="quiz-result"><img src="' + c.icon + '" alt=""><h4>Ты — ' + c.name + '!</h4><p>' + c.text + '</p><button type="button" class="play-btn small" id="quizAgain">↻ Пройти ещё раз</button></div>';
      document.getElementById('quizAgain').addEventListener('click', quizReset);
    }
    quizReset();
  }
  } catch (e) { console.error('quiz:', e); }

  /* ── Пасхалки: счётчик «Из 12 записок пасхалок найдено» ── */
  try {
    var eggCountEl = document.getElementById('eggCount');
    var eggBox = document.getElementById('eggCounter');
    var eggFoundList = [];
    try {
      var saved = JSON.parse(localStorage.getItem('ksu-eggs') || '[]');
      if (Object.prototype.toString.call(saved) === '[object Array]') eggFoundList = saved;
    } catch (e) {}
    var eggToast = null, eggToastTimer = null;
    function showToast(msg) {
      if (!eggToast) {
        eggToast = document.createElement('div');
        eggToast.className = 'egg-toast';
        document.body.appendChild(eggToast);
      }
      eggToast.textContent = msg;
      eggToast.classList.add('show');
      clearTimeout(eggToastTimer);
      eggToastTimer = setTimeout(function () { eggToast.classList.remove('show'); }, 5600);
    }
    function bumpCounter() {
      if (!eggBox) return;
      eggBox.classList.remove('bump');
      void eggBox.offsetWidth;
      eggBox.classList.add('bump');
    }
    function markFound(id, msg) {
      var first = eggFoundList.indexOf(id) === -1;
      if (first) {
        eggFoundList.push(id);
        try { localStorage.setItem('ksu-eggs', JSON.stringify(eggFoundList)); } catch (e) {}
        if (eggCountEl) eggCountEl.textContent = String(eggFoundList.length);
        bumpCounter();
      }
      if (msg) showToast(msg);
      if (first && eggFoundList.length === 12) allFoundShow();
    }
    window.__eggFound = markFound;
    if (eggCountEl) eggCountEl.textContent = String(eggFoundList.length);

    /* Кнопка обнуления — появляется, когда найдены все 12 */
    var eggResetBtn = document.getElementById('eggReset');
    if (eggResetBtn) {
      if (eggFoundList.length === 12) eggResetBtn.hidden = false;
      eggResetBtn.addEventListener('click', function () {
        eggFoundList = [];
        try { localStorage.removeItem('ksu-eggs'); } catch (e) {}
        if (eggCountEl) eggCountEl.textContent = '0';
        eggResetBtn.hidden = true;
        showToast('Счётчик обнулён — собери все 12 заново!');
      });
    }

    function confetti(n) {
      var colors = ['#ff5fa8', '#b07ce0', '#ff1f3d', '#7de8f5', '#ffd166', '#ffffff'];
      var m = n || 28;
      for (var i = 0; i < m; i++) {
        var c = document.createElement('i');
        c.className = 'confetti';
        c.style.left = (Math.random() * 100) + 'vw';
        c.style.background = colors[i % colors.length];
        c.style.animationDuration = (2.2 + Math.random() * 1.6) + 's';
        c.style.animationDelay = (Math.random() * .4) + 's';
        document.body.appendChild(c);
        (function (el) { setTimeout(function () { el.remove(); }, 4800); })(c);
      }
    }
    function heartsUp(x, y) {
      for (var i = 0; i < 12; i++) {
        var h = document.createElement('span');
        h.className = 'mini-heart';
        h.textContent = '♥';
        h.style.left = Math.round(x + (Math.random() * 140 - 70)) + 'px';
        h.style.top = Math.round(y - 10) + 'px';
        h.style.setProperty('--hr', (Math.random() * 60 - 30).toFixed(0) + 'deg');
        h.style.animationDuration = (1.6 + Math.random() * 1.2) + 's';
        document.body.appendChild(h);
        (function (el) { setTimeout(function () { el.remove(); }, 3400); })(h);
      }
    }
    function onEgg(sel, fn) {
      var el = document.querySelector(sel);
      if (el) el.addEventListener('click', fn);
    }

    onEgg('.rec', function () {
      markFound('rec', 'Кассету склеили из двух: конец первой половины — 11-летие, начало второй — твоё 12-летие.');
    });
    onEgg('.timecode', function () {
      markFound('timecode', '00:12 — момент, когда весь зал аплодировал стоя.');
    });
    onEgg('#dossier .card:nth-child(2) img', function () {
      markFound('pelmeni', 'Пельмень: «Морковка — не еда, а валюта». NDA продолжает действовать.');
    });
    onEgg('#dossier .card:last-child .stamp', function () {
      markFound('stamp', 'Штамп подслушал: доступ — 11 декабря, 00:01. Не раньше!');
    });
    (function () {
      var bonyaFig = document.querySelector('#upsidedown .ud-photos .polaroid:nth-child(2)');
      if (bonyaFig) bonyaFig.addEventListener('click', function (ev) {
        if (ev.target.closest && ev.target.closest('.ph-btn')) return;
        markFound('bonya', 'Боня: «Мяу. Изнанка — моя комната, съёмка согласована».');
      });
    })();
    onEgg('#cd-value', function () {
      markFound('countdown', 'Дни — не главное. Главное — настроение и торт.');
    });
    onEgg('.wishes-sticker', function () {
      confetti(30);
      markFound('cake', 'Торт дал залп конфетти. С днём рождения!');
    });
    onEgg('.finale-heart', function (ev) {
      heartsUp(ev.clientX || window.innerWidth / 2, ev.clientY || window.innerHeight / 2);
      markFound('heart12', '12 сердечек — за 12 лет. По одному за каждый.');
    });
    onEgg('.vhs-sticker', function () {
      markFound('011', '011: «Одиннадцать, ты дома?» — «Дома. И уже жду торт».');
    });
    onEgg('.ud-mirror', function () {
      document.body.classList.add('mirror-fix');
      setTimeout(function () { document.body.classList.remove('mirror-fix'); }, 2000);
      markFound('mirror', 'Ага! На две секунды Изнанка читается правильно.');
    });

    /* Пасхалка № 2: секретное слово — набери КСЮ (или KSU) */
    var SPELL_RU = ['к', 'с', 'ю'];
    var SPELL_EN = ['k', 's', 'u'];
    var sIdxR = 0, sIdxE = 0;
    document.addEventListener('keydown', function (e) {
      var k = e.key.length === 1 ? e.key.toLowerCase() : '';
      if (!k) return;
      sIdxR = (k === SPELL_RU[sIdxR]) ? sIdxR + 1 : (k === SPELL_RU[0] ? 1 : 0);
      sIdxE = (k === SPELL_EN[sIdxE]) ? sIdxE + 1 : (k === SPELL_EN[0] ? 1 : 0);
      if (sIdxR === SPELL_RU.length || sIdxE === SPELL_EN.length) {
        sIdxR = 0;
        sIdxE = 0;
        document.body.classList.add('konami');
        setTimeout(function () { document.body.classList.remove('konami'); }, 6000);
        markFound('konami', 'Секретное слово сработало: гирлянда пошла в разнос!');
      }
    });

    /* Пасхалка № 2 на телефоне: три тапа по лампочкам гирлянды */
    var bulbTaps = [];
    document.querySelectorAll('.bulb').forEach(function (b) {
      b.addEventListener('click', function () {
        var now = Date.now();
        bulbTaps.push(now);
        bulbTaps = bulbTaps.filter(function (t) { return now - t < 2500; });
        if (bulbTaps.length >= 3) {
          bulbTaps = [];
          document.body.classList.add('konami');
          setTimeout(function () { document.body.classList.remove('konami'); }, 6000);
          markFound('konami', 'Три тапа по гирлянде — секрет принят: гирлянда пошла в разнос!');
        }
      });
    });

    /* Финал: все 12 пасхалок найдены — сайт мигает с резкими полосами 5 секунд */
    function allFoundShow() {
      document.body.classList.add('all-found');
      showToast('Все 12 пасхалок найдены! С ДНЁМ РОЖДЕНИЯ, КСЮША!');
      if (eggResetBtn) eggResetBtn.hidden = false;
      setTimeout(function () { document.body.classList.remove('all-found'); }, 5000);
    }
  } catch (e) { console.error('eggs:', e); }
})();
