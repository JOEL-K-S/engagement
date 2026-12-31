(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Opening cover */
  var cover = document.getElementById('cover');
  var openBtn = document.getElementById('openBtn');
  document.body.classList.add('locked');
  function openInvitation() {
    cover.classList.add('open');
    document.body.classList.remove('locked');
    setTimeout(function () { cover.remove(); }, reduced ? 0 : 1000);
  }
  openBtn.addEventListener('click', openInvitation);
  cover.addEventListener('click', function (e) { if (e.target === cover) openInvitation(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.body.contains(cover)) openInvitation();
  });
  openBtn.focus();

  /* Falling petals (subtle, motion-safe) */
  if (!reduced) {
    var wrap = document.querySelector('.petals');
    for (var i = 0; i < 16; i++) {
      var p = document.createElement('span');
      p.className = 'petal';
      var size = 9 + Math.random() * 11;
      p.style.width = size + 'px';
      p.style.height = size + 'px';
      p.style.left = Math.random() * 100 + 'vw';
      p.style.animationDuration = 11 + Math.random() * 12 + 's';
      p.style.animationDelay = -Math.random() * 18 + 's';
      wrap.appendChild(p);
    }
  }

  /* Scroll reveal */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('active'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('active'); });
  }

  /* Countdown — 10 April 2027, 10:30 AM IST */
  var target = new Date('2027-04-10T10:30:00+05:30').getTime();
  var els = {
    d: document.getElementById('cdDays'), h: document.getElementById('cdHours'),
    m: document.getElementById('cdMins'), s: document.getElementById('cdSecs')
  };
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function tick() {
    var diff = Math.max(0, target - Date.now());
    els.d.textContent = Math.floor(diff / 86400000);
    els.h.textContent = pad(Math.floor(diff / 3600000) % 24);
    els.m.textContent = pad(Math.floor(diff / 60000) % 60);
    els.s.textContent = pad(Math.floor(diff / 1000) % 60);
  }
  tick();
  setInterval(tick, 1000);

  /* April 2027 calendar — 1 Apr 2027 is a Thursday, wedding Sat 10 Apr */
  var grid = document.getElementById('calGrid');
  var firstDay = new Date(2027, 3, 1).getDay(); /* 0=Sun */
  var html = '';
  for (var b = 0; b < firstDay; b++) html += '<span class="day" aria-hidden="true"></span>';
  for (var day = 1; day <= 30; day++) {
    html += day === 10
      ? '<span class="day wedding" aria-label="10 April 2027, wedding day">10</span>'
      : '<span class="day">' + day + '</span>';
  }
  grid.innerHTML = html;

  /* Share / copy link */
  var copyMsg = document.getElementById('copyMsg');
  document.getElementById('shareBtn').addEventListener('click', function () {
    var data = {
      title: 'Joel & Shigha — Wedding Invitation',
      text: 'You are invited to the wedding of Joel K S & Shigha Theres on 10 April 2027 in Kalady, Kerala.',
      url: window.location.href
    };
    if (navigator.share) {
      navigator.share(data).catch(function () {});
    } else {
      window.open('https://wa.me/?text=' + encodeURIComponent(data.text + ' ' + data.url), '_blank', 'noopener');
    }
  });
  document.getElementById('copyBtn').addEventListener('click', function () {
    function done() { copyMsg.textContent = 'Link copied — share the joy! 💛'; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(window.location.href).then(done, function () {
        copyMsg.textContent = window.location.href;
      });
    } else {
      copyMsg.textContent = window.location.href;
    }
  });
})();
