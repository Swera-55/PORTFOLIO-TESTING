/* ==========================================================================
   JAVASCRIPT
   ========================================================================== */
(function(){
  'use strict';

  /* ---------- 1. Loading spinner (2 seconds) ---------- */
  window.addEventListener('load', function(){
    var loader = document.getElementById('loader');
    setTimeout(function(){
      loader.classList.add('hide');
    }, 2000);
  });

  /* ---------- 2. Theme toggle (dark / light) ---------- */
  var root = document.documentElement;
  var themeToggle = document.getElementById('theme-toggle');
  var themeIcon = document.getElementById('theme-icon');

  var savedTheme = null;
  try { savedTheme = window.localStorage.getItem('portfolio-theme'); } catch(e) { savedTheme = null; }

  var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  var initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
  applyTheme(initialTheme);

  themeToggle.addEventListener('click', function(){
    var current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    var next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { window.localStorage.setItem('portfolio-theme', next); } catch(e) {}
  });

  function applyTheme(theme){
    if(theme === 'dark'){
      root.setAttribute('data-theme', 'dark');
      themeIcon.innerHTML = '<path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"></path>';
    } else {
      root.removeAttribute('data-theme');
      themeIcon.innerHTML = '<circle cx="12" cy="12" r="5"></circle><path d="M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"></path>';
    }
  }

  /* ---------- 3. Hamburger menu (mobile nav) ---------- */
  var hamburger = document.getElementById('hamburger');
  var navLinks = document.getElementById('nav-links');

  hamburger.addEventListener('click', function(){
    var isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  /* Close mobile menu after a link is clicked */
  Array.prototype.forEach.call(document.querySelectorAll('.nav-link'), function(link){
    link.addEventListener('click', function(){
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- 4. Active nav link highlighting on scroll ---------- */
  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
  var navAnchors = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));

  function updateActiveLink(){
    var scrollPos = window.scrollY + 110; // offset for sticky nav
    var current = sections[0] ? sections[0].id : '';

    sections.forEach(function(sec){
      if(scrollPos >= sec.offsetTop){
        current = sec.id;
      }
    });

    navAnchors.forEach(function(a){
      var isMatch = a.getAttribute('href') === '#' + current;
      a.classList.toggle('active', isMatch);
    });
  }

  /* ---------- 5. Scroll progress bar + back-to-top + nav shadow ---------- */
  var progressBar = document.getElementById('scroll-progress');
  var backToTop = document.getElementById('back-to-top');

  function onScroll(){
    var scrollTop = window.scrollY;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = pct + '%';

    backToTop.classList.toggle('show', scrollTop > 400);
    updateActiveLink();
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener('click', function(){
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- 6. Smooth scrolling for in-page anchor links ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('a[href^="#"]'), function(anchor){
    anchor.addEventListener('click', function(e){
      var targetId = this.getAttribute('href');
      if(targetId.length > 1){
        var target = document.querySelector(targetId);
        if(target){
          e.preventDefault();
          var navHeight = document.getElementById('site-nav').offsetHeight;
          var top = target.getBoundingClientRect().top + window.scrollY - (navHeight - 1);
          window.scrollTo({ top: top, behavior: 'smooth' });
        }
      }
    });
  });

  /* ---------- 7. Scroll-reveal animation via IntersectionObserver ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach(function(el){ io.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add('is-visible'); });
  }

  /* ---------- 8. Contact form validation ---------- */
  var form = document.getElementById('contact-form');
  var statusBox = document.getElementById('form-status');

  var fields = {
    name:    { el: document.getElementById('name'),    wrapper: document.getElementById('field-name') },
    email:   { el: document.getElementById('email'),   wrapper: document.getElementById('field-email') },
    subject: { el: document.getElementById('subject'), wrapper: document.getElementById('field-subject') },
    message: { el: document.getElementById('message'), wrapper: document.getElementById('field-message') }
  };

  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setError(fieldKey, hasError){
    fields[fieldKey].wrapper.classList.toggle('error', hasError);
  }

  function validateField(key){
    var value = fields[key].el.value.trim();
    var isValid = true;

    if(key === 'name'){
      isValid = value.length >= 2;
    } else if(key === 'email'){
      isValid = value.length > 0 && emailPattern.test(value);
    } else if(key === 'subject'){
      isValid = value.length >= 2;
    } else if(key === 'message'){
      isValid = value.length >= 10;
    }

    setError(key, !isValid);
    return isValid;
  }

  /* Live validation as the user types/blurs, so errors clear as they fix them */
  Object.keys(fields).forEach(function(key){
    fields[key].el.addEventListener('blur', function(){ validateField(key); });
    fields[key].el.addEventListener('input', function(){
      if(fields[key].wrapper.classList.contains('error')){
        validateField(key);
      }
    });
  });

  form.addEventListener('submit', function(e){
    e.preventDefault();
    statusBox.classList.remove('success');

    var validName    = validateField('name');
    var validEmail   = validateField('email');
    var validSubject = validateField('subject');
    var validMessage = validateField('message');

    var allValid = validName && validEmail && validSubject && validMessage;

    if(allValid){
      statusBox.classList.add('success');
      form.reset();
      Object.keys(fields).forEach(function(key){ setError(key, false); });

      // Hide the success message automatically after a few seconds
      clearTimeout(window.__statusTimeout);
      window.__statusTimeout = setTimeout(function(){
        statusBox.classList.remove('success');
      }, 6000);
    } else {
      statusBox.classList.remove('success');
      // Focus the first invalid field for accessibility
      var firstInvalidKey = ['name','email','subject','message'].find(function(k){
        return fields[k].wrapper.classList.contains('error');
      });
      if(firstInvalidKey){ fields[firstInvalidKey].el.focus(); }
    }
  });

  document.getElementById('reset-btn').addEventListener('click', function(){
    Object.keys(fields).forEach(function(key){ setError(key, false); });
    statusBox.classList.remove('success');
  });

  /* ---------- 9. Download CV placeholder behaviour ---------- */
  document.getElementById('download-cv').addEventListener('click', function(e){
    e.preventDefault();
    alert('CV download is not configured yet — please attach the resume file link here.');
  });

  /* ---------- 10. Project "View Project" placeholder behaviour ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.view-project'), function(btn){
    btn.addEventListener('click', function(e){
      e.preventDefault();
      alert('Project link coming soon — connect this button to your live demo or GitHub repo.');
    });
  });

  /* ---------- 11. Footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

})();