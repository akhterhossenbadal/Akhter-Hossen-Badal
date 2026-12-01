
const $ = s => document.querySelector(s);
const root = document.documentElement;

    // Theme
    try { const t = localStorage.getItem('theme'); if (t) root.dataset.theme = t; } catch (e) { }
    $('#theme').onclick = () => {
      const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches;
      root.dataset.theme = dark ? 'light' : 'dark';
      try { localStorage.setItem('theme', root.dataset.theme); } catch (e) { }
    };

    // Mobile menu
    const mb = $('#menuBtn'), menu = $('#menu');
    mb.onclick = () => { const o = menu.classList.toggle('hidden'); mb.setAttribute('aria-expanded', String(!o)); };
    menu.querySelectorAll('a').forEach(a => a.onclick = () => { menu.classList.add('hidden'); mb.setAttribute('aria-expanded', 'false'); });
    $('#yr').textContent = new Date().getFullYear();

    // Hero typing
    const lines = `const developer = {
  name: "Alex Rahman",
  role: "Full Stack Developer",
  frontend: ["React", "Tailwind", "TypeScript"],
  backend: ["Node.js", "Laravel", "PostgreSQL"],
  shipsOnTime: true,
};

developer.build("your next idea");`;
    const code = $('#code');
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) code.textContent = lines;
    else { let i = 0; (function type() { code.textContent = lines.slice(0, ++i); if (i < lines.length) setTimeout(type, 28); })(); }

    // Skills
    const skills = {
      Frontend: ['Layers that people see and touch.', ['HTML5 & CSS3', 'Tailwind CSS', 'JavaScript (ES2023)', 'TypeScript', 'React & Next.js', 'Accessibility']],
      Backend: ['Servers, APIs and business logic.', ['Node.js & Express', 'Laravel & PHP', 'REST & GraphQL', 'Authentication', 'Python', 'Testing']],
      Data: ['Storing and querying data well.', ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Prisma ORM', 'Schema design']],
      DevOps: ['Getting code live and keeping it there.', ['Git & GitHub Actions', 'Docker', 'AWS & Vercel', 'Nginx', 'Monitoring', 'CI/CD']]
    };
    const tabs = $('#skillTabs'), body = $('#skillBody');
    function showSkill(k) {
      tabs.querySelectorAll('button').forEach(b => { const on = b.dataset.k === k; b.setAttribute('aria-selected', on); b.className = 'rounded-full border px-5 py-2 text-sm font-semibold transition ' + (on ? 'border-brand bg-brand text-brandink' : 'border-line hover:border-brand'); });
      body.innerHTML = `<p class="font-head text-2xl font-bold">${skills[k][0]}</p><ul class="grid grid-cols-2 gap-3 sm:grid-cols-3">${skills[k][1].map(s => `<li class="rounded-xl border border-line bg-bg px-4 py-3 text-sm font-medium">${s}</li>`).join('')}</ul>`;
    }
    Object.keys(skills).forEach(k => { const b = document.createElement('button'); b.role = 'tab'; b.dataset.k = k; b.textContent = k; b.onclick = () => showSkill(k); tabs.append(b); });
    showSkill('Frontend');

    // Projects
    const projects = [
      { t: 'ShipTrack', c: 'Full stack', d: 'Real-time shipment tracking dashboard with live maps and role-based access.', s: ['React', 'Node.js', 'PostgreSQL'] },
      { t: 'Cartly', c: 'Full stack', d: 'Headless storefront with Stripe checkout and an admin panel for inventory.', s: ['Next.js', 'Stripe', 'MongoDB'] },
      { t: 'Foliobase', c: 'Frontend', d: 'Drag-and-drop portfolio builder with themes and one-click export.', s: ['TypeScript', 'Tailwind'] },
      { t: 'Pingboard', c: 'Backend', d: 'Uptime monitoring API that checks 10,000 endpoints a minute and sends alerts.', s: ['Node.js', 'Redis', 'Docker'] },
      { t: 'Recipe Atlas', c: 'Frontend', d: 'Searchable recipe app that works offline and installs on phones.', s: ['JavaScript', 'PWA'] },
      { t: 'LedgerLite', c: 'Backend', d: 'Invoicing REST API with PDF generation and webhooks.', s: ['Laravel', 'MySQL'] }
    ];
    const cats = ['All', 'Full stack', 'Frontend', 'Backend'];
    const grid = $('#grid'), filters = $('#filters');
    function render(f) {
      filters.querySelectorAll('button').forEach(b => { const on = b.textContent === f; b.setAttribute('aria-pressed', on); b.className = 'rounded-full border px-4 py-1.5 text-sm font-medium transition ' + (on ? 'border-brand bg-brand text-brandink' : 'border-line bg-surf hover:border-brand'); });
      grid.innerHTML = projects.filter(p => f === 'All' || p.c === f).map(p => `
    <article class="card flex flex-col rounded-2xl border border-line bg-surf p-6">
      <p class="text-sm text-mute">${p.c}</p>
      <h3 class="mt-1 text-2xl font-bold">${p.t}</h3>
      <p class="mt-3 flex-1 text-mute">${p.d}</p>
      <ul class="mt-5 flex flex-wrap gap-2">${p.s.map(s => `<li class="rounded-md bg-bg px-2.5 py-1 text-xs font-medium">${s}</li>`).join('')}</ul>
      <div class="mt-5 flex gap-4 text-sm font-semibold text-brand"><a href="#" class="underline underline-offset-4">Live demo</a><a href="#" class="underline underline-offset-4">Source code</a></div>
    </article>`).join('');
    }
    cats.forEach(c => { const b = document.createElement('button'); b.textContent = c; b.onclick = () => render(c); filters.append(b); });
    render('All');

    // Contact form validation
    $('#form').addEventListener('submit', e => {
      e.preventDefault();
      const rules = [
        ['#name', v => v.trim().length >= 2, 'Enter your name.'],
        ['#email', v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Enter a valid email address, like you@example.com.'],
        ['#msg', v => v.trim().length >= 10, 'Write at least 10 characters about your project.']
      ];
      let ok = true;
      rules.forEach(([sel, test, msg]) => {
        const el = $(sel), err = el.nextElementSibling, bad = !test(el.value);
        err.textContent = bad ? msg : ''; err.classList.toggle('hidden', !bad);
        el.setAttribute('aria-invalid', bad); if (bad) ok = false;
      });
      $('#ok').classList.toggle('hidden', !ok);
      if (ok) e.target.reset();
    });

    // Animated particle background
    const cv = $('#bg'), cx = cv.getContext('2d'), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
    let W, H, pts = [], mx = -999, my = -999, col = '#2b4bff', fr = 0;
    function size() { const d = devicePixelRatio || 1; W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0); pts = Array.from({ length: Math.min(90, Math.floor(W * H / 16000)) }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 })); }
    function line(a, b, al) { cx.globalAlpha = al; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke(); }
    function tick() {
      if (fr++ % 60 === 0) col = getComputedStyle(root).getPropertyValue('--brand').trim() || col;
      cx.clearRect(0, 0, W, H); cx.fillStyle = col; cx.strokeStyle = col;
      for (const p of pts) { if (!still) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1; } cx.globalAlpha = .6; cx.beginPath(); cx.arc(p.x, p.y, 1.6, 0, 6.283); cx.fill(); }
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) { const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y); if (d < 130) line(a, b, (1 - d / 130) * .35); }
        const dm = Math.hypot(a.x - mx, a.y - my); if (dm < 160) line(a, { x: mx, y: my }, (1 - dm / 160) * .6);
      }
      if (!still) requestAnimationFrame(tick);
    }
    addEventListener('resize', () => { size(); still && tick(); });
    addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; });
    size(); tick();

    // Scroll progress, active nav link, counters
    addEventListener('scroll', () => { const h = root.scrollHeight - innerHeight; $('#bar').style.width = (h > 0 ? scrollY / h * 100 : 0) + '%'; }, { passive: true });
    const links = [...document.querySelectorAll('nav ul a')];
    const so = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('text-brand', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
    ['services', 'skills', 'projects', 'experience', 'quote', 'contact'].forEach(id => so.observe($('#' + id)));
    const co = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return; co.unobserve(e.target); const t = +e.target.dataset.count;
      if (still) { e.target.textContent = t; return; }
      let s = null; const step = ts => { s ??= ts; const k = Math.min((ts - s) / 1200, 1); e.target.textContent = Math.round(t * k); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step);
    }), { threshold: .6 });
    document.querySelectorAll('[data-count]').forEach(el => { el.textContent = 0; co.observe(el); });

    // Notepad
    const np = $('#np'), ta = $('#npText'), sel = $('#npSel'), st = $('#npStat');
    let notes = [{ text: '' }], cur = 0;
    try { const s = JSON.parse(localStorage.getItem('notes') || 'null'); if (Array.isArray(s) && s.length) notes = s; } catch (e) { }
    const label = n => (n.text.trim().split('\n')[0] || 'Untitled note').slice(0, 30);
    const save = () => { try { localStorage.setItem('notes', JSON.stringify(notes)); st.textContent = 'Saved'; } catch (e) { st.textContent = 'Could not save in this browser'; } };
    const count = () => { const w = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0; $('#npCount').textContent = w + (w === 1 ? ' word' : ' words'); };
    function load() { sel.replaceChildren(...notes.map((n, i) => new Option(label(n), i))); sel.value = cur; ta.value = notes[cur].text; count(); }
    function setNp(open) { np.classList.toggle('translate-x-full', !open); np.inert = !open; $('#npBtn').setAttribute('aria-expanded', open); if (open) ta.focus(); }
    np.inert = true; load();
    $('#npBtn').onclick = () => setNp(true); $('#npClose').onclick = () => setNp(false);
    addEventListener('keydown', e => { if (e.key === 'Escape') setNp(false); });
    ta.oninput = () => { notes[cur].text = ta.value; sel.options[cur].text = label(notes[cur]); count(); save(); };
    sel.onchange = () => { cur = +sel.value; load(); };
    $('#npNew').onclick = () => { notes.push({ text: '' }); cur = notes.length - 1; load(); save(); ta.focus(); };
    $('#npDel').onclick = () => { if (notes.length > 1) notes.splice(cur, 1); else notes[0].text = ''; cur = Math.min(cur, notes.length - 1); load(); save(); st.textContent = 'Note deleted'; };
    $('#npCopy').onclick = () => { (navigator.clipboard ? navigator.clipboard.writeText(ta.value) : Promise.reject()).then(() => st.textContent = 'Copied to clipboard').catch(() => { ta.select(); st.textContent = 'Press Ctrl+C to copy'; }); };

    // Neon skyline and grid floor
    let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    let c = '<defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b13cff"/><stop offset="1" stop-color="#2a0b5e"/></linearGradient><linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3bff"/><stop offset="1" stop-color="#14083a"/></linearGradient></defs>';
    for (let x = 0; x < 1200;) {
      const w = 30 + rnd() * 50, h = 40 + rnd() * 170;
      c += `<rect x="${x}" y="${260 - h}" width="${w}" height="${h}" fill="url(#${rnd() > .55 ? 'g2' : 'g1'})"/>`;
      for (let k = 0; k < h / 14; k++)if (rnd() > .5) c += `<rect x="${(x + 4 + rnd() * (w - 12)).toFixed(1)}" y="${260 - h + 6 + k * 14}" width="6" height="2" fill="${rnd() > .8 ? '#3ef0ff' : '#ffe66b'}" opacity=".7"/>`;
      x += w + 2 + rnd() * 6;
    }
    $('#city').innerHTML = c;
    let g = ''; for (let i = -10; i <= 10; i++)g += `<line x1="${600 + i * 12}" y1="0" x2="${600 + i * 140}" y2="300"/>`;
    for (let j = 1; j <= 6; j++) { const y = 300 * (j / 6) ** 2; g += `<line x1="0" y1="${y}" x2="1200" y2="${y}"/>`; }
    $('#floor').innerHTML = g;

    // Marquee
    $('#mq').innerHTML = Array(2).fill(['HTML5', 'CSS3', 'Tailwind', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js', 'Laravel', 'PostgreSQL', 'MongoDB', 'Docker', 'AWS'].map(t => `<span class="px-6">${t} <span class="text-brand">✦</span></span>`).join('')).join('');

    // Services, process, testimonials, FAQ
    const card = 'card rounded-2xl border border-line bg-surf p-6';
    $('#svc').innerHTML = [['Custom web apps', 'Dashboards, portals and SaaS tools built around how your team works.'], ['APIs and back ends', 'Secure REST and GraphQL services with clean documentation.'], ['Online stores', 'Fast shops with payments, stock tracking and order emails.'], ['Responsive design', 'Interfaces that look right on every phone, tablet and laptop.'], ['Speed and SEO', 'Faster loading, better Lighthouse scores and clean search markup.'], ['Care and support', 'Updates, bug fixes and monitoring after launch.']].map(([t, d]) => `<article class="${card}"><h3 class="text-xl font-bold">${t}</h3><p class="mt-2 text-mute">${d}</p></article>`).join('');
    $('#steps').innerHTML = [['Discover', 'We talk goals, users and budget, then agree on a clear scope.'], ['Design', 'You review wireframes and a visual style before any code is written.'], ['Build', 'I ship working versions every week so you can test and comment.'], ['Launch', 'Deployment, training and a month of free support.']].map(([t, d], i) => `<li class="${card}"><p class="font-head text-3xl font-extrabold text-brand">${i + 1}</p><h3 class="mt-2 text-xl font-bold">${t}</h3><p class="mt-2 text-mute">${d}</p></li>`).join('');
    $('#quotes').innerHTML = [['Alex rebuilt our booking system in six weeks. Bookings are up 40% and the site loads in under a second.', 'Maya Chen, Founder at Trailhead'], ['Clear updates, clean code and no surprises. The easiest developer I have hired.', 'Daniel Okafor, CTO at Northwind'], ['Our store now works perfectly on phones, and sales from mobile have doubled.', 'Sara Ahmed, Owner at Loomcraft']].map(([q, n]) => `<figure class="${card}"><blockquote class="text-mute">“${q}”</blockquote><figcaption class="mt-4 font-semibold">${n}</figcaption></figure>`).join('');
    $('#faq').innerHTML = [['How long does a project take?', 'A landing page takes about one week. A full web app usually takes six to twelve weeks.'], ['Do you work with clients abroad?', 'Yes. I work remotely with clients in any time zone and share progress through weekly calls.'], ['Who owns the code?', 'You do. Everything is handed over in your own repository when the final payment is made.'], ['Can you fix or extend my existing site?', 'Yes. Send me the link or repository and I will review it and suggest a plan.'], ['What happens after launch?', 'You get a month of free support. After that, I offer monthly care plans.']].map(([q, a]) => `<details class="rounded-xl border border-line bg-surf p-5"><summary class="flex items-center justify-between gap-4 font-semibold">${q}<span class="text-2xl text-brand transition">+</span></summary><p class="mt-3 text-mute">${a}</p></details>`).join('');

    // Estimate calculator
    function est() {
      const pages = +$('#qPages').value; $('#qPagesV').textContent = pages;
      const t = +$('#qType').value + pages * 60 + [...document.querySelectorAll('.q:checked')].reduce((s, e) => s + +e.value, 0);
      const r = n => (Math.round(n / 50) * 50).toLocaleString('en-US');
      $('#qOut').textContent = '$' + r(t * .85) + ' – $' + r(t * 1.15);
      const w = Math.max(1, Math.ceil(t / 700)); $('#qWeeks').textContent = w + (w === 1 ? ' week' : '–' + (w + 2) + ' weeks');
    }
    const qs = ['#qType', '#qPages'].map(s => $(s)); qs.forEach(e => e.oninput = est);
    document.querySelectorAll('.q').forEach(e => e.onchange = est); est();