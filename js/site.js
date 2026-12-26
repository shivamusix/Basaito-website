(function () {
  'use strict';

  // Sends an event to GA4 or Meta if they are installed. Does nothing otherwise.
  function track(name, params) {
    try {
      if (window.gtag) window.gtag('event', name, params || {});
      if (window.fbq) window.fbq('trackCustom', name, params || {});
    } catch (e) { /* tracking must never break the page */ }
  }
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-track]');
    if (el) track(el.dataset.track, { location: el.dataset.where || location.pathname });
  });

  // Small-screen menu
  var burger = document.querySelector('.burger');
  var drawer = document.getElementById('drawer');
  function setMenu(open) {
    drawer.hidden = !open;
    burger.setAttribute('aria-expanded', String(open));
    burger.textContent = open ? 'Close' : 'Menu';
  }
  if (burger && drawer) {
    burger.addEventListener('click', function () { setMenu(drawer.hidden); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !drawer.hidden) { setMenu(false); burger.focus(); }
    });
  }

  // The Loop: pointing at a step lights up its circle
  document.querySelectorAll('[data-loop]').forEach(function (box) {
    function show(key) {
      box.querySelectorAll('[data-step], [data-arc]').forEach(function (el) {
        el.classList.toggle('on', !!key && (el.dataset.step || el.dataset.arc) === key);
      });
    }
    box.addEventListener('pointerover', function (e) {
      var el = e.target.closest('[data-step], [data-arc]');
      show(el ? el.dataset.step || el.dataset.arc : null);
    });
    box.addEventListener('pointerleave', function () { show(null); });
  });

  // Moving Loops: a pause button beside each one, and no movement while it is off screen
  document.querySelectorAll('.loop').forEach(function (art) {
    var button = document.createElement('button');
    var stopped = false, visible = true;
    function update() {
      art.classList.toggle('paused', stopped || !visible);
      button.setAttribute('aria-label', stopped ? 'Play the animation' : 'Pause the animation');
      button.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="' + (stopped ? 'M4 2l10 6-10 6z' : 'M3 2h4v12H3zM9 2h4v12H9z') + '"/></svg>';
    }
    button.type = 'button';
    button.className = 'loop-pause';
    button.addEventListener('click', function () { stopped = !stopped; update(); });
    art.after(button);
    update();
    if (window.IntersectionObserver) {
      new IntersectionObserver(function (entries) { visible = entries[entries.length - 1].isIntersecting; update(); }).observe(art);
    }
  });

  // Dollars or rupees on the budget table
  document.querySelectorAll('.levels').forEach(function (box) {
    box.querySelectorAll('[data-set]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        box.dataset.currency = btn.dataset.set;
        box.querySelectorAll('[data-set]').forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      });
    });
  });

  // Calculators
  var sums = {
    margin: function (v) {
      var left = v.order - v.cost;
      var cpa = left - v.profit;
      return {
        cpa: cpa > 0 ? cpa : null,
        target: cpa > 0 ? v.order / cpa : null,
        even: left > 0 ? v.order / left : null
      };
    },
    cro: function (v) {
      var orders = v.visits * (v.newrate - v.rate) / 100;
      return { orders: Math.round(orders), sales: Math.round(orders * v.value) };
    }
  };
  document.querySelectorAll('[data-calc]').forEach(function (form) {
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    form.addEventListener('input', function () {
      var v = {}, ok = true;
      form.querySelectorAll('input').forEach(function (i) {
        v[i.id] = i.valueAsNumber;
        if (!(v[i.id] >= 0)) ok = false;
      });
      var out = ok ? sums[form.dataset.calc](v) : {};
      form.querySelectorAll('[data-out]').forEach(function (el) {
        var n = out[el.dataset.out];
        el.textContent = Number.isFinite(n) ? n.toLocaleString('en', { maximumFractionDigits: 2 }) : 'Not possible';
        if (!ok) el.textContent = '–';
      });
    });
  });

  // Enquiry form
  var form = document.getElementById('enquiry');
  if (form) {
    var budget = form.elements.budget;
    var showCurrency = function () {
      var labels = JSON.parse(budget.dataset[form.elements.currency.value]);
      labels.forEach(function (text, i) { budget.options[i + 1].textContent = text; });
    };
    form.querySelectorAll('[name="currency"]').forEach(function (r) { r.addEventListener('change', showCurrency); });
    showCurrency();

    var status = form.querySelector('.status');
    var button = form.querySelector('[type="submit"]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      status.textContent = '';
      button.disabled = true;
      fetch(form.action, { method: 'POST', headers: { accept: 'application/json' }, body: new FormData(form) })
        .then(function (res) {
          return res.json().catch(function () { return {}; }).then(function (data) {
            if (!res.ok || !data.ok) throw new Error(res.status === 400 ? data.message : '');
          });
        })
        .then(function () {
          track('enquiry_sent', { level: budget.value });
          location.href = '/thank-you';
        })
        .catch(function (err) {
          button.disabled = false;
          // Only messages the server wrote about the visitor's own input are shown as they are.
          if (/^Please /.test(err.message)) { status.textContent = err.message; return; }
          // Sending failed: offer the same details as a ready WhatsApp message, so the enquiry is not lost.
          var get = function (n) { return form.elements[n].value.trim(); };
          var needs = [].filter.call(form.querySelectorAll('[name="services"]:checked'), Boolean).map(function (i) { return i.value; }).join(', ');
          var text = ['Hello Basaito, I would like a growth audit.', 'Name: ' + get('name'), 'Email: ' + get('email'), 'Company: ' + get('company'),
            get('website') && 'Website: ' + get('website'), needs && 'Needs: ' + needs,
            'Monthly ad budget: ' + budget.options[budget.selectedIndex].textContent, get('message')].filter(Boolean).join('\n');
          var link = document.createElement('a');
          link.href = form.dataset.whatsapp + '?text=' + encodeURIComponent(text);
          link.target = '_blank';
          link.rel = 'noopener';
          link.textContent = 'Send it on WhatsApp instead';
          status.textContent = 'Your message was not sent, and what you typed is still here. ';
          status.append(link, '.');
        });
    });
  }
}());
