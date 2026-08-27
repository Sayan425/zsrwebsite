/* ZSR Immigration - shared behaviour */
(function () {
  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  // sticky header
  var hd = document.getElementById('hd');
  if (hd) {
    var onScroll = function () { hd.classList.toggle('stuck', window.scrollY > 40); };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // mobile menu
  var bg = document.getElementById('bg'), mob = document.getElementById('mob');
  if (bg && mob) {
    bg.addEventListener('click', function () {
      var on = mob.classList.toggle('on');
      bg.classList.toggle('on', on);
      document.body.style.overflow = on ? 'hidden' : '';
    });
    mob.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        mob.classList.remove('on'); bg.classList.remove('on'); document.body.style.overflow = '';
      });
    });
  }

  // highlight the current page in both navs
  var file = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav.main a, .mob a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href && href.split('#')[0] === file && !a.classList.contains('btn')) a.classList.add('here');
  });

  // pathway tabs
  var tabs = document.querySelectorAll('.tab');
  if (tabs.length) {
    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        tabs.forEach(function (x) { x.classList.remove('on'); });
        document.querySelectorAll('.pane').forEach(function (x) { x.classList.remove('on'); });
        t.classList.add('on');
        var pane = document.getElementById(t.dataset.p);
        if (pane) pane.classList.add('on');
      });
    });
    // deep link, e.g. pathways.html#study
    if (location.hash) {
      var target = document.querySelector('.tab[data-p="' + location.hash.slice(1) + '"]');
      if (target) target.click();
    }
  }

  // contact form: opens a prefilled email instead of submitting anywhere
  var enquiryForm = document.getElementById('enquiry-form');
  if (enquiryForm) {
    enquiryForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var val = function (id) {
        var el = document.getElementById(id);
        return el ? el.value.trim() : '';
      };
      var firstName = val('fn'), lastName = val('ln'), email = val('em'),
          country = val('cn'), interest = val('sv'), message = val('ms');

      var subject = 'Enquiry: ' + (interest || 'ZSR Immigration');
      var lines = [
        'Name: ' + (firstName + ' ' + lastName).trim(),
        'Email: ' + email,
        'Country of residence: ' + country,
        'Interested in: ' + interest,
        '',
        'Message:',
        message || '(no message entered)'
      ];
      var body = lines.join('\n');
      var mailto = 'mailto:info@canzaimmigration.com'
        + '?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(body);
      window.location.href = mailto;
    });
  }

  // faq accordion
  document.querySelectorAll('.q button').forEach(function (b) {
    b.addEventListener('click', function () {
      var q = b.parentElement, a = q.querySelector('.a'), open = q.classList.contains('on');
      document.querySelectorAll('.q').forEach(function (x) {
        x.classList.remove('on'); x.querySelector('.a').style.maxHeight = null;
      });
      if (!open) { q.classList.add('on'); a.style.maxHeight = a.scrollHeight + 'px'; }
    });
  });

  // scroll reveal
  var els = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: .12, rootMargin: '0px 0px -60px 0px' });
    els.forEach(function (e) { io.observe(e); });
  } else {
    els.forEach(function (e) { e.classList.add('in'); });
  }
})();
