/* ==========================================================================
   xpostdelete.com — Main JS
   Mobile nav, pricing calculator, FAQ animation, active nav tracking.
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- Mobile Navigation ---------- */
  var hamburger = document.getElementById('hamburger');
  var nav = document.getElementById('main-nav');

  if (hamburger && nav) {
    hamburger.addEventListener('click', function () {
      var expanded = hamburger.getAttribute('aria-expanded') === 'true';
      hamburger.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('nav-open');
    });

    // Close on link click
    nav.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.setAttribute('aria-expanded', 'false');
        nav.classList.remove('nav-open');
      });
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (!nav.contains(e.target) && !hamburger.contains(e.target)) {
        hamburger.setAttribute('aria-expanded', 'false');
        nav.classList.remove('nav-open');
      }
    });
  }

  /* ---------- Pricing Calculator ---------- */
  var tweetInput = document.getElementById('tweet-count');
  var tweetSlider = document.getElementById('tweet-slider');
  var creditsPrice = document.getElementById('credits-price');
  var creditsDetail = document.getElementById('credits-detail');
  var totalPrice = document.getElementById('total-price');

  var SERVICE_FEE = 4.99;
  var PER_TWEET = 0.008;

  function formatPrice(n) {
    return '\u00A3' + n.toFixed(2);
  }

  function formatCount(n) {
    return n.toLocaleString('en-GB');
  }

  function updatePricing(count) {
    count = Math.max(1, Math.min(500000, count));
    var credits = count * PER_TWEET;
    var total = SERVICE_FEE + credits;

    if (creditsPrice) creditsPrice.textContent = formatPrice(credits);
    if (creditsDetail) creditsDetail.querySelector('span').textContent = formatCount(count) + ' tweets \u00D7 \u00A30.008';
    if (totalPrice) totalPrice.textContent = formatPrice(total);
  }

  if (tweetInput && tweetSlider) {
    tweetInput.addEventListener('input', function () {
      var val = parseInt(tweetInput.value, 10) || 1;
      tweetSlider.value = Math.min(val, 50000);
      updatePricing(val);
    });

    tweetSlider.addEventListener('input', function () {
      var val = parseInt(tweetSlider.value, 10);
      tweetInput.value = val;
      updatePricing(val);
    });

    // Init
    updatePricing(parseInt(tweetInput.value, 10) || 1000);
  }

  /* ---------- Active Nav Link (IntersectionObserver) ---------- */
  var sections = document.querySelectorAll('.section, .hero');
  var navLinks = document.querySelectorAll('.nav-link');

  if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.getAttribute('id');
          navLinks.forEach(function (link) {
            link.classList.toggle('active', link.getAttribute('href') === '#' + id);
          });
        }
      });
    }, {
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0
    });

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }
})();
