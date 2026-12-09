/* ============================================================
   For Mehak — shared behaviour
   ============================================================ */
(function(){
  "use strict";

  /* ---------- reveal on scroll ---------- */
  var items = document.querySelectorAll('.rv, .shot');
  if ('IntersectionObserver' in window && items.length) {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach(function(el){ io.observe(el); });
  } else {
    items.forEach(function(el){ el.classList.add('in'); });
  }

  /* ---------- music: starts only when tapped ---------- */
  var btn = document.getElementById('music');
  var audio = document.getElementById('bgm');
  if (btn && audio) {
    var iconPlay = btn.querySelector('.i-play');
    var iconPause = btn.querySelector('.i-pause');

    var paint = function(playing){
      btn.setAttribute('aria-pressed', playing ? 'true' : 'false');
      btn.setAttribute('aria-label', playing ? 'Pause music' : 'Play music');
      if (iconPlay) iconPlay.style.display = playing ? 'none' : 'block';
      if (iconPause) iconPause.style.display = playing ? 'block' : 'none';
    };

    btn.addEventListener('click', function(){
      if (audio.paused) {
        audio.play().then(function(){ paint(true); }).catch(function(){ paint(false); });
      } else {
        audio.pause();
        paint(false);
      }
    });

    audio.addEventListener('ended', function(){ paint(false); });
    paint(false);
  }
})();
