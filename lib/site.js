"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

if (typeof window !== "undefined") {
  window.gsap = gsap;
  window.ScrollTrigger = ScrollTrigger;
  window.Lenis = Lenis;
}

/*
 * All page behaviour (hero carousel, menus, sliders, form checks, scroll reveals).
 * Call initSite() after a page has rendered; it returns a function that undoes everything it set up,
 * so it can run again after every client-side navigation.
 */
export function initSite({ first = true } = {}) {
  let dead = false;
  const cleanups = [];
  const timers = new Set();
  const on = (target, type, fn, opts) => {
    if (!target) return;
    target.addEventListener(type, fn, opts);
    cleanups.push(() => target.removeEventListener(type, fn, opts));
  };
  const setTimeout = (fn, ms, ...a) => {
    const id = window.setTimeout((...x) => { timers.delete(id); fn(...x); }, ms, ...a);
    timers.add(id);
    return id;
  };
  const setInterval = (fn, ms, ...a) => {
    const id = window.setInterval(fn, ms, ...a);
    timers.add(id);
    return id;
  };

  /* Keep animations on real time even when frames are dropped (slow or throttled views) */
  gsap.ticker.lagSmoothing(0);

  /* A new page starts with the mobile menu closed and the page scrolled to the top (unless linking to an anchor) */
  if (!first) {
    document.getElementById("menu")?.classList.remove("is-open");
    document.querySelectorAll(".has-drop.is-open").forEach((d) => d.classList.remove("is-open"));
    document.body.style.overflow = "";
    if (!location.hash) window.scrollTo(0, 0);
  }


  (() => {
    const $ = (s, c = document) => c.querySelector(s);
    const $$ = (s, c = document) => [...c.querySelectorAll(s)];
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* Smooth scroll (Lenis) */
    let lenis = null;
    if (window.Lenis && !reduce) {
      lenis = new Lenis({ duration: 1.1, easing: t => 1 - Math.pow(1 - t, 3) });
      cleanups.push(() => lenis.destroy());
      const raf = t => { if (dead) return; lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }

    const nav = $('#nav');
    const announce = $('#announce');
    const menu = $('#menu');
    const burger = $('#burger');

    /* Announcement strip: dismiss */
    on($('#announceClose'), 'click', () => {
      if (announce && window.gsap && !reduce) {
        gsap.to(announce, { height: 0, paddingTop: 0, paddingBottom: 0, duration: .45, ease: 'power3.out', onComplete: () => announce.remove() });
      } else if (announce) announce.remove();
      sessionStorage.setItem('gemm-announce', '1');
      setTimeout(setNavTop, 500);
    });
    if (announce && sessionStorage.getItem('gemm-announce')) announce.remove();

    /* Mobile menu offset sits under the sticky bar */
    function setNavTop() {
      document.documentElement.style.setProperty('--nav-top', nav.getBoundingClientRect().bottom + 'px');
    }
    setNavTop();
    on(window, 'resize', setNavTop);

    /* Scrolled state */
    /* Transparent over the hero at the top of the page; solid once scrolled or the mobile menu is open */
    const syncTop = () => nav.classList.toggle('is-top', scrollY <= 8 && !menu.classList.contains('is-open'));
    const onScroll = () => {
      nav.classList.toggle('is-scrolled', scrollY > 8);
      syncTop();
      if (menu.classList.contains('is-open')) setNavTop();
    };
    on(window, 'scroll', onScroll, { passive: true });
    onScroll();

    /* Dropdowns */
    const drops = $$('.has-drop');
    const isMobile = () => matchMedia('(max-width:1180px)').matches;
    const closeAll = except => drops.forEach(d => {
      if (d !== except) { d.classList.remove('is-open'); $('.menu__btn', d).setAttribute('aria-expanded', 'false'); }
    });
    drops.forEach(d => {
      const btn = $('.menu__btn', d);
      const set = open => { d.classList.toggle('is-open', open); btn.setAttribute('aria-expanded', open); if (open) closeAll(d); };
      on(btn, 'click', () => set(isMobile() ? !d.classList.contains('is-open') : true));
      let t;
      on(d, 'mouseenter', () => { if (!isMobile()) { clearTimeout(t); set(true); } });
      on(d, 'mouseleave', () => { if (!isMobile()) t = setTimeout(() => set(false), 120); });
    });
    on(document, 'click', e => { if (!e.target.closest('.has-drop')) closeAll(); });
    on(document, 'keydown', e => { if (e.key === 'Escape') { closeAll(); closeMenu(); } });

    /* Mobile menu */
    function openMenu() {
      setNavTop();
      menu.classList.add('is-open');
      syncTop();
      burger.setAttribute('aria-expanded', 'true');
      burger.setAttribute('aria-label', 'Close menu');
      lenis && lenis.stop();
      document.body.style.overflow = 'hidden';
      if (window.gsap && !reduce) gsap.from('.menu__list>li, .menu__actions', { y: 14, opacity: 0, duration: .5, stagger: .04, ease: 'power3.out', delay: .05, clearProps: 'all' });
    }
    function closeMenu() {
      menu.classList.remove('is-open');
      syncTop();
      burger.setAttribute('aria-expanded', 'false');
      burger.setAttribute('aria-label', 'Open menu');
      lenis && lenis.start();
      document.body.style.overflow = '';
    }
    on(burger, 'click', () => menu.classList.contains('is-open') ? closeMenu() : openMenu());
    on(window, 'resize', () => { if (!isMobile()) closeMenu(); });

    /* Entrance (first page load only, not on client-side navigation) */
    if (first && window.gsap && !reduce) {
      gsap.from('.logo, .burger', { y: -12, opacity: 0, duration: .8, stagger: .08, ease: 'power3.out', clearProps: 'all' });
      if (matchMedia('(min-width:1181px)').matches) gsap.from('.menu__list > li, .menu__actions > *', { y: -8, opacity: 0, duration: .6, stagger: .04, ease: 'power3.out', delay: .15, clearProps: 'all' });
    }
  })();

  /* ===== Hero carousel: full-screen wipe ===== */
  (() => {
    const hero = document.getElementById('hero');
    if (!hero) return;
    const $$ = (s, c = hero) => [...c.querySelectorAll(s)];
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasGsap = !!window.gsap;

    const slides = $$('.slide');
    const N = slides.length;
    const nowEl = hero.querySelector('#heroNow');
    const nextBtn = hero.querySelector('#heroNextCard');
    const nextImg = nextBtn.querySelector('img');
    const nextTitle = hero.querySelector('#nextTitle');
    const DURATION = 6.5;
    let i = 0, busy = false, hovering = false, inView = true;
    const prog = { v: 0 };
    let progTween = null;

    const content = s => s.querySelector('.slide__content');
    const meta = slides.map(s => ({ title: s.dataset.title, img: s.querySelector('.slide__bg img').getAttribute('src') }));

    function setNext(n) {
      const m = meta[(n + 1) % N];
      nextTitle.textContent = m.title;
      nextImg.src = m.img;
      nextBtn.setAttribute('aria-label', 'Next slide: ' + m.title);
    }
    function setUI(n) {
      slides.forEach((s, k) => { s.classList.toggle('is-active', k === n); s.classList.remove('is-next'); s.toggleAttribute('inert', k !== n); });
    }
    function setCounter(n) { nowEl.textContent = String(n + 1).padStart(2, '0'); }
    setUI(0); setCounter(0); setNext(0);

    /* Autoplay progress */
    function startProgress() {
      progTween && progTween.kill();
      prog.v = 0;
      if (!hasGsap || reduce) return;
      progTween = gsap.to(prog, {
        v: 1, duration: DURATION, ease: 'none',
        onComplete: () => go(i + 1, 1)
      });
      syncPause();
    }
    function syncPause() {
      if (!progTween) return;
      (hovering || !inView || document.hidden) ? progTween.pause() : progTween.resume();
    }

    /* Wipe to a slide */
    function go(n, dir) {
      n = (n + N) % N;
      if (n === i || busy) return;
      dir = dir || 1;
      const cur = slides[i], nxt = slides[n];
      i = n;
      setCounter(n); setNext(n);

      if (!hasGsap || reduce) { setUI(n); startProgress(); return; }

      busy = true;
      progTween && progTween.kill();
      nxt.classList.add('is-next');
      const curBg = cur.querySelector('.slide__bg'), nxtBg = nxt.querySelector('.slide__bg');
      const from = dir > 0 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)';

      /* The new text does not rise: it stays put and is uncovered by the wipe edge,
         sliding sideways a little in step with it. The old text fades out first. */
      const curC = content(cur), nxtC = content(nxt);
      gsap.timeline({
        onComplete: () => {
          setUI(n);
          gsap.set([nxt, curBg, nxtBg, curC, nxtC], { clearProps: 'all' });
          busy = false;
          startProgress();
        }
      })
        .to(curC, { opacity: 0, duration: .35, ease: 'power2.in' }, 0)
        .fromTo(nxt, { clipPath: from }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'expo.inOut' }, 0)
        .fromTo(nxtBg, { xPercent: 14 * dir }, { xPercent: 0, duration: 1.4, ease: 'expo.inOut' }, 0)
        .to(curBg, { xPercent: -12 * dir, duration: 1.2, ease: 'expo.inOut' }, 0)
        .fromTo(nxtC, { x: 70 * dir }, { x: 0, duration: 1.3, ease: 'expo.inOut' }, 0);
    }

    const next = () => go(i + 1, 1);
    const prev = () => go(i - 1, -1);

    /* Controls */
    on(hero.querySelector('#heroNext'), 'click', next);
    on(hero.querySelector('#heroPrev'), 'click', prev);
    on(nextBtn, 'click', next);
    on(hero, 'keydown', e => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    });

    /* Pause on hover / focus / offscreen / hidden tab */
    on(hero, 'mouseenter', () => { hovering = true; syncPause(); });
    on(hero, 'mouseleave', () => { hovering = false; syncPause(); });
    on(hero, 'focusin', () => { hovering = true; syncPause(); });
    on(hero, 'focusout', () => { hovering = false; syncPause(); });
    on(document, 'visibilitychange', syncPause);
    if ('IntersectionObserver' in window)
      new IntersectionObserver(([e]) => { inView = e.isIntersecting; syncPause(); }, { threshold: .25 }).observe(hero);

    /* Swipe */
    let sx = 0, sy = 0, down = false;
    on(hero, 'pointerdown', e => { if (e.target.closest('a,button')) return; down = true; sx = e.clientX; sy = e.clientY; });
    on(window, 'pointerup', e => {
      if (!down) return; down = false;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) dx < 0 ? next() : prev();
    });

    if (!hasGsap || reduce) return;

    /* Intro: the first slide wipes in the same way */
    const first = slides[0];
    gsap.from(first, { clipPath: 'inset(0% 0% 0% 100%)', duration: 1.3, ease: 'expo.inOut', delay: .1, clearProps: 'clipPath' });
    gsap.from(first.querySelector('.slide__bg'), { xPercent: 14, duration: 1.5, ease: 'expo.inOut', delay: .1, clearProps: 'all' });
    gsap.from(content(first), { x: 70, duration: 1.4, ease: 'expo.inOut', delay: .1, clearProps: 'all' });
    gsap.from('.hero__ui > *', { y: 24, opacity: 0, duration: .9, stagger: .1, ease: 'power3.out', delay: .9, clearProps: 'all' });
    startProgress();
  })();

  /* ===== Services: pillars + switcher ===== */
  (() => {
    const root = document.getElementById('services');
    if (!root) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasGsap = !!window.gsap && !reduce;
    const sw = root.querySelector('#svcSwitch');
    const tabs = [...sw.querySelectorAll('[role="tab"]')];
    const thumb = sw.querySelector('.switch__thumb');
    const panels = tabs.map(t => root.querySelector('#' + t.getAttribute('aria-controls')));
    const imgs = [...root.querySelectorAll('.svc__media img')];
    const badge = root.querySelector('#svcBadge');
    const counts = panels.map(p => p.querySelectorAll('.svc__list li').length);
    let cur = 0, busy = false;

    /* Sliding thumb */
    const placeThumb = (animate = true) => {
      const t = tabs[cur];
      const props = { x: t.offsetLeft, width: t.offsetWidth };
      sw.classList.add('has-thumb');
      if (hasGsap && animate) gsap.to(thumb, { ...props, duration: .55, ease: 'power3.out' });
      else gsap && hasGsap ? gsap.set(thumb, props) : (thumb.style.transform = `translateX(${props.x}px)`, thumb.style.width = props.width + 'px');
    };
    on(window, 'resize', () => placeThumb(false));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => placeThumb(false));
    placeThumb(false);

    const setBadge = n => { badge.textContent = counts[n] + ' services'; };
    setBadge(0);

    function select(n, focus) {
      if (n === cur || busy) { focus && tabs[n].focus(); return; }
      const from = cur, to = n;
      cur = n;
      tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === n); t.tabIndex = k === n ? 0 : -1; });
      placeThumb();
      focus && tabs[n].focus();

      const swapImgs = () => imgs.forEach((im, k) => im.classList.toggle('is-active', k === n));

      if (!hasGsap) {
        panels.forEach((p, k) => p.hidden = k !== n);
        swapImgs(); setBadge(n);
        return;
      }

      busy = true;
      const out = panels[from], inn = panels[to];
      const outEls = out.querySelectorAll('.svc__title, .svc__list li, .btn');
      const dir = to > from ? 1 : -1;

      gsap.timeline({ onComplete: () => { busy = false; } })
        .to(outEls, { y: -10 * dir, opacity: 0, duration: .22, stagger: .01, ease: 'power2.in' }, 0)
        .to(imgs[from], { opacity: 0, scale: 1.04, duration: .5, ease: 'power2.inOut' }, 0)
        .add(() => {
          out.hidden = true;
          gsap.set(outEls, { clearProps: 'all' });
          inn.hidden = false;
          swapImgs();
          setBadge(to);
          gsap.set(imgs[from], { clearProps: 'all' });
        }, .26)
        .fromTo(imgs[to], { opacity: 0, scale: 1.06 }, { opacity: 1, scale: 1, duration: .8, ease: 'power3.out' }, .26)
        .fromTo(inn.querySelectorAll('.svc__title, .svc__list li, .btn'),
          { y: 16 * dir, opacity: 0 },
          { y: 0, opacity: 1, duration: .55, stagger: .035, ease: 'power3.out', clearProps: 'all' }, .3);
    }

    tabs.forEach((t, k) => on(t, 'click', () => select(k)));
    on(sw, 'keydown', e => {
      const k = tabs.indexOf(document.activeElement);
      if (k < 0) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); select((k + 1) % tabs.length, true); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); select((k - 1 + tabs.length) % tabs.length, true); }
      if (e.key === 'Home') { e.preventDefault(); select(0, true); }
      if (e.key === 'End') { e.preventDefault(); select(tabs.length - 1, true); }
    });

    /* Scroll reveal */
    if (hasGsap && window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
      const at = (trigger, vars) => gsap.from(vars.targets, { ...vars.to, scrollTrigger: { trigger, start: 'top 82%', once: true } });
      at(root.querySelector('.pillars'), { targets: '.pillar', to: { y: 24, opacity: 0, duration: .7, stagger: .1, ease: 'power3.out' } });
      at(sw, { targets: sw, to: { y: 18, opacity: 0, duration: .7, ease: 'power3.out' } });
      at(root.querySelector('.svc__card'), { targets: '.svc__card', to: { y: 40, opacity: 0, duration: .9, ease: 'power3.out' } });
      gsap.from('.svc__media img.is-active', { scale: 1.12, duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: '.svc__card', start: 'top 82%', once: true } });
      ScrollTrigger.refresh();
    }
  })();

  /* ===== About: video + books ===== */
  (() => {
    const root = document.getElementById('about');
    if (!root) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* Click to load YouTube (no tracking until played) */
    const v = root.querySelector('#video');
    on(v, 'click', () => {
      if (v.classList.contains('is-playing')) return;
      const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${v.dataset.id}?autoplay=1&rel=0`;
      f.title = 'Small businesses with GEMM';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      v.classList.add('is-playing');
      v.append(f);
      v.removeAttribute('aria-label');
      f.focus();
    });

    if (!window.gsap || reduce || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    const at = (trigger, targets, vars) => gsap.from(targets, { ...vars, scrollTrigger: { trigger, start: 'top 82%', once: true } });

    at('.about__top', '.video', { y: 50, opacity: 0, duration: 1, ease: 'power3.out' });
    at('.about__top', '.about__text > *', { y: 28, opacity: 0, duration: .8, stagger: .09, ease: 'power3.out', delay: .15 });
    root.querySelectorAll('.book').forEach((b, k) => {
      at(b, b, { y: 50, opacity: 0, duration: .9, ease: 'power3.out', delay: k * .12, clearProps: 'all' });
      at(b, b.querySelector('.book__cover'), { y: 40, rotation: k ? 14 : -14, opacity: 0, duration: 1.2, ease: 'expo.out', delay: .2 + k * .12, clearProps: 'all' });
    });

    ScrollTrigger.refresh();
  })();

  /* ===== Plans ===== */
  (() => {
    const root = document.getElementById('plans');
    if (!root || !window.gsap || !window.ScrollTrigger || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const once = (trigger, start = 'top 82%') => ({ trigger, start, once: true });

    gsap.from('.plans__head > *', { y: 26, opacity: 0, duration: .8, stagger: .08, ease: 'power3.out', scrollTrigger: once('.plans__head') });
    gsap.from('.plans__perks li', { y: 14, opacity: 0, duration: .6, stagger: .06, ease: 'power3.out', delay: .3, scrollTrigger: once('.plans__head') });
    gsap.from('.plan', { y: 60, opacity: 0, duration: 1, stagger: .14, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: once('.plans__grid', 'top 85%') });

    /* Prices count up */
    root.querySelectorAll('[data-count]').forEach(el => {
      const end = +el.dataset.count, o = { v: 0 };
      el.textContent = '0';
      gsap.to(o, { v: end, duration: 1.4, ease: 'power3.out', delay: .4, onUpdate: () => { el.textContent = Math.round(o.v); },
        scrollTrigger: once('.plans__grid', 'top 85%') });
    });
    ScrollTrigger.refresh();
  })();

  /* ===== Success stories ===== */
  (() => {
    const root = document.getElementById('stories');
    if (!root) return;
    const track = root.querySelector('#storiesTrack');
    const prev = root.querySelector('#storiesPrev');
    const next = root.querySelector('#storiesNext');
    const dotsEl = root.querySelector('#storiesDots');
    const cards = [...track.children];
    let pages = 1, page = 0, perView = 1, step = 0;

    const gap = () => parseFloat(getComputedStyle(track).columnGap) || 0;
    const maxScroll = () => track.scrollWidth - track.clientWidth;

    function measure() {
      const cw = cards[0].offsetWidth, g = gap();
      perView = Math.max(1, Math.round((track.clientWidth - 24 + g) / (cw + g)));
      step = (cw + g) * perView;
      pages = Math.max(1, Math.ceil(cards.length / perView));
    }
    function buildDots() {
      dotsEl.innerHTML = '';
      for (let k = 0; k < pages; k++) {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'sdot'; b.setAttribute('role', 'tab');
        b.setAttribute('aria-label', 'Go to page ' + (k + 1));
        on(b, 'click', () => goTo(k));
        dotsEl.append(b);
      }
    }
    function update() {
      const atEnd = track.scrollLeft >= maxScroll() - 2;
      page = atEnd ? pages - 1 : Math.min(pages - 1, Math.round(track.scrollLeft / step));
      [...dotsEl.children].forEach((d, k) => { d.classList.toggle('is-active', k === page); d.setAttribute('aria-selected', k === page); });
      prev.disabled = page <= 0;
      next.disabled = page >= pages - 1;
    }
    function goTo(k) {
      k = Math.max(0, Math.min(pages - 1, k));
      track.scrollTo({ left: k === pages - 1 ? maxScroll() : k * step, behavior: 'smooth' });
    }
    function build() {
      measure(); buildDots();
      root.classList.toggle('is-static', maxScroll() <= 2);
      update();
    }

    on(prev, 'click', () => goTo(page - 1));
    on(next, 'click', () => goTo(page + 1));
    on(track, 'keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(page + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(page - 1); }
    });
    let raf = 0;
    on(track, 'scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); }, { passive: true });
    on(window, 'resize', build);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(build);
    build();

    /* Reveal on scroll */
    if (!window.gsap || !window.ScrollTrigger || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const once = (trigger, start = 'top 82%') => ({ trigger, start, once: true });
    gsap.from('.stories__panel', { y: 50, opacity: 0, duration: 1, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: once('.stories__panel', 'top 88%') });
    gsap.from('.story', { y: 40, opacity: 0, duration: .9, stagger: .12, ease: 'power3.out', delay: .25, clearProps: 'transform,opacity', scrollTrigger: once('.stories__panel', 'top 80%') });
    ScrollTrigger.refresh();
  })();

  /* ===== Call to action + blog ===== */
  (() => {
    if (!window.gsap || !window.ScrollTrigger || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const once = (trigger, start = 'top 82%') => ({ trigger, start, once: true });

    if (document.getElementById('join')) {
      gsap.from('.cta__media', { y: 50, opacity: 0, duration: 1, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: once('.cta__inner') });
      gsap.from('.cta__text > *', { y: 30, opacity: 0, duration: .8, stagger: .1, ease: 'power3.out', delay: .15, clearProps: 'transform,opacity', scrollTrigger: once('.cta__inner') });
    }
    if (document.getElementById('resources')) {
      gsap.from('.blog__head > *', { y: 26, opacity: 0, duration: .8, stagger: .1, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: once('.blog__head') });
      gsap.from('.post', { y: 50, opacity: 0, duration: .9, stagger: .12, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: once('.blog__grid', 'top 86%') });
    }
    ScrollTrigger.refresh();
  })();

  /* ===== Partners: endless marquee ===== */
  (() => {
    const root = document.getElementById('partners');
    if (!root) return;
    const rows = [...root.querySelectorAll('.marquee__row')];
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

    function build(row) {
      const track = row.querySelector('.marquee__track');
      track.querySelectorAll('[data-clone]').forEach(n => n.remove());
      const orig = [...track.querySelectorAll('li[data-o]')];
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const itemW = orig[0].offsetWidth + gap;
      const unit = orig.length * itemW;
      const k = Math.max(1, Math.ceil(row.clientWidth / unit));
      if (!reduce) {
        for (let r = 1; r < 2 * k; r++) {
          orig.forEach(o => {
            const c = o.cloneNode(true);
            c.dataset.clone = '1'; c.removeAttribute('data-o'); c.setAttribute('aria-hidden', 'true');
            c.querySelector('img').alt = ''; c.querySelector('img').removeAttribute('loading');
            track.append(c);
          });
        }
      }
      const speed = parseFloat(row.dataset.speed) || 60;
      track.style.setProperty('--w', (k * unit) + 'px');
      track.style.setProperty('--dur', (k * unit / speed) + 's');
    }

    const buildAll = () => rows.forEach(build);
    let t;
    on(window, 'resize', () => { clearTimeout(t); t = setTimeout(buildAll, 150); });
    const imgs = [...root.querySelectorAll('img')];
    Promise.all(imgs.map(i => i.decode ? i.decode().catch(() => {}) : Promise.resolve())).then(buildAll);
    buildAll();

    if (!window.gsap || !window.ScrollTrigger || reduce) return;
    gsap.registerPlugin(ScrollTrigger);
    const once = (trigger, start = 'top 85%') => ({ trigger, start, once: true });
    gsap.from('.partners__title', { y: 26, opacity: 0, duration: .8, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: once('.partners__title') });
    gsap.from('.powered > *', { y: 24, opacity: 0, duration: .8, stagger: .1, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: once('.powered', 'top 90%') });
    ScrollTrigger.refresh();
  })();

  /* ===== Footer ===== */
  (() => {
    const form = document.getElementById('footForm');
    if (!form) return;
    const input = form.querySelector('#footEmail');
    const msg = form.querySelector('#footMsg');
    const say = (text, cls) => { msg.textContent = text; msg.className = 'foot__msg' + (cls ? ' ' + cls : ''); };
    on(input, 'input', () => say(''));
    on(form, 'submit', e => {
      e.preventDefault();
      const v = input.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { say('Enter a valid email address.', 'is-error'); input.focus(); return; }
      /* Front end only for now: connect this to the real contact form or CRM before launch. */
      say('Thanks. We\u2019ll be in touch soon.', 'is-ok');
      form.reset();
    });

    if (!window.gsap || !window.ScrollTrigger || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    gsap.from('.foot__strip-inner > *', { y: 26, opacity: 0, duration: .8, stagger: .1, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: '.foot__strip', start: 'top 92%', once: true } });
    gsap.from('.foot__grid > *', { y: 28, opacity: 0, duration: .8, stagger: .08, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: '.foot__grid', start: 'top 90%', once: true } });
    ScrollTrigger.refresh();
  })();

  /* ===== About page ===== */
  (() => {
    const page = document.getElementById('audSwitch') || document.querySelector('.subnav');
    if (!page) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const g = !!window.gsap && !reduce;

    /* Audience tabs */
    const sw = document.getElementById('audSwitch');
    if (sw) {
      const tabs = [...sw.querySelectorAll('[role="tab"]')];
      const thumb = sw.querySelector('.switch__thumb');
      const panels = tabs.map(t => document.getElementById(t.getAttribute('aria-controls')));
      let cur = 0;
      const place = (animate = true) => {
        const t = tabs[cur], p = { x: t.offsetLeft, width: t.offsetWidth };
        sw.classList.add('has-thumb');
        if (window.gsap) (animate && g) ? gsap.to(thumb, { ...p, duration: .5, ease: 'power3.out' }) : gsap.set(thumb, p);
        else { thumb.style.transform = 'translateX(' + p.x + 'px)'; thumb.style.width = p.width + 'px'; }
      };
      const select = (n, focus) => {
        if (n === cur) { focus && tabs[n].focus(); return; }
        tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === n); t.tabIndex = k === n ? 0 : -1; });
        const from = panels[cur], to = panels[n];
        cur = n; place(); focus && tabs[n].focus();
        if (!g) { from.hidden = true; to.hidden = false; return; }
        gsap.to(from, { opacity: 0, y: -10, duration: .22, ease: 'power2.in', onComplete: () => {
          from.hidden = true; gsap.set(from, { clearProps: 'all' });
          to.hidden = false;
          gsap.fromTo(to, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .5, ease: 'power3.out', clearProps: 'all' });
        } });
      };
      tabs.forEach((t, k) => on(t, 'click', () => select(k)));
      on(sw, 'keydown', e => {
        const k = tabs.indexOf(document.activeElement); if (k < 0) return;
        if (e.key === 'ArrowRight') { e.preventDefault(); select((k + 1) % tabs.length, true); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); select((k - 1 + tabs.length) % tabs.length, true); }
      });
      on(window, 'resize', () => place(false));
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => place(false));
      place(false);
    }

    /* FAQ accordion: one open at a time */
    const acc = document.getElementById('acc');
    if (acc) acc.querySelectorAll('.acc__btn').forEach(b => on(b, 'click', () => {
      const item = b.closest('.acc__item'), open = !item.classList.contains('is-open');
      acc.querySelectorAll('.acc__item').forEach(i => { i.classList.remove('is-open'); i.querySelector('.acc__btn').setAttribute('aria-expanded', 'false'); });
      if (open) { item.classList.add('is-open'); b.setAttribute('aria-expanded', 'true'); }
    }));

    /* Section tabs: highlight the section in view */
    const subnav = document.querySelector('.subnav');
    if (subnav) {
      const links = [...subnav.querySelectorAll('a')];
      const targets = links.map(a => document.querySelector(a.getAttribute('href')));
      const spy = () => {
        const y = scrollY + 220; let idx = -1, best = -Infinity;
        targets.forEach((t, k) => { if (!t) return; const top = t.getBoundingClientRect().top + scrollY; if (top <= y && top > best) { best = top; idx = k; } });
        links.forEach((a, k) => { a.classList.toggle('is-active', k === idx); if (k === idx) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); });
      };
      on(window, 'scroll', spy, { passive: true }); spy();
    }

    /* Reveals */
    if (!g || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    gsap.from('.phero__content > *', { y: 34, opacity: 0, duration: 1, stagger: .12, ease: 'power3.out', delay: .15, clearProps: 'transform,opacity' });
    const sel = '.who__text,.who__media,.dl__card,.aud__card,.com__head,.ben,.vm__media,.vm__block,.ten__head,.team__head,.ten,.tm,.faq__intro,.acc__item';
    gsap.set(sel, { opacity: 0, y: 36 });
    ScrollTrigger.batch(sel, { start: 'top 90%', once: true, onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: .9, stagger: .1, ease: 'power3.out', clearProps: 'transform,opacity', overwrite: true }) });
    ScrollTrigger.refresh();
  })();

  /* ===== Services pages ===== */
  (() => {
    const grid = document.querySelector('.svcgrid');
    const detail = document.querySelector('.svc-body__grid');
    if (!grid && !detail) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const g = !!window.gsap && !reduce;

    /* Filter */
    const filters = document.getElementById('svcFilters');
    if (filters && grid) {
      const btns = [...filters.querySelectorAll('.filt')];
      const cards = [...grid.querySelectorAll('.post')];
      btns.forEach(b => on(b, 'click', () => {
        const f = b.dataset.filter;
        btns.forEach(x => x.setAttribute('aria-pressed', x === b));
        const show = cards.filter(c => f === 'all' || c.dataset.group === f);
        cards.forEach(c => { c.hidden = !show.includes(c); });
        if (g) gsap.fromTo(show, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .6, stagger: .06, ease: 'power3.out', clearProps: 'transform,opacity' });
      }));
    }

    /* Reveals */
    if (!g || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    gsap.from('.phero__content > *', { y: 34, opacity: 0, duration: 1, stagger: .12, ease: 'power3.out', delay: .15, clearProps: 'transform,opacity' });
    const sel = '.post,.app__panel,.xp__grid > *,.svc-side,.svc-main > *,.svc-sub,.svc-close__grid > *,.svc-other__head';
    gsap.set(sel, { opacity: 0, y: 32 });
    ScrollTrigger.batch(sel, { start: 'top 92%', once: true, onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: .85, stagger: .09, ease: 'power3.out', clearProps: 'transform,opacity', overwrite: true }) });
    ScrollTrigger.refresh();
  })();

  /* ===== Plans page ===== */
  (() => {
    const cmp = document.querySelector('.cmp');
    if (!cmp || !window.gsap || !window.ScrollTrigger || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    gsap.from('.phero__content > *', { y: 34, opacity: 0, duration: 1, stagger: .12, ease: 'power3.out', delay: .15, clearProps: 'transform,opacity' });
    const sel = '#compare .sec__title,.cmp-wrap,.pd__text,.pd__card';
    gsap.set(sel, { opacity: 0, y: 32 });
    ScrollTrigger.batch(sel, { start: 'top 92%', once: true, onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: .85, stagger: .1, ease: 'power3.out', clearProps: 'transform,opacity', overwrite: true }) });
    ScrollTrigger.refresh();
  })();

  /* ===== Entrepreneurs page ===== */
  (() => {
    if (!document.querySelector('.ent-st')) return;
    if (!window.gsap || !window.ScrollTrigger || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    gsap.from('.phero__content > *', { y: 34, opacity: 0, duration: 1, stagger: .12, ease: 'power3.out', delay: .15, clearProps: 'transform,opacity' });
    const sel = '.ent-st,.ent-line,.ten__head,.ten,.ent-acc__media,.ent-acc .sec__title,.ent-acc .com__lead,.ben,.net__inner > *,.ioy__grid > *,.com__head,.opp__grid .post,.endorse .powered > *';
    gsap.set(sel, { opacity: 0, y: 32 });
    ScrollTrigger.batch(sel, { start: 'top 92%', once: true, onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: .85, stagger: .09, ease: 'power3.out', clearProps: 'transform,opacity', overwrite: true }) });
    ScrollTrigger.refresh();
  })();

  /* ===== Innovator of the Year ===== */
  (() => {
    if (!document.querySelector('.ioy-card')) return;
    if (!window.gsap || !window.ScrollTrigger || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    gsap.from('.phero__content > *', { y: 34, opacity: 0, duration: 1, stagger: .12, ease: 'power3.out', delay: .15, clearProps: 'transform,opacity' });
    gsap.from('.phero__fg img', { y: 40, opacity: 0, duration: 1.1, ease: 'power3.out', delay: .45, clearProps: 'transform,opacity' });
    const sel = '.ioy-intro > *,.ten__head,.ten,.ioy-actions,#why .sec__title,#included .sec__title,.ioy-card,.endorse .powered > *';
    gsap.set(sel, { opacity: 0, y: 32 });
    ScrollTrigger.batch(sel, { start: 'top 92%', once: true, onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: .85, stagger: .09, ease: 'power3.out', clearProps: 'transform,opacity', overwrite: true }) });
    ScrollTrigger.refresh();
  })();

  /* ===== Blog ===== */
  (() => {
    const g = !!window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* Newsletter forms (front end only for now) */
    document.querySelectorAll('form[data-subscribe]').forEach(form => {
      const input = form.querySelector('input[type="email"]'), msg = form.querySelector('.foot__msg');
      const say = (t, c) => { msg.textContent = t; msg.className = 'foot__msg' + (c ? ' ' + c : ''); };
      on(input, 'input', () => say(''));
      on(form, 'submit', e => {
        e.preventDefault();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim())) { say('Enter a valid email address.', 'is-error'); input.focus(); return; }
        say('Thanks. You’re on the list.', 'is-ok'); form.reset();
      });
    });

    /* Filter */
    const filters = document.getElementById('blogFilters'), grid = document.querySelector('.blog__grid');
    if (filters && grid) {
      const btns = [...filters.querySelectorAll('.filt')], cards = [...grid.querySelectorAll('.post')];
      btns.forEach(b => on(b, 'click', () => {
        const f = b.dataset.filter;
        btns.forEach(x => x.setAttribute('aria-pressed', x === b));
        const show = cards.filter(c => f === 'all' || c.dataset.cat.split(' | ').includes(f));
        cards.forEach(c => { c.hidden = !show.includes(c); });
        if (g) gsap.fromTo(show, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .6, stagger: .05, ease: 'power3.out', clearProps: 'transform,opacity' });
      }));
    }

    /* Reveals */
    if (!(document.querySelector('.feat') || document.querySelector('.prose')) || !g || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    gsap.from('.phero__content > *', { y: 34, opacity: 0, duration: 1, stagger: .12, ease: 'power3.out', delay: .15, clearProps: 'transform,opacity' });
    const sel = '.feat > *,.blog__head,.filters,.blog__grid .post,.svc-other__head,.svc-other__grid .post,.subscribe__inner > *,.pn__a';
    gsap.set(sel, { opacity: 0, y: 32 });
    ScrollTrigger.batch(sel, { start: 'top 92%', once: true, onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: .85, stagger: .08, ease: 'power3.out', clearProps: 'transform,opacity', overwrite: true }) });
    ScrollTrigger.refresh();
  })();

  /* ===== Contact ===== */
  (() => {
    const form = document.getElementById('contactForm');
    if (!form) return;
    const ok = document.getElementById('contactOk'), okName = document.getElementById('okName');
    const g = !!window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rules = {
      firstName: v => v ? '' : 'Enter your first name.',
      lastName: v => v ? '' : 'Enter your last name.',
      contactEmail: v => !v ? 'Enter your email address.' : (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Enter a valid email address.'),
      company: v => v ? '' : 'Enter your company name.',
      investment: v => !v || /^[0-9][0-9,]*(\.[0-9]{1,2})?$/.test(v) ? '' : 'Use numbers only, for example 250,000.',
      note: () => ''
    };
    const check = el => {
      const msg = rules[el.name] ? rules[el.name](el.value.trim()) : '';
      document.getElementById(el.id + 'Err').textContent = msg;
      if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
      return !msg;
    };
    const fields = [...form.querySelectorAll('input, textarea')];
    fields.forEach(el => {
      on(el, 'blur', () => { if (el.value || el.hasAttribute('aria-invalid')) check(el); });
      on(el, 'input', () => { if (el.hasAttribute('aria-invalid')) check(el); });
    });
    on(form, 'submit', e => {
      e.preventDefault();
      const bad = fields.filter(el => !check(el));
      if (bad.length) { bad[0].focus(); return; }
      /* Front end only for now: connect this to your email service or CRM before launch. */
      okName.textContent = form.firstName.value.trim();
      form.hidden = true; ok.hidden = false; ok.focus();
      if (g) gsap.from(ok, { y: 20, opacity: 0, duration: .6, ease: 'power3.out', clearProps: 'transform,opacity' });
    });
    on(document.getElementById('contactAgain'), 'click', () => {
      form.reset(); fields.forEach(el => { el.removeAttribute('aria-invalid'); document.getElementById(el.id + 'Err').textContent = ''; });
      ok.hidden = true; form.hidden = false; form.firstName.focus();
    });

    if (!g || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    gsap.from('.phero__content > *', { y: 34, opacity: 0, duration: 1, stagger: .12, ease: 'power3.out', delay: .15, clearProps: 'transform,opacity' });
    const sel = '.contact__info .sec__title,.cinfo__row,.cform';
    gsap.set(sel, { opacity: 0, y: 28 });
    ScrollTrigger.batch(sel, { start: 'top 94%', once: true, onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: .8, stagger: .08, ease: 'power3.out', clearProps: 'transform,opacity', overwrite: true }) });
    ScrollTrigger.refresh();
  })();

  /* ===== Forum and members ===== */
  (() => {
    if (!document.querySelector('#topics, #members')) return;
    if (!window.gsap || !window.ScrollTrigger || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    gsap.from('.phero__content > *', { y: 34, opacity: 0, duration: 1, stagger: .12, ease: 'power3.out', delay: .15, clearProps: 'transform,opacity' });
    const sel = '.ioy-intro > *,.ten__head,.ten,.ioy-actions,.com__head,.ben,.svc-other__head,.svc-other__grid .post';
    gsap.set(sel, { opacity: 0, y: 32 });
    ScrollTrigger.batch(sel, { start: 'top 92%', once: true, onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: .85, stagger: .09, ease: 'power3.out', clearProps: 'transform,opacity', overwrite: true }) });
    ScrollTrigger.refresh();
  })();

  /* ===== Login and register ===== */
  (() => {
    const login = document.getElementById('loginForm'), reg = document.getElementById('regForm');
    const form = login || reg;
    if (!form) return;
    const g = !!window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rules = {
      loginUser: v => v ? '' : 'Enter your username or email.',
      loginPass: v => v ? '' : 'Enter your password.',
      firstName: v => v ? '' : 'Enter your first name.',
      lastName: v => v ? '' : 'Enter your last name.',
      phone: v => !v ? 'Enter your phone number.' : (/^[0-9+()\s.-]{7,}$/.test(v) ? '' : 'Enter a valid phone number.'),
      email: v => !v ? 'Enter your email address.' : (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Enter a valid email address.'),
      password: v => v.length >= 8 ? '' : 'Use at least 8 characters.',
      passwordConfirm: v => v && v === (form.password && form.password.value) ? '' : 'The passwords do not match.'
    };
    const check = el => {
      const msg = rules[el.name] ? rules[el.name](el.value.trim ? (el.name.startsWith('password') || el.name === 'loginPass' ? el.value : el.value.trim()) : el.value) : '';
      const err = document.getElementById(el.id + 'Err');
      if (err) err.textContent = msg;
      if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
      return !msg;
    };
    const fields = [...form.querySelectorAll('input:not([type=checkbox])')].filter(el => rules[el.name]);
    fields.forEach(el => {
      on(el, 'blur', () => { if (el.value || el.hasAttribute('aria-invalid')) check(el); });
      on(el, 'input', () => { if (el.hasAttribute('aria-invalid')) check(el); if (el.name === 'password' && form.passwordConfirm.value) check(form.passwordConfirm); });
    });
    on(form, 'submit', e => {
      e.preventDefault();
      const bad = fields.filter(el => !check(el));
      if (bad.length) { bad[0].focus(); return; }
      /* Front end only: connect login to the members system and sign up to your account/payment provider before launch. */
      if (login) { document.getElementById('authStatus').textContent = 'Login is not connected yet.'; return; }
      const ok = document.getElementById('regOk');
      document.getElementById('okName').textContent = form.firstName.value.trim();
      form.hidden = true; ok.hidden = false; ok.focus();
      if (g) gsap.from(ok, { y: 20, opacity: 0, duration: .6, ease: 'power3.out', clearProps: 'transform,opacity' });
    });
    if (!g || !window.ScrollTrigger) return;
    gsap.from('.phero__content > *', { y: 34, opacity: 0, duration: 1, stagger: .12, ease: 'power3.out', delay: .15, clearProps: 'transform,opacity' });
  })();

  /* ===== Application forms (demo) ===== */
  (() => {
    const form = document.getElementById('appForm');
    if (!form) return;
    const g = !!window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    const label = el => (el.closest('.field')?.querySelector('label')?.textContent || 'this field').replace('*', '').trim().toLowerCase();
    const check = el => {
      const v = el.type === 'checkbox' ? el.checked : el.value.trim();
      let msg = '';
      if (el.required && !v) msg = el.type === 'checkbox' ? 'Please tick this box to continue.' : (el.tagName === 'SELECT' ? 'Choose an option.' : 'Enter ' + label(el) + '.');
      else if (v && el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) msg = 'Enter a valid email address.';
      else if (v && el.type === 'tel' && !/^[0-9+()\s.-]{7,}$/.test(v)) msg = 'Enter a valid phone number.';
      else if (v && el.type === 'url' && !/^https?:\/\/\S+\.\S+/.test(v)) msg = 'Enter a full web address starting with https://';
      else if (v && el.name === 'amount' && !/^[0-9][0-9,]*(\.[0-9]{1,2})?$/.test(v)) msg = 'Use numbers only, for example 500,000.';
      const err = document.getElementById(el.id + 'Err');
      if (err) err.textContent = msg;
      if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
      return !msg;
    };
    const fields = [...form.querySelectorAll('input:not([type=file]), select, textarea')];
    fields.forEach(el => {
      on(el, 'blur', () => { if (el.value || el.hasAttribute('aria-invalid')) check(el); });
      on(el, el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'input', () => { if (el.hasAttribute('aria-invalid')) check(el); });
    });
    on(form, 'submit', e => {
      e.preventDefault();
      const bad = fields.filter(el => !check(el));
      if (bad.length) { bad[0].focus(); return; }
      const ok = document.getElementById('appOk');
      document.getElementById('okName').textContent = form.firstName.value.trim();
      form.hidden = true; ok.hidden = false; ok.focus();
      if (g) gsap.from(ok, { y: 20, opacity: 0, duration: .6, ease: 'power3.out', clearProps: 'transform,opacity' });
    });
  })();
  /* ===== KYC reveal ===== */
  (() => {
    if (!document.querySelector('#kycHelp') || !window.gsap || !window.ScrollTrigger || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    gsap.from('.phero__content > *', { y: 34, opacity: 0, duration: 1, stagger: .12, ease: 'power3.out', delay: .15, clearProps: 'transform,opacity' });
    const sel = '.ioy-intro > *,.ten__head,.ten,.com__head,.ben';
    gsap.set(sel, { opacity: 0, y: 32 });
    ScrollTrigger.batch(sel, { start: 'top 92%', once: true, onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: .85, stagger: .09, ease: 'power3.out', clearProps: 'transform,opacity', overwrite: true }) });
    ScrollTrigger.refresh();
  })();

  return () => {
    dead = true;
    cleanups.forEach((f) => f());
    timers.forEach((id) => { window.clearTimeout(id); window.clearInterval(id); });
    ScrollTrigger.getAll().forEach((t) => t.kill());
    gsap.globalTimeline.clear();
    // Leave the shared header and footer in their normal state; the next init animates them again if needed.
    const shared = document.querySelectorAll(".logo, .burger, .menu__list > li, .menu__actions > *, .foot__strip-inner > *, .foot__grid > *");
    if (shared.length) gsap.set(shared, { clearProps: "all" });
  };
}
