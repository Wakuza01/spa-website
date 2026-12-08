document.addEventListener('DOMContentLoaded', function () {

  // Sticky header on scroll
  var header = document.getElementById('site-header');
  function handleScroll() {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleScroll);
  handleScroll();

  // Mobile nav toggle
  var hamburger = document.getElementById('hamburger');
  var mainNav = document.getElementById('main-nav');
  var overlay = document.getElementById('nav-overlay');

  function closeNav() {
    mainNav.classList.remove('open');
    overlay.classList.remove('show');
    hamburger.setAttribute('aria-expanded', 'false');
  }
  function toggleNav() {
    var isOpen = mainNav.classList.toggle('open');
    overlay.classList.toggle('show', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  }
  if (hamburger) {
    hamburger.addEventListener('click', toggleNav);
    overlay.addEventListener('click', closeNav);
    mainNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeNav);
    });
  }

  // Scroll-reveal animations
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in-view'); });
  }

  // Footer year
  var yearEl = document.getElementById('year');
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }

  // Specials slideshow (homepage teaser)
  var slideshow = document.getElementById('specials-slideshow');
  if (slideshow) {
    var slides = Array.prototype.slice.call(slideshow.querySelectorAll('.specials-slide'));
    var dotsWrap = slideshow.querySelector('.specials-slide-dots');
    var prevBtn = slideshow.querySelector('.specials-slide-nav.prev');
    var nextBtn = slideshow.querySelector('.specials-slide-nav.next');
    var current = 0;
    var timer;

    slides.forEach(function (_, i) {
      var dot = document.createElement('button');
      if (i === 0) dot.classList.add('active');
      dot.setAttribute('aria-label', 'Go to special ' + (i + 1));
      dot.addEventListener('click', function () { goTo(i); restart(); });
      dotsWrap.appendChild(dot);
    });
    var dots = Array.prototype.slice.call(dotsWrap.children);

    // Playing-card stack: each slide gets a --stack-offset custom property
    // (0 = front/active, 1 = next card back, 2 = card behind that, ...)
    // that the CSS uses to fan the deck and animate the cycle.
    var STACK_VISIBLE_DEPTH = 2; // how many cards peek out behind the active one
    function updateStack() {
      slides.forEach(function (slide, i) {
        var offset = (i - current + slides.length) % slides.length;
        slide.style.setProperty('--stack-offset', offset);
        slide.classList.toggle('stack-hidden', offset > STACK_VISIBLE_DEPTH);
      });
    }

    function goTo(index) {
      slides[current].classList.remove('active');
      dots[current].classList.remove('active');
      current = (index + slides.length) % slides.length;
      slides[current].classList.add('active');
      dots[current].classList.add('active');
      updateStack();
    }
    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }
    function restart() {
      clearInterval(timer);
      timer = setInterval(next, 5500);
    }

    updateStack();
    if (nextBtn) nextBtn.addEventListener('click', function () { next(); restart(); });
    if (prevBtn) prevBtn.addEventListener('click', function () { prev(); restart(); });
    if (slides.length > 1) restart();

    // Touch swipe (mobile): drag left/right on the card stack to cycle.
    var track = slideshow.querySelector('.specials-slide-track');
    if (track && slides.length > 1) {
      var touchStartX = 0, touchStartY = 0, touching = false;
      var SWIPE_THRESHOLD = 40; // px

      track.addEventListener('touchstart', function (e) {
        touching = true;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }, { passive: true });

      track.addEventListener('touchmove', function (e) {
        if (!touching) return;
        // Only steal the gesture once it's clearly horizontal, so the
        // page can still scroll vertically through this section.
        var dx = e.touches[0].clientX - touchStartX;
        var dy = e.touches[0].clientY - touchStartY;
        if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 10) {
          e.preventDefault();
        }
      }, { passive: false });

      track.addEventListener('touchend', function (e) {
        if (!touching) return;
        touching = false;
        var dx = e.changedTouches[0].clientX - touchStartX;
        var dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy)) {
          if (dx < 0) { next(); } else { prev(); }
          restart();
        }
      });
    }
  }

});
