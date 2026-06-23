/* Hotel Monument 1880 — interactions */
(function () {
  'use strict';

  /* ---------- Header scroll state ---------- */
  const header = document.querySelector('.site-header');
  const isSolidPage = header && header.classList.contains('solid');
  function onScroll() {
    if (!header || isSolidPage) return;
    header.classList.toggle('scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  const burger = document.querySelector('.burger');
  const menu = document.querySelector('.mobile-menu');
  if (burger && menu) {
    const toggle = (open) => {
      document.body.classList.toggle('menu-open', open);
      burger.setAttribute('aria-expanded', String(open));
    };
    burger.addEventListener('click', () => toggle(!document.body.classList.contains('menu-open')));
    menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => toggle(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') toggle(false); });
  }

  /* ---------- Reveal on scroll ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  /* ---------- Testimonials slider ---------- */
  const quotes = Array.from(document.querySelectorAll('.quote'));
  const dots = Array.from(document.querySelectorAll('.quote-dots button'));
  if (quotes.length) {
    let idx = 0, timer;
    const show = (i) => {
      idx = (i + quotes.length) % quotes.length;
      quotes.forEach((q, n) => q.classList.toggle('active', n === idx));
      dots.forEach((d, n) => d.classList.toggle('active', n === idx));
    };
    dots.forEach((d, n) => d.addEventListener('click', () => { show(n); restart(); }));
    const restart = () => { clearInterval(timer); timer = setInterval(() => show(idx + 1), 6000); };
    show(0); restart();
  }

  /* ---------- Lightbox (gallery) ---------- */
  const items = Array.from(document.querySelectorAll('[data-lightbox]'));
  if (items.length) {
    const sources = items.map((el) => el.getAttribute('data-full') || el.getAttribute('src'));
    const captions = items.map((el) => el.getAttribute('data-caption') || '');
    const box = document.createElement('div');
    box.className = 'lightbox';
    box.innerHTML =
      '<button class="lightbox__close" aria-label="Close">&times;</button>' +
      '<button class="lightbox__nav prev" aria-label="Previous">&#8249;</button>' +
      '<img alt="">' +
      '<button class="lightbox__nav next" aria-label="Next">&#8250;</button>' +
      '<div class="lightbox__count"></div>';
    document.body.appendChild(box);
    const img = box.querySelector('img');
    const count = box.querySelector('.lightbox__count');
    let cur = 0;
    const render = () => {
      img.src = sources[cur];
      img.alt = captions[cur];
      count.textContent = (cur + 1) + ' / ' + sources.length;
    };
    const open = (i) => { cur = i; render(); box.classList.add('open'); document.body.style.overflow = 'hidden'; };
    const close = () => { box.classList.remove('open'); document.body.style.overflow = ''; };
    const step = (d) => { cur = (cur + d + sources.length) % sources.length; render(); };
    items.forEach((el, i) => el.addEventListener('click', () => open(i)));
    box.querySelector('.lightbox__close').addEventListener('click', close);
    box.querySelector('.next').addEventListener('click', () => step(1));
    box.querySelector('.prev').addEventListener('click', () => step(-1));
    box.addEventListener('click', (e) => { if (e.target === box) close(); });
    document.addEventListener('keydown', (e) => {
      if (!box.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    });
  }

  /* ---------- Date inputs: sensible defaults ---------- */
  const fmt = (d) => d.toISOString().slice(0, 10);
  const today = new Date();
  const tomorrow = new Date(); tomorrow.setDate(today.getDate() + 1);
  document.querySelectorAll('input[type="date"]').forEach((inp) => {
    inp.min = fmt(today);
    if (inp.dataset.default === 'in' && !inp.value) inp.value = fmt(today);
    if (inp.dataset.default === 'out' && !inp.value) inp.value = fmt(tomorrow);
  });

  /* ---------- Booking page: live summary ---------- */
  const bForm = document.querySelector('[data-booking-form]');
  if (bForm) {
    const checkin = bForm.querySelector('[name="checkin"]');
    const checkout = bForm.querySelector('[name="checkout"]');
    const roomInputs = Array.from(bForm.querySelectorAll('input[name="room"]'));
    const guests = bForm.querySelector('[name="guests"]');
    const out = {
      room: document.querySelector('[data-sum-room]'),
      dates: document.querySelector('[data-sum-dates]'),
      nights: document.querySelector('[data-sum-nights]'),
      guests: document.querySelector('[data-sum-guests]'),
      rate: document.querySelector('[data-sum-rate]'),
      subtotal: document.querySelector('[data-sum-subtotal]'),
      tax: document.querySelector('[data-sum-tax]'),
      total: document.querySelector('[data-sum-total]')
    };
    const nightsBetween = (a, b) => {
      if (!a || !b) return 0;
      const d = (new Date(b) - new Date(a)) / 86400000;
      return d > 0 ? Math.round(d) : 0;
    };
    const update = () => {
      const sel = roomInputs.find((r) => r.checked);
      const rate = sel ? Number(sel.dataset.price) : 0;
      const name = sel ? sel.dataset.name : '—';
      const n = nightsBetween(checkin && checkin.value, checkout && checkout.value);
      const subtotal = rate * n;
      const tax = Math.round(subtotal * 0.18);
      const total = subtotal + tax;
      if (out.room) out.room.textContent = name;
      if (out.dates) out.dates.textContent = (checkin && checkin.value ? checkin.value : '—') + ' → ' + (checkout && checkout.value ? checkout.value : '—');
      if (out.nights) out.nights.textContent = n + (n === 1 ? ' night' : ' nights');
      if (out.guests) out.guests.textContent = guests ? guests.value : '2';
      if (out.rate) out.rate.textContent = '$' + rate + ' / night';
      if (out.subtotal) out.subtotal.textContent = '$' + subtotal;
      if (out.tax) out.tax.textContent = '$' + tax;
      if (out.total) out.total.textContent = '$' + total;
    };
    bForm.addEventListener('change', update);
    bForm.addEventListener('input', update);
    update();

    bForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = bForm.querySelector('[data-booking-msg]');
      if (msg) {
        msg.hidden = false;
        msg.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }

  /* ---------- Contact form (front-end only) ---------- */
  const cForm = document.querySelector('[data-contact-form]');
  if (cForm) {
    cForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = cForm.querySelector('[data-contact-msg]');
      if (msg) { msg.hidden = false; }
      cForm.reset();
    });
  }

  /* ---------- Newsletter (front-end only) ---------- */
  document.querySelectorAll('[data-newsletter]').forEach((f) => {
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const i = f.querySelector('input');
      if (i && i.value) { i.value = ''; i.placeholder = 'Thank you — you are subscribed'; }
    });
  });

  /* ---------- Footer year ---------- */
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
