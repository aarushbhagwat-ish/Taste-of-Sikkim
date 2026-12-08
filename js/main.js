/* The Taste of Sikkim - shared scripts */
(function () {
  // mobile nav
  const burger = document.querySelector('.burger');
  const list = document.querySelector('.nav ul');
  if (burger) burger.addEventListener('click', () => {
    const open = list.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });

  // scroll reveal
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: .12 }) : null;
  document.querySelectorAll('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('in'));

  // open / closed status (11:30 AM - 9:00 PM, India time)
  const st = document.querySelectorAll('[data-status]');
  if (st.length) {
    const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
    const h = +parts.find(p => p.type === 'hour').value % 24, m = +parts.find(p => p.type === 'minute').value;
    const mins = h * 60 + m, open = mins >= 11 * 60 + 30 && mins < 21 * 60;
    st.forEach(el => {
      el.querySelector('.dot').classList.add(open ? 'on' : 'off');
      el.querySelector('.txt').textContent = open ? 'Open now · until 9:00 PM' : 'Closed now · opens 11:30 AM';
    });
  }

  // lightbox
  const lb = document.querySelector('.lb');
  if (lb) {
    const img = lb.querySelector('img');
    let group = [], idx = 0;
    const show = i => { idx = (i + group.length) % group.length; img.src = group[idx].src; img.alt = group[idx].alt; };
    document.querySelectorAll('[data-lb]').forEach(el => {
      el.addEventListener('click', () => {
        const name = el.dataset.lb;
        group = [...document.querySelectorAll('[data-lb="' + name + '"] img, img[data-lb="' + name + '"]')];
        const self = el.tagName === 'IMG' ? el : el.querySelector('img');
        idx = group.indexOf(self); show(idx); lb.classList.add('open');
      });
    });
    lb.querySelector('.x').onclick = () => lb.classList.remove('open');
    lb.querySelector('.p').onclick = e => { e.stopPropagation(); show(idx - 1); };
    lb.querySelector('.n').onclick = e => { e.stopPropagation(); show(idx + 1); };
    lb.addEventListener('click', e => { if (e.target === lb) lb.classList.remove('open'); });
    document.addEventListener('keydown', e => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') lb.classList.remove('open');
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
  }

  // interactive menu
  const mount = document.getElementById('menu-grid');
  if (mount) {
    const V = 'v', N = 'n', D = 'd'; // veg, non-veg, drink / no mark
    const MENU = [
      { cat: 'Momos & Noodles Corner', skip: true },
      { cat: 'Thukpa', items: [['Thukpa with boiled veggies', 150, V], ['Roasted chicken thukpa', 180, N]] },
      { cat: 'Thenthuk', items: [['Thenthuk with boiled veggies', 170, V], ['Roasted chicken thenthuk', 200, N]] },
      { cat: 'Phaley', items: [['Veg phaley', 130, V], ['Chicken sha-phaley', 180, N], ['Paneer phaley', 160, V]] },
      { cat: 'Fried Rice', items: [['Veg fried rice', 130, V], ['Egg fried rice', 160, N], ['Chicken fried rice', 180, N]] },
      { cat: 'Breakfast & Wraps', items: [['Omelette (2 eggs)', 80, N], ['Tortilla veg wrap', 140, V], ['Tortilla chicken wrap', 200, N], ['Tortilla paneer wrap', 170, V]] },
      { cat: 'Salad', items: [['Stir-fried veg salad', 120, V], ['Boiled eggs salad (4 eggs)', 150, N], ['Stir-fried chicken salad', 250, N], ['Paneer salad with stir veggies', 200, V]] },
      { cat: 'Hot Coffee', items: [['Hot milk coffee', 100, D], ['Hot chocolate', 150, D], ['Hazelnut hot milk coffee', 120, D], ['Black hot coffee', 60, D]] },
      { cat: 'Iced Coffee', items: [['Hazelnut iced latte', 180, D], ['Caramel iced latte', 180, D], ['Iced milk coffee', 120, D], ['Iced coffee black', 80, D]] },
      { cat: 'Matcha', items: [['Blueberry iced matcha', 250, D], ['Strawberry iced matcha', 220, D], ['Mango iced matcha', 220, D], ['Caramel iced matcha', 250, D], ['Hazelnut iced matcha', 250, D]] },
      { cat: 'Mocktails', items: [['Lemonade', 100, D], ['Orange fusion', 150, D], ['Watermelon mojito', 150, D], ['Mint mojito', 150, D], ['Blue bliss', 150, D], ['Twilight tang', 150, D], ['Peach ice tea', 150, D], ['Lemon ice tea', 150, D]] },
      { cat: 'Milk Frappe', items: [['Chocolate', 180, D], ['Butterscotch', 180, D], ['Strawberry', 180, D], ['Blue berry', 180, D], ['Mango', 180, D], ['Kit kat', 180, D], ['Oreo', 180, D]] },
      { cat: 'Beverages', items: [['Coke (250 ml)', 40, D]] }
    ].filter(c => !c.skip);

    const GROUPS = {
      'All': MENU.map(c => c.cat),
      'Food': ['Thukpa', 'Thenthuk', 'Phaley', 'Fried Rice', 'Breakfast & Wraps', 'Salad'],
      'Coffee & Matcha': ['Hot Coffee', 'Iced Coffee', 'Matcha'],
      'Coolers': ['Mocktails', 'Milk Frappe', 'Beverages']
    };
    let group = 'All', q = '';
    const tabs = document.getElementById('menu-tabs'), box = mount, none = document.getElementById('none');
    Object.keys(GROUPS).forEach(g => {
      const b = document.createElement('button');
      b.className = 'chip' + (g === group ? ' on' : ''); b.textContent = g;
      b.onclick = () => { group = g; tabs.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c === b)); render(); };
      tabs.appendChild(b);
    });
    document.getElementById('menu-search').addEventListener('input', e => { q = e.target.value.trim().toLowerCase(); render(); });

    function render() {
      box.innerHTML = '';
      let shown = 0;
      MENU.filter(c => GROUPS[group].includes(c.cat)).forEach(c => {
        const items = c.items.filter(i => !q || i[0].toLowerCase().includes(q) || c.cat.toLowerCase().includes(q));
        if (!items.length) return;
        shown++;
        const d = document.createElement('div'); d.className = 'mcat';
        d.innerHTML = '<h3>' + c.cat + '</h3>' + items.map(i =>
          '<div class="mitem">' + (i[2] === V ? '<span class="veg" title="Vegetarian"></span>' : i[2] === N ? '<span class="nv" title="Non-vegetarian"></span>' : '') +
          '<span>' + i[0] + '</span><span class="dots"></span><span class="pr">₹' + i[1] + '</span></div>').join('');
        box.appendChild(d);
      });
      none.style.display = shown ? 'none' : 'block';
    }
    render();
  }

  // contact form
  const form = document.getElementById('contact-form');
  if (form) form.addEventListener('submit', async e => {
    e.preventDefault();
    const msg = document.getElementById('form-msg');
    const action = form.getAttribute('data-endpoint');
    try {
      if (action && !action.includes('YOUR_FORM_ID')) {
        const r = await fetch(action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (!r.ok) throw new Error();
      }
      msg.textContent = 'Thank you! Your message has been received. We will reply by email soon.';
      msg.style.background = '#e8f3e6'; msg.style.color = '#2e6a3a';
      form.reset();
    } catch (err) {
      msg.textContent = 'Sorry, something went wrong. Please try again in a moment.';
      msg.style.background = '#f8e3e1'; msg.style.color = '#8a2a22';
    }
    msg.style.display = 'block';
  });
})();
