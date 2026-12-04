(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var sky = $('sky'), envelope = $('envelope'), overlay = $('overlay'), card = $('card');
  var openBtn = $('openBtn'), msg = $('msg'), secret = $('secret');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var rand = function (a, b) { return a + Math.random() * (b - a); };

  /* Falling petals */
  if (!reduce) {
    for (var i = 0; i < 14; i++) {
      var p = document.createElement('span');
      p.className = 'petal';
      p.style.left = rand(0, 100) + '%';
      p.style.setProperty('--w', rand(10, 18) + 'px');
      p.style.setProperty('--t', rand(11, 20) + 's');
      p.style.setProperty('--dl', -rand(0, 18) + 's');
      p.style.setProperty('--dx', rand(-60, 60) + 'px');
      sky.appendChild(p);
    }
  }

  /* Floating hearts */
  function heart(sym, big) {
    var h = document.createElement('span');
    h.className = 'heart';
    h.textContent = sym || '❤';
    h.style.setProperty('--l', rand(2, 94) + '%');
    h.style.setProperty('--s', (big ? rand(1.6, 2.6) : rand(.8, 1.5)) + 'rem');
    h.style.setProperty('--t', (big ? rand(3, 5) : rand(8, 13)) + 's');
    h.style.setProperty('--dx', rand(-50, 50) + 'px');
    h.style.setProperty('--r', rand(-25, 25) + 'deg');
    sky.appendChild(h);
    setTimeout(function () { h.remove(); }, 14000);
  }
  if (!reduce) {
    var hearts = ['❤', '💗', '💕', '🤍'];
    setInterval(function () {
      if (!document.hidden) heart(hearts[Math.floor(rand(0, hearts.length))]);
    }, 1500);
  }

  /* Open / close the letter */
  var isOpen = false;
  function openLetter() {
    if (isOpen) return;
    isOpen = true;
    envelope.classList.add('open');
    openBtn.disabled = true;
    setTimeout(function () {
      card.classList.remove('closing');
      overlay.hidden = false;
      document.body.classList.add('locked');
      card.scrollTop = 0;
      $('closeBtn').focus({ preventScroll: true });
      burst(['💗', '🌸', '❤'], 10);
    }, reduce ? 0 : 900);
  }
  function closeLetter() {
    if (!isOpen) return;
    card.classList.add('closing');
    setTimeout(function () {
      overlay.hidden = true;
      document.body.classList.remove('locked');
      envelope.classList.remove('open');
      isOpen = false;
      openBtn.disabled = false;
      openBtn.textContent = 'Read it again 💌';
      openBtn.focus({ preventScroll: true });
    }, reduce ? 0 : 300);
  }
  openBtn.addEventListener('click', openLetter);
  $('closeBtn').addEventListener('click', closeLetter);
  overlay.addEventListener('click', function (e) { if (e.target === overlay) closeLetter(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLetter(); });

  /* Hearts / kisses burst (sit above the card) */
  var layer = document.createElement('div');
  layer.setAttribute('aria-hidden', 'true');
  layer.style.cssText = 'position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:15';
  document.body.appendChild(layer);
  function burst(list, n) {
    for (var i = 0; i < n; i++) {
      (function (i) {
        setTimeout(function () {
          var h = document.createElement('span');
          h.className = 'heart';
          h.textContent = list[Math.floor(rand(0, list.length))];
          h.style.setProperty('--l', rand(4, 90) + '%');
          h.style.setProperty('--s', rand(1.6, 2.8) + 'rem');
          h.style.setProperty('--t', rand(3, 5) + 's');
          h.style.setProperty('--dx', rand(-70, 70) + 'px');
          h.style.setProperty('--r', rand(-30, 30) + 'deg');
          layer.appendChild(h);
          setTimeout(function () { h.remove(); }, 5500);
        }, i * 110);
      })(i);
    }
  }

  /* Hug */
  var hug = $('hug'), hugTimer;
  $('hugBtn').addEventListener('click', function () {
    hug.classList.add('show');
    burst(['💗', '🤍', '💕'], 10);
    clearTimeout(hugTimer);
    hugTimer = setTimeout(function () { hug.classList.remove('show'); }, 2600);
  });
  hug.addEventListener('click', function () { hug.classList.remove('show'); });

  /* Kisses */
  $('kissBtn').addEventListener('click', function () {
    burst(['💋', '💋', '💖', '❤', '😘'], 18);
  });

  /* Sweet messages (shuffled so nothing repeats until all are seen) */
  var messages = [
    'You’re prettier than every flower in this garden. 🌷',
    'If hugs could heal everything, I’d never stop hugging you. 🫂',
    'I wish I could teleport to you right now.',
    'You’re my favourite notification. 📱❤️',
    'Even on your toughest days, you’re still my favourite person.',
    'Darla, you deserve the whole universe and more. ✨',
    'One virtual forehead kiss for my pretty girl. 💋',
    'Drink some warm water, grab a blanket, and let me adore you from afar. 🫶',
    'Your smile is my favourite view in the world. 🌸',
    'You’re stronger than you feel today, and softer than any rose. 🌹',
    'Whatever you need today, I’m yours. Snacks, cuddles, silly voices. 💗'
  ];
  var bag = [];
  $('smileBtn').addEventListener('click', function () {
    if (!bag.length) {
      bag = messages.slice();
      for (var i = bag.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = bag[i]; bag[i] = bag[j]; bag[j] = t;
      }
    }
    msg.classList.remove('show');
    void msg.offsetWidth;
    msg.textContent = bag.pop();
    msg.classList.add('show');
    burst(['🌷', '🌸'], 5);
  });

  /* One more thing */
  $('moreBtn').addEventListener('click', function () {
    secret.hidden = false;
    this.disabled = true;
    this.style.opacity = '.6';
    burst(['❤', '💖', '🌹'], 12);
    setTimeout(function () { secret.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' }); }, 100);
  });
})();
