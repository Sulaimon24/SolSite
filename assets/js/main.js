// ArbitrageX demo interactions
(() => {
  const $ = (sel, ctx=document) => ctx.querySelector(sel);
  const $$ = (sel, ctx=document) => Array.from(ctx.querySelectorAll(sel));

  // Mobile nav toggle
  const toggle = $('.nav__toggle');
  const list = $('.nav__list');
  if (toggle && list){
    toggle.addEventListener('click', () => {
      const open = list.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Year
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  // Scroll reveal
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: .12 });
  $$('.reveal').forEach(el => io.observe(el));

  // Counter / stats animation (simple demo)
  const counters = $$('.stat__num');
  const animateNumber = (el) => {
    const targetText = el.dataset.target || '0';
    let target, suffix='';
    if (targetText.endsWith('d')) { target = parseFloat(targetText); suffix = 'd'; }
    else if (targetText.endsWith('%')) { target = parseFloat(targetText); suffix = '%'; }
    else { target = parseFloat(targetText); }

    let current = 0;
    const step = Math.max(1, Math.floor(target / 60));
    const tick = () => {
      current += step;
      if (current >= target) current = target;
      el.textContent = suffix ? current + suffix : current;
      if (current < target) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  counters.forEach(animateNumber);

  // Fake price ticker oscillation
  const priceEls = $$('[data-tick]');
  const chipEls  = $$('[data-chip]');
  setInterval(() => {
    priceEls.forEach((el, idx) => {
      const base = parseFloat(el.textContent.replace(/[₿Ξ◎, ]/g,'')) || 100;
      const delta = (Math.random() - 0.5) * (idx === 0 ? 300 : 10);
      const next = Math.max(0, base + delta);
      el.textContent = (idx === 0 ? '₿ ' : idx === 1 ? 'Ξ ' : '◎ ') + next.toLocaleString(undefined, {maximumFractionDigits:2});
    });
    chipEls.forEach(ch => {
      const val = (Math.random() - 0.5) * 4;
      ch.textContent = (val>=0?'+':'') + val.toFixed(1) + '%';
      ch.classList.toggle('chip--up', val>=0);
      ch.classList.toggle('chip--down', val<0);
    });
  }, 1200);

  // Simulate arbitrage button
  const btn = $('#simulate');
  if (btn){
    btn.addEventListener('click', () => {
      btn.disabled = true;
      btn.textContent = 'Scanning...';
      setTimeout(() => { btn.textContent = 'Comparing routes...'; }, 1100);
      setTimeout(() => { btn.textContent = 'Executing...'; }, 2100);
      setTimeout(() => { btn.textContent = 'Done — hypothetical +0.8%'; btn.disabled = false; }, 3300);
    });
  }

  // Close menu on link click (mobile)
  $$('.nav__link').forEach(a => a.addEventListener('click', () => {
    list?.classList.remove('is-open');
    toggle?.setAttribute('aria-expanded', 'false');
  }));
})();
