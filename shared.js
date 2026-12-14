/* Shared CoderKube browser behavior. Page-specific experiences stay in each page script. */
(() => {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const HOVER = matchMedia('(hover: hover)').matches;
  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.defaults({ ease: 'power3.out' });
    ScrollTrigger.config({ ignoreMobileResize: true });
  }

  let lenis = null;
  if (!RM && window.Lenis && window.gsap && window.ScrollTrigger) {
    lenis = new Lenis({ lerp: .09 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(time => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  if (window.lucide) lucide.createIcons({ attrs: { 'stroke-width': 1.65 } });

  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || link.hash.length < 2) return;
    const target = $(link.hash);
    if (!target) return;
    event.preventDefault();
    if (lenis && !RM) lenis.scrollTo(target, { offset: -60, duration: 1.25 });
    else target.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
  });

  function initChrome(sections) {
    if (!window.gsap || !window.ScrollTrigger) return;
    const nav = $('#main-nav');
    const navBar = nav ? $('.nav-bar', nav) : null;
    const logo = nav ? $('.logo', nav) : null;
    const navRight = nav ? $('.nav-right', nav) : null;
    const progress = $('#bar');
    if (progress) gsap.to(progress, { scaleX: 1, ease: 'none', scrollTrigger: { scrub: .3, start: 0, end: 'max' } });

    if (nav && navBar && logo && navRight) {
      const darkZones = $$('[data-nav-theme="dark"], .cta-big');
      const measure = () => {
        if (innerWidth <= 900) return;
        const wasPill = nav.classList.contains('is-pill');
        nav.classList.remove('is-pill');
        const barWidth = navBar.getBoundingClientRect().width;
        const pillWidth = Math.min(barWidth, Math.round(logo.getBoundingClientRect().width + navRight.getBoundingClientRect().width + 68));
        navBar.style.setProperty('--pill-w', `${pillWidth}px`);
        navBar.style.setProperty('--pill-dl', `${Math.round((barWidth - pillWidth) / 2 + 22)}px`);
        navBar.style.setProperty('--pill-dr', `${-Math.round((barWidth - pillWidth) / 2 + 8)}px`);
        if (wasPill) nav.classList.add('is-pill');
      };
      const sync = () => {
        const pill = innerWidth > 900 && scrollY > 60;
        nav.classList.toggle('is-pill', pill);
        const dark = pill && darkZones.some(zone => {
          const rect = zone.getBoundingClientRect();
          return rect.top < 44 && rect.bottom > 44;
        });
        nav.classList.toggle('on-dark', dark);
      };
      measure(); sync();
      document.fonts?.ready.then(() => { measure(); sync(); });
      addEventListener('resize', measure);
      addEventListener('resize', sync);
      addEventListener('scroll', sync, { passive: true });
    }

    const menu = $('#menu'), menuButton = $('#bg');
    if (menu && menuButton) {
      let open = false;
      const toggle = next => {
        open = next;
        const label = $('span', menuButton);
        if (label) label.textContent = open ? 'Close' : 'Menu';
        menuButton.setAttribute('aria-expanded', String(open));
        menu.setAttribute('aria-hidden', String(!open));
        if (open) {
          if (lenis) lenis.stop();
          document.body.style.overflow = 'hidden';
          gsap.set(menu, { visibility: 'visible' });
        } else {
          if (lenis) lenis.start();
          document.body.style.overflow = '';
        }
        const clipPath = open ? 'circle(150% at calc(100% - 60px) 40px)' : 'circle(0% at calc(100% - 60px) 40px)';
        if (RM) {
          menu.style.clipPath = clipPath;
          if (!open) menu.style.visibility = 'hidden';
        } else {
          gsap.to(menu, { clipPath, duration: .75, ease: 'power4.inOut', onComplete: () => { if (!open) gsap.set(menu, { visibility: 'hidden' }); } });
        }
      };
      menuButton.addEventListener('click', () => toggle(!open));
      $$('#menu a').forEach(link => link.addEventListener('click', () => toggle(false)));
      document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && open) { toggle(false); menuButton.focus(); }
      });
    }

    const rail = $('#rail'), track = $('#rail-track');
    if (!rail || !track) return;
    const index = $('#rail-idx'), label = $('#rail-lbl');
    const TICKS = 35, MAJOR_EVERY = 5, SPACING = 8, LERP = .12;
    const ticks = [], majors = [], widths = [];
    for (let i = 0; i < TICKS; i++) {
      const major = i % MAJOR_EVERY === 0;
      const tick = document.createElement('div');
      tick.className = major ? 'scroll-tick-major' : 'scroll-tick';
      track.appendChild(tick); ticks.push(tick); majors.push(major); widths.push(major ? 38 : 22);
    }
    rail.style.height = `${(TICKS - 1) * SPACING}px`;
    const sectionEls = sections.map(([id]) => document.getElementById(id));
    const darkSections = $$('[data-nav-theme="dark"]');
    let lastY = scrollY, lastTime = performance.now(), velocity = 0, radius = 2, scrollProgress = 0, hideTimer, dragging = false, frameActive = false;
    const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
    const lerp = (a, b, amount) => a + (b - a) * amount;
    const getProgress = () => {
      const maxScroll = document.documentElement.scrollHeight - innerHeight;
      return maxScroll > 0 ? clamp(scrollY / maxScroll, 0, 1) : 0;
    };
    function frame(instant = false) {
      const now = performance.now(), dt = Math.max(1, now - lastTime);
      velocity = velocity * .92 + Math.abs(scrollY - lastY) / dt * .08;
      const targetProgress = getProgress();
      scrollProgress = instant ? targetProgress : lerp(scrollProgress, targetProgress, LERP);
      const activeTick = scrollProgress * (TICKS - 1);
      const targetRadius = clamp(2 + velocity * .3 * 100 * .08, 2, 8);
      radius = instant ? 2 : lerp(radius, targetRadius, LERP);
      const railRect = rail.getBoundingClientRect(), mid = railRect.top + railRect.height / 2;
      const dark = darkSections.some(section => { const r = section.getBoundingClientRect(); return r.top < mid && r.bottom > mid; });
      rail.classList.toggle('on-dark', dark);
      let activeSection = 0;
      sectionEls.forEach((section, i) => { if (section && section.getBoundingClientRect().top <= innerHeight * .45) activeSection = i; });
      if (index) index.textContent = String(activeSection + 1).padStart(2, '0');
      if (label) label.textContent = sections[activeSection]?.[1] || '';
      let maxDelta = 0;
      ticks.forEach((tick, i) => {
        const minWidth = majors[i] ? 38 : 22, maxWidth = majors[i] ? 48 : 48;
        const distance = Math.abs(i - activeTick);
        let influence = distance <= radius ? 1 - distance / radius : 0;
        influence = influence * influence * (3 - 2 * influence);
        const target = minWidth + (maxWidth - minWidth) * influence;
        const width = instant ? target : lerp(widths[i], target, LERP);
        maxDelta = Math.max(maxDelta, Math.abs(width - widths[i])); widths[i] = width;
        tick.style.width = `${width.toFixed(1)}px`;
        if (influence > .72) tick.style.background = dark ? '#8b97ff' : '#2438ff';
        else if (influence > .06) {
          const alpha = (dark ? .3 + .7 * influence : .22 + .78 * influence).toFixed(2);
          tick.style.background = dark ? `rgba(255,255,255,${alpha})` : `rgba(20,20,20,${alpha})`;
        } else tick.style.background = dark ? (majors[i] ? 'rgba(255,255,255,.38)' : 'rgba(255,255,255,.2)') : '';
      });
      lastY = scrollY; lastTime = now;
      const settled = Math.abs(scrollProgress - targetProgress) < .0003 && velocity < .002 && Math.abs(radius - 2) < .02 && maxDelta < .05;
      if (!RM && !instant && !settled) requestAnimationFrame(() => frame());
      else frameActive = false;
    }
    const kick = () => {
      if (RM) { frame(true); return; }
      if (!frameActive) { frameActive = true; lastTime = performance.now(); requestAnimationFrame(() => frame()); }
    };
    const scrub = clientY => {
      const rect = rail.getBoundingClientRect();
      const ratio = clamp((clientY - rect.top) / rect.height, 0, 1);
      const destination = ratio * (document.documentElement.scrollHeight - innerHeight);
      if (lenis && !RM) lenis.scrollTo(destination, { duration: .9 });
      else scrollTo({ top: destination, behavior: RM ? 'auto' : 'smooth' });
      kick();
    };
    rail.addEventListener('pointerdown', event => { dragging = true; rail.setPointerCapture(event.pointerId); scrub(event.clientY); });
    rail.addEventListener('pointermove', event => { if (dragging) scrub(event.clientY); });
    rail.addEventListener('pointerup', () => { dragging = false; });
    rail.addEventListener('pointercancel', () => { dragging = false; });
    addEventListener('scroll', () => { rail.classList.add('is-scrolling'); clearTimeout(hideTimer); hideTimer = setTimeout(() => rail.classList.remove('is-scrolling'), 850); kick(); }, { passive: true });
    frame(true);
  }

  function initMarquees() {
    if (!window.gsap || !window.ScrollTrigger || RM) return;
    $$('.mq').forEach(marquee => {
      const track = marquee.firstElementChild;
      if (!track) return;
      const direction = +marquee.dataset.sp;
      const tween = gsap.to(track, { xPercent: direction < 0 ? -50 : 0, startAt: { xPercent: direction < 0 ? 0 : -50 }, duration: 30, ease: 'none', repeat: -1 });
      marquee.addEventListener('pointerenter', () => gsap.to(tween, { timeScale: .12, duration: .35, overwrite: true }));
      marquee.addEventListener('pointerleave', () => gsap.to(tween, { timeScale: 1, duration: .45, overwrite: true }));
      ScrollTrigger.create({ trigger: marquee, onUpdate: trigger => {
        if (!marquee.matches(':hover')) gsap.to(tween, { timeScale: 1 + Math.min(6, Math.abs(trigger.getVelocity()) / 300), duration: .2, overwrite: true, onComplete: () => gsap.to(tween, { timeScale: 1, duration: 1 }) });
      } });
    });
  }

  function initBridges() {
    if (!window.gsap || !window.ScrollTrigger) return;
    $$('.bridge').forEach(bridge => {
      const path = $('.bridge-svg path', bridge);
      if (!path) return;
      const length = Math.ceil(path.getTotalLength());
      path.style.strokeDasharray = length;
      path.style.strokeDashoffset = RM ? 0 : length;
      if (!RM) gsap.to(path, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: bridge, start: 'top 88%', end: 'top 35%', scrub: true } });
    });
  }

  function initFooter() {
    const topButton = $('#ft-top-btn');
    topButton?.addEventListener('click', () => {
      if (lenis && !RM) lenis.scrollTo(0, { duration: 1.4 });
      else scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' });
    });
    const canvas = $('#dots');
    if (!canvas) return;
    const context = canvas.getContext('2d'), dpr = Math.min(devicePixelRatio || 1, 2), section = canvas.parentElement;
    let points = [], mouseX = -999, mouseY = -999, active = false, raf = 0;
    function build() {
      const rect = section.getBoundingClientRect();
      canvas.width = Math.round(rect.width * dpr); canvas.height = Math.round(rect.height * dpr);
      points = [];
      for (let x = 20 * dpr; x < canvas.width; x += 38 * dpr) for (let y = 20 * dpr; y < canvas.height; y += 38 * dpr) points.push({ x, y, ox: x, oy: y });
      if (RM) draw();
    }
    function draw() {
      context.clearRect(0, 0, canvas.width, canvas.height);
      points.forEach(point => {
        const dx = point.x - mouseX, dy = point.y - mouseY, distance = Math.hypot(dx, dy) || 1;
        const hot = !RM && distance < 180 * dpr, force = hot ? 1 - distance / (180 * dpr) : 0;
        const tx = point.ox + (hot ? dx / distance * force * 55 * dpr : 0), ty = point.oy + (hot ? dy / distance * force * 55 * dpr : 0);
        point.x += (tx - point.x) * .12; point.y += (ty - point.y) * .12;
        context.fillStyle = hot ? '#8b97ff' : 'rgba(245,245,244,.25)';
        context.beginPath(); context.arc(point.x, point.y, (1.5 + force * 3) * dpr, 0, Math.PI * 2); context.fill();
      });
    }
    function loop() { if (!active || RM) { raf = 0; return; } draw(); raf = requestAnimationFrame(loop); }
    build(); addEventListener('resize', build);
    if (HOVER && !RM) {
      section.addEventListener('pointermove', event => { const rect = canvas.getBoundingClientRect(); mouseX = (event.clientX - rect.left) * dpr; mouseY = (event.clientY - rect.top) * dpr; });
      section.addEventListener('pointerleave', () => { mouseX = mouseY = -999; });
    }
    new IntersectionObserver(entries => { active = entries[0].isIntersecting; if (active && !RM && !raf) loop(); }).observe(section);
  }

  function refreshLayout() {
    if (!window.ScrollTrigger) return;
    const refresh = () => ScrollTrigger.refresh();
    addEventListener('load', refresh, { once: true });
    document.fonts?.ready.then(refresh);
  }

  window.CoderKubeUI = { RM, HOVER, $, $$, get lenis() { return lenis; }, initChrome, initMarquees, initBridges, initFooter, refreshLayout };
})();
