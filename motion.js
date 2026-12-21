/* Motion layer for the portfolio, built on GSAP + ScrollTrigger + Lenis.
   If any library fails to load, the page stays fully readable without it. */
{
const H = document.documentElement;
const done = () => H.classList.remove("m-pre");
if (!window.gsap || !window.ScrollTrigger || !H.classList.contains("m")) { done(); }
else {
gsap.registerPlugin(ScrollTrigger);
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const fine = matchMedia("(pointer:fine)").matches;
if (fine) H.classList.add("fine");

/* ---------- smooth scroll ---------- */
let lenis = null;
if (window.Lenis) {
  lenis = new Lenis({ lerp: .09, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  $$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
    const id = a.getAttribute("href"); if (id.length < 2) return;
    const el = $(id); if (!el) return; e.preventDefault();
    lenis.scrollTo(el, { offset: id === "#top" ? 0 : -60, duration: 1.4 });
  }));
}

/* ---------- scroll progress ---------- */
gsap.to("#prog", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: .3 } });

/* ---------- split helpers ---------- */
const splitWords = el => {
  const out = [];
  [...el.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(w => {
        if (!w) return;
        if (/^\s+$/.test(w)) { frag.append(w); return; }
        const o = document.createElement("span"), i = document.createElement("span");
        o.className = "sw"; i.textContent = w; o.append(i); frag.append(o); out.push(i);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1) {
      const o = document.createElement("span"); o.className = "sw";
      n.replaceWith(o); const i = document.createElement("span"); i.append(n); o.append(i); out.push(i);
    }
  });
  return out;
};

/* ---------- hero letters ---------- */
const big = $(".hero .big");
const word = big.textContent.trim(); big.textContent = "";
const letters = [...word].map(c => { const s = document.createElement("span"); s.className = "ch"; s.textContent = c; big.append(s); return s; });
big.style.background = "none";

/* ---------- loader + intro ---------- */
const intro = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
intro.from(letters, { yPercent: 115, rotateX: -70, opacity: 0, duration: 1.3, stagger: .055, transformOrigin: "50% 100%" })
  .from(".hl > *", { y: 50, opacity: 0, filter: "blur(10px)", duration: 1.1, stagger: .08 }, .25)
  .from(".roles li", { x: -24, opacity: 0, duration: .8, stagger: .04 }, .55)
  .from(".figure", { y: 40, opacity: 0, duration: .6 }, 0)
  .from(".stat", { x: 60, opacity: 0, duration: 1, stagger: .09 }, .5)
  .from(".hbar", { yPercent: 100, opacity: 0, duration: 1.1 }, .7)
  .from("#nav", { y: -70, opacity: 0, duration: 1 }, .6);

const counters = () => $$(".stat b, .yrs").forEach(b => {
  const raw = b.firstChild && b.firstChild.nodeType === 3 ? b.firstChild : null; if (!raw) return;
  const m = raw.textContent.match(/^([\d,]+)(.*)$/); if (!m) return;
  const n = +m[1].replace(/,/g, ""), suf = m[2], o = { v: 0 };
  gsap.to(o, { v: n, duration: 2, ease: "power3.out", onUpdate: () => raw.textContent = Math.round(o.v).toLocaleString("en-US") + suf,
    scrollTrigger: b.classList.contains("yrs") ? { trigger: b, start: "top 85%" } : undefined, delay: b.classList.contains("yrs") ? 0 : 1 });
});

const pre = $("#pre");
if (pre && H.classList.contains("m-pre")) {
  const c = pre.querySelector(".pc"), o = { v: 0 };
  gsap.timeline()
    .from("#pre .pn span", { yPercent: 110, duration: .9, ease: "expo.out", stagger: .03 })
    .to(o, { v: 100, duration: 1.5, ease: "power2.inOut", onUpdate: () => c.textContent = Math.round(o.v) }, 0)
    .to("#pre .pl", { width: "100%", duration: 1.5, ease: "power2.inOut" }, 0)
    .to("#pre .pb", { yPercent: -100, duration: 1, ease: "expo.inOut" }, "+=.15")
    .to("#pre .pa", { yPercent: -100, duration: 1, ease: "expo.inOut" }, "-=.82")
    .add(() => { intro.play(); counters(); dispatchEvent(new Event("pf:intro")); }, "-=.55")
    .add(done);
} else { done(); intro.play(); counters(); dispatchEvent(new Event("pf:intro")); }

/* hero leaves on scroll */
const mid = (letters.length - 1) / 2;
const heroOut = gsap.timeline({ scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: .6 } });
letters.forEach((l, i) => heroOut.to(l, { x: (i - mid) * 38, yPercent: -30 - Math.abs(i - mid) * 8, opacity: .15, ease: "none" }, 0));
heroOut.to(".figure", { y: 120, scale: 1.08, ease: "none" }, 0)
  .to(".hl", { y: -90, opacity: 0, ease: "none" }, 0)
  .to(".hr", { y: -60, opacity: 0, ease: "none" }, 0);

/* ---------- headings: word rise with blur ---------- */
$$("section h2").forEach(h => {
  const w = splitWords(h);
  gsap.from(w, { yPercent: 120, rotate: 6, filter: "blur(12px)", opacity: 0, duration: 1.2, ease: "expo.out", stagger: .07,
    scrollTrigger: { trigger: h, start: "top 85%" } });
});
$$("section .kick, #do .head > p, .tl .lede > p, .cta > p, .fnote").forEach(p =>
  gsap.from(p, { y: 30, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: p, start: "top 90%" } }));
$$(".rv").forEach(e => e.classList.add("in"));

/* ---------- marquee reacts to scroll speed ---------- */
const mq = $("#mq");
if (mq) {
  mq.style.animation = "none";
  let x = 0, dir = 1, vel = 0;
  ScrollTrigger.create({ start: 0, end: "max", onUpdate: s => { dir = s.direction; vel = Math.min(Math.abs(s.getVelocity()) / 300, 12); } });
  const half = () => mq.scrollWidth / 2;
  gsap.ticker.add(() => {
    x -= (1 + vel) * dir; vel *= .92;
    const w = half(); if (x <= -w) x += w; if (x > 0) x -= w;
    gsap.set(mq, { x, skewX: -vel * dir * .9 });
  });
}

/* ---------- What I do: rows slide in, hover preview follows the cursor ---------- */
gsap.from("#skills .row", { x: -80, opacity: 0, duration: 1, ease: "expo.out", stagger: .07, scrollTrigger: { trigger: "#skills", start: "top 80%" } });
if (fine) {
  const prev = document.createElement("div"); prev.className = "prev"; prev.innerHTML = "<img alt=''>"; document.body.append(prev);
  const pimg = prev.firstChild;
  const px = gsap.quickTo(prev, "x", { duration: .5, ease: "power3" }), py = gsap.quickTo(prev, "y", { duration: .5, ease: "power3" });
  let lx = 0;
  // The preview only shows while the mouse is actually moving over a row, and hides on any scroll,
  // so rows sliding under a still cursor during scrolling never pop it up.
  let on = null, mx = -1, my = -1, lastScroll = 0;
  const hide = () => { lastScroll = performance.now(); if (!on) return; on = null; gsap.to(prev, { opacity: 0, scale: .4, duration: .25, overwrite: "auto" }); };
  $$("#skills .row").forEach(r => {
    const src = r.dataset.img;
    r.addEventListener("pointermove", e => {
      const still = e.clientX === mx && e.clientY === my; mx = e.clientX; my = e.clientY;
      if (still || (lenis && lenis.isScrolling)) return; // browser-made move after a scroll, not the mouse
      if (!src) { hide(); return; }
      if (on !== r) { on = r; pimg.src = src; gsap.set(prev, { x: e.clientX + 170, y: e.clientY }); gsap.to(prev, { opacity: 1, scale: 1, duration: .45, ease: "back.out(1.6)", overwrite: "auto" }); }
      px(e.clientX + 170); py(e.clientY); gsap.to(prev, { rotate: gsap.utils.clamp(-12, 12, (e.clientX - lx) * .6), duration: .4 }); lx = e.clientX;
    });
    r.addEventListener("pointerleave", hide);
  });
  addEventListener("scroll", hide, { passive: true });
  addEventListener("wheel", hide, { passive: true });
  if (lenis) lenis.on("scroll", hide);
}

/* ---------- curtains: sections open from a rounded card ---------- */
["#films", "#path", "#links"].forEach(id => {
  const el = $(id); if (!el) return;
  gsap.fromTo(el, { clipPath: "inset(6% 4% 0% 4% round 56px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none",
    scrollTrigger: { trigger: el, start: "top bottom", end: "top 25%", scrub: true } });
});

/* ---------- films ---------- */
gsap.fromTo("#feat .vid", { scale: .8, rotateX: 14, transformPerspective: 1200, borderRadius: 48 }, { scale: 1, rotateX: 0, borderRadius: 20, ease: "none",
  scrollTrigger: { trigger: "#feat", start: "top 95%", end: "top 35%", scrub: true } });
gsap.from("#feat .side > *", { x: 60, opacity: 0, duration: 1, ease: "expo.out", stagger: .08, scrollTrigger: { trigger: "#feat", start: "top 70%" } });
$$("#reels .ftile").forEach((t, i) => {
  gsap.from(t, { y: 120, opacity: 0, rotate: i % 2 ? 3 : -3, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: t, start: "top 95%" } });
  gsap.to(t.querySelector(".vid"), { yPercent: [-6, 4, -3, 5][i % 4], ease: "none", scrollTrigger: { trigger: t, start: "top bottom", end: "bottom top", scrub: true } });
});

/* ---------- projects: pinned horizontal rail on wide screens, staggered cards on phones ---------- */
const work = $("#work"), grid = $("#grid");
const rail = document.createElement("div"); rail.className = "rail"; rail.innerHTML = "<i></i>"; grid.after(rail);
ScrollTrigger.matchMedia({
  "(min-width: 1000px)": () => {
    work.classList.add("hz");
    const dist = () => Math.max(0, grid.scrollWidth - work.querySelector(".wrap").clientWidth + 40);
    const tw = gsap.to(grid, { x: () => -dist(), ease: "none",
      scrollTrigger: { trigger: work, start: "top top", end: () => "+=" + dist(), pin: true, refreshPriority: 1, scrub: .8, invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: s => { gsap.set(".rail i", { scaleX: s.progress }); const v = gsap.utils.clamp(-8, 8, s.getVelocity() / 260); gsap.to(".card", { skewX: -v, overwrite: "auto", duration: .4 }); clearTimeout(work._t); work._t = setTimeout(() => gsap.to(".card", { skewX: 0, duration: .7, ease: "power3.out", overwrite: "auto" }), 140); } } });
    gsap.from("#grid .card", { opacity: 0, y: 80, rotateY: -25, transformPerspective: 1000, duration: 1.1, ease: "expo.out", stagger: .06, scrollTrigger: { trigger: work, start: "top 70%" } });
    return () => { work.classList.remove("hz"); tw.scrollTrigger && tw.scrollTrigger.kill(); tw.kill(); gsap.set(grid, { x: 0 }); gsap.set(".card", { clearProps: "transform" }); };
  },
  "(max-width: 999px)": () => {
    $$("#grid .card").forEach(c => gsap.from(c, { y: 70, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: c, start: "top 92%" } }));
  }
});
$("#filt").addEventListener("click", () => setTimeout(() => ScrollTrigger.refresh(), 60));

/* ---------- journey: line draws as you scroll ---------- */
const tl = $("#tl");
if (tl) {
  const p = document.createElement("span"); p.className = "tlp"; tl.prepend(p);
  gsap.to(p, { scaleY: 1, ease: "none", scrollTrigger: { trigger: tl, start: "top 70%", end: "bottom 60%", scrub: true } });
  $$("#tl .ev").forEach(ev => gsap.from(ev, { x: 60, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: ev, start: "top 82%" } }));
}

/* ---------- languages: cards flip up, bars fill ---------- */
gsap.from("#langs .lg", { rotateX: -70, y: 60, opacity: 0, transformPerspective: 900, transformOrigin: "50% 0%", duration: 1.1, ease: "expo.out", stagger: .08, scrollTrigger: { trigger: "#langs", start: "top 80%" } });
gsap.from("#langs .meter i.on", { scaleX: 0, transformOrigin: "0 50%", duration: .6, ease: "power3.out", stagger: .03, scrollTrigger: { trigger: "#langs", start: "top 70%" } });
gsap.from(".jp", { y: 60, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: ".jp", start: "top 90%" } });

/* ---------- contact: spotlight, cards, app list ---------- */
const links = $("#links");
if (links) {
  const sp = document.createElement("div"); sp.className = "spot"; links.prepend(sp);
  links.addEventListener("pointermove", e => { const r = links.getBoundingClientRect(); links.style.setProperty("--x", e.clientX - r.left + "px"); links.style.setProperty("--y", e.clientY - r.top + "px"); });
}
gsap.from("#soc .so", { y: 80, opacity: 0, rotate: -4, duration: 1.1, ease: "expo.out", stagger: .1, scrollTrigger: { trigger: "#soc", start: "top 88%" } });
gsap.from("#al a", { y: 30, opacity: 0, duration: .8, ease: "power3.out", stagger: .04, scrollTrigger: { trigger: "#al", start: "top 90%" } });

/* ---------- magnetic buttons ---------- */
if (fine) $$(".btn, .so, nav ul a, .logo").forEach(b => {
  const xt = gsap.quickTo(b, "x", { duration: .5, ease: "elastic.out(1,.4)" }), yt = gsap.quickTo(b, "y", { duration: .5, ease: "elastic.out(1,.4)" });
  b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); xt((e.clientX - r.left - r.width / 2) * .3); yt((e.clientY - r.top - r.height / 2) * .35); });
  b.addEventListener("pointerleave", () => { xt(0); yt(0); });
});

/* ---------- cursor ---------- */
if (fine) {
  const d = $(".cur"), r = $(".cur-r");
  const dx = gsap.quickTo(d, "x", { duration: .08 }), dy = gsap.quickTo(d, "y", { duration: .08 });
  const rx = gsap.quickTo(r, "x", { duration: .45, ease: "power3" }), ry = gsap.quickTo(r, "y", { duration: .45, ease: "power3" });
  addEventListener("pointermove", e => { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); });
  document.addEventListener("pointerover", e => {
    const t = e.target;
    if (t.closest(".vid .cover")) { r.className = "cur-r big"; r.textContent = "PLAY"; }
    else if (t.closest("#grid .card")) { r.className = "cur-r big"; r.textContent = t.closest("#grid .card").querySelector("a.go") ? "OPEN" : "VIEW"; }
    else if (t.closest("a, button")) { r.className = "cur-r link"; r.textContent = ""; }
    else { r.className = "cur-r"; r.textContent = ""; }
  });
  $$("#grid .card").forEach(c => c.addEventListener("click", e => { const a = c.querySelector("a.go"); if (a && !e.target.closest("a")) a.click(); }));
}

/* ---------- floating embers ---------- */
const cv = $("#embers");
if (cv) {
  const cx = cv.getContext("2d"); let W, Hh, dpr;
  const sprite = document.createElement("canvas"); sprite.width = sprite.height = 64;
  const sg = sprite.getContext("2d"), g = sg.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,190,150,1)"); g.addColorStop(.25, "rgba(255,80,50,.85)"); g.addColorStop(1, "rgba(255,40,20,0)");
  sg.fillStyle = g; sg.fillRect(0, 0, 64, 64);
  const fit = () => { dpr = Math.min(devicePixelRatio || 1, 1.5); W = innerWidth; Hh = innerHeight; cv.width = W * dpr; cv.height = Hh * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  fit(); addEventListener("resize", fit);
  const N = innerWidth < 700 ? 26 : 54;
  const ps = Array.from({ length: N }, () => ({ x: Math.random(), y: Math.random(), s: 2 + Math.random() * 9, v: .15 + Math.random() * .5, w: Math.random() * 6.28, a: .15 + Math.random() * .5 }));
  let sv = 0;
  ScrollTrigger.create({ start: 0, end: "max", onUpdate: s => sv = s.getVelocity() / 1400 });
  gsap.ticker.add(() => {
    if (document.hidden) return;
    cx.clearRect(0, 0, W, Hh); sv *= .9;
    for (const p of ps) {
      p.w += .01; p.y -= (p.v + sv * p.v * 3) / Hh * 1.2; p.x += Math.sin(p.w) * .0004;
      if (p.y < -.05) { p.y = 1.05; p.x = Math.random(); } if (p.y > 1.06) p.y = -.04;
      cx.globalAlpha = p.a * (.6 + .4 * Math.sin(p.w * 3));
      cx.drawImage(sprite, p.x * W - p.s, p.y * Hh - p.s, p.s * 2, p.s * 2);
    }
  });
}

ScrollTrigger.sort(); ScrollTrigger.refresh();
addEventListener("load", () => { ScrollTrigger.sort(); ScrollTrigger.refresh(); });
}
}
