/* OneWish — animasi & navigasi
   Library: Motion (versi vanilla dari Framer Motion) → https://motion.dev */
import { animate, inView, scroll, stagger } from "https://cdn.jsdelivr.net/npm/motion@11.11.13/+esm";

const root = document.documentElement;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

const EASE_OUT = [0.16, 1, 0.3, 1];
const EASE_CURTAIN = [0.76, 0, 0.24, 1];
const EASE_CLIP = [0.7, 0, 0.2, 1];

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

/* ------------------------------------------------------------------ *
 * 1. Transisi antar halaman (curtain)
 * ------------------------------------------------------------------ */
const curtain = $("#curtain");
let leaving = false;

async function curtainOut() {
  if (!curtain || !root.classList.contains("transitioning")) return;
  await animate(
    curtain,
    { transform: ["translateY(0%)", "translateY(-100%)"] },
    { duration: 0.9, delay: 0.15, ease: EASE_CURTAIN }
  ).finished;
  root.classList.remove("transitioning");
  curtain.style.transform = "translateY(100%)";
}

/* Loading screen: angka 1→100% + bar, warna ungu → putih.
   Angka jalan ke 99% sambil menunggu halaman, font & gambar benar-benar termuat, lalu 100%. */
async function runPreloader() {
  const el = $("#preloader");
  if (!el || !root.classList.contains("loading")) return;
  const num = $("#pl-num"), count = $("#pl-count"), bar = $("#pl-bar"), content = $("#pl-content");
  const A = [109, 74, 255], B = [255, 255, 255]; // #6D4AFF → #FFFFFF
  const set = (v) => {
    num.textContent = Math.floor(v);
    const t = v / 100;
    count.style.color = `rgb(${A.map((a, i) => Math.round(a + (B[i] - a) * t)).join(",")})`;
    bar.style.clipPath = `inset(0 ${100 - v}% 0 0)`;
  };
  set(1);

  // Penanda "halaman sudah siap" (load + font), dengan batas waktu 8 detik
  let ready = false;
  const loaded = new Promise((r) =>
    document.readyState === "complete" ? r() : window.addEventListener("load", r, { once: true })
  );
  const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
  Promise.all([loaded, fonts]).then(() => (ready = true));
  setTimeout(() => (ready = true), 8000);

  // Hitung linear 1 → 100 selama ±5 detik. Maju maksimal 1% per frame sehingga angka
  // tidak pernah melompat (kalau browser sempat macet, angka mengejar satu-satu).
  // Berhenti di 99% kalau halaman belum selesai dimuat.
  const DURATION = 2000;
  const t0 = performance.now();
  let vis = 1;
  await new Promise((resolve) => {
    const tick = (now) => {
      const p = Math.min((now - t0) / DURATION, 1);
      let target = 1 + p * 99;
      if (!ready) target = Math.min(target, 99);
      vis += Math.min(Math.max(target - vis, 0), 1);
      set(vis);
      if (vis >= 100) return resolve();
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  set(100);
  await new Promise((r) => setTimeout(r, 350));

  // 1) Counter keluar
  await animate(content, { opacity: [1, 0], transform: ["translateY(0px)", "translateY(-24px)"] }, { duration: 0.45, ease: "easeIn" }).finished;

  // 2) Tulisan WELCOME muncul huruf per huruf dari balik mask
  const welcome = $("#pl-welcome");
  if (welcome) {
    const text = welcome.textContent.trim();
    welcome.setAttribute("aria-label", text);
    welcome.textContent = "";
    text.split("").forEach((ch) => {
      const mask = document.createElement("span");
      mask.className = "pl-letter";
      const inner = document.createElement("span");
      inner.textContent = ch;
      inner.style.transform = "translateY(115%)";
      mask.append(inner);
      welcome.append(mask);
    });
    welcome.style.display = "flex";
    const letters = $$(".pl-letter > span", welcome);
    await animate(letters, { transform: ["translateY(115%)", "translateY(0%)"] },
      { duration: 1, ease: EASE_OUT, delay: stagger(0.07) }).finished;
    await new Promise((r) => setTimeout(r, 2000));
    await animate(letters, { transform: ["translateY(0%)", "translateY(-115%)"] },
      { duration: 0.6, ease: [0.7, 0, 0.84, 0], delay: stagger(0.04) }).finished;
  }

  // 3) Panel hitam terangkat
  await animate(el, { transform: ["translateY(0%)", "translateY(-100%)"] }, { duration: 0.9, ease: EASE_CURTAIN }).finished;
  root.classList.remove("loading");
  el.remove();
}

let _heroReady;
const getHeroReady = () => (_heroReady ??= runPreloader().then(curtainOut));

async function leave(url) {
  if (leaving || !curtain) return;
  leaving = true;
  curtain.style.transform = "translateY(100%)";
  const mark = $("#curtain-mark");
  if (mark) animate(mark, { opacity: [0, 1] }, { duration: 0.4, delay: 0.3 });
  await animate(
    curtain,
    { transform: ["translateY(100%)", "translateY(0%)"] },
    { duration: 0.7, ease: EASE_CURTAIN }
  ).finished;
  try { sessionStorage.setItem("ow-nav", "1"); } catch (_) {}
  location.href = url;
}

function setupPageLinks() {
  if (reduce) return;
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.button !== 0) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target === "_blank" || a.hasAttribute("download")) return;
    const url = new URL(a.href, location.href);
    if (!/^(https?|file):$/.test(url.protocol)) return;       // mailto:, tel:, dll
    if (url.origin !== location.origin) return;                // link eksternal
    if (url.pathname === location.pathname && url.search === location.search) return; // anchor di halaman sama
    e.preventDefault();
    leave(url.href);
  });

  // Tombol "back" browser (bfcache): pastikan curtain tidak menutup layar
  window.addEventListener("pageshow", (e) => {
    if (!e.persisted) return;
    leaving = false;
    root.classList.remove("transitioning");
    if (curtain) curtain.style.transform = "translateY(100%)";
  });
}

/* ------------------------------------------------------------------ *
 * 2. Transisi teks
 * ------------------------------------------------------------------ */
function splitWords(el) {
  if (el.dataset.splitDone) return;
  const text = el.textContent.replace(/\s+/g, " ").trim();
  const words = text.split(" ");
  el.setAttribute("aria-label", text);
  el.textContent = "";
  words.forEach((word, i) => {
    const mask = document.createElement("span");
    mask.className = "word-mask";
    mask.setAttribute("aria-hidden", "true");
    const inner = document.createElement("span");
    inner.className = "word-inner";
    inner.textContent = word;
    inner.style.transform = "translateY(115%)";
    mask.append(inner);
    el.append(mask);
    if (i < words.length - 1) el.append(document.createTextNode(" "));
  });
  el.dataset.splitDone = "1";
  el.style.visibility = "visible";
}

function revealWords(el, delay = 0) {
  return animate(
    $$(".word-inner", el),
    { transform: ["translateY(115%)", "translateY(0%)"] },
    { duration: 0.95, ease: EASE_OUT, delay: stagger(0.055, { startDelay: delay }) }
  ).finished;
}

function fadeUp(targets, delay = 0, gap = 0.08) {
  return animate(
    targets,
    { opacity: [0, 1], transform: ["translateY(14px)", "translateY(0px)"] },
    { duration: 0.8, ease: EASE_OUT, delay: stagger(gap, { startDelay: delay }) }
  ).finished;
}

function clipReveal(el, delay = 0) {
  return animate(
    el,
    { clipPath: ["inset(0 0 100% 0)", "inset(0 0 0% 0)"] },
    { duration: 1.1, delay, ease: EASE_CLIP }
  ).finished;
}

function countUp(el) {
  const target = parseFloat(el.dataset.count);
  const decimals = parseInt(el.dataset.decimals || "0", 10);
  const suffix = el.dataset.suffix || "";
  const fmt = (v) => v.toFixed(decimals) + suffix;
  return animate(0, target, {
    duration: 1.6,
    ease: EASE_OUT,
    onUpdate: (v) => (el.textContent = fmt(v)),
  }).finished;
}

/** Jalankan fn sekali saat elemen masuk viewport.
    opts boleh angka (amount) atau objek { amount, margin } */
function once(el, fn, opts = 0.35) {
  const options = typeof opts === "number" ? { amount: opts } : opts;
  const stop = inView(
    el,
    () => {
      fn();
      stop();
    },
    options
  );
}

function setupMotion() {
  // Siapkan semua teks dulu supaya tidak ada kedipan
  const splits = $$("[data-split]");
  splits.forEach(splitWords);
  $$("[data-count]").forEach((el) => {
    const d = parseInt(el.dataset.decimals || "0", 10);
    el.textContent = (0).toFixed(d) + (el.dataset.suffix || "");
  });

  // Elemen hero → jalan setelah curtain terbuka
  const heroReady = getHeroReady();
  const delayOf = (el) => parseFloat(el.dataset.delay || "0");

  splits.forEach((el) => {
    if (el.hasAttribute("data-hero")) heroReady.then(() => revealWords(el, delayOf(el)));
    else once(el, () => revealWords(el), 0.6);
  });

  $$("[data-fade]").forEach((el) => {
    if (el.hasAttribute("data-hero")) heroReady.then(() => fadeUp(el, delayOf(el)));
    else once(el, () => fadeUp(el), 0.4);
  });

  $$("[data-clip]").forEach((el) => {
    if (el.hasAttribute("data-hero")) heroReady.then(() => clipReveal(el, delayOf(el)));
    // Pantau elemen induk, bukan elemen ber-clip-path itu sendiri: browser menghitung
    // area terlihat setelah clip-path, jadi elemen yang sedang "tertutup" tidak pernah terdeteksi.
    else once(el.parentElement || el, () => clipReveal(el), { amount: "some", margin: "0px 0px -12% 0px" });
  });

  $$("[data-stagger]").forEach((el) => {
    once(el, () => fadeUp(Array.from(el.children), 0, 0.1), 0.25);
  });

  $$("[data-count]").forEach((el) => once(el, () => countUp(el), 0.8));
}

/* ------------------------------------------------------------------ *
 * 3. Navigasi: drawer mobile + scroll spy
 * ------------------------------------------------------------------ */
function setupNav() {
  const toggle = $("#mobile-menu-toggle");
  const drawer = $("#mobile-nav-drawer");
  const icon = $("#mobile-menu-icon");

  if (toggle && drawer) {
    let busy = false;

    const setIcon = (open) => {
      if (icon) icon.textContent = open ? "close" : "menu";
      toggle.setAttribute("aria-expanded", String(open));
    };

    const open = async () => {
      drawer.hidden = false;
      setIcon(true);
      if (reduce) return;
      busy = true;
      drawer.style.overflow = "hidden";
      const links = $$(".mobile-nav-link", drawer);
      links.forEach((l) => (l.style.opacity = "0"));
      await animate(
        drawer,
        { height: [0, drawer.scrollHeight + "px"] },
        { duration: 0.45, ease: EASE_OUT }
      ).finished;
      drawer.style.height = "auto";
      drawer.style.overflow = "";
      busy = false;
      animate(
        links,
        { opacity: [0, 1], transform: ["translateX(-12px)", "translateX(0px)"] },
        { duration: 0.5, ease: EASE_OUT, delay: stagger(0.05) }
      );
    };

    const close = async () => {
      setIcon(false);
      if (!reduce) {
        busy = true;
        drawer.style.overflow = "hidden";
        await animate(
          drawer,
          { height: [drawer.offsetHeight + "px", "0px"] },
          { duration: 0.35, ease: EASE_CURTAIN }
        ).finished;
        drawer.style.height = "";
        drawer.style.overflow = "";
        busy = false;
      }
      drawer.hidden = true;
    };

    toggle.addEventListener("click", () => {
      if (busy) return;
      drawer.hidden ? open() : close();
    });
    $$(".mobile-nav-link", drawer).forEach((l) =>
      l.addEventListener("click", () => !drawer.hidden && !busy && close())
    );
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !drawer.hidden && !busy) close();
    });
  }

  // Scroll spy (hanya di halaman yang punya section ber-id di nav)
  const spyLinks = $$(".nav-link[href^='#']");
  if (spyLinks.length && "IntersectionObserver" in window) {
    const sections = spyLinks
      .map((l) => $(l.getAttribute("href")))
      .filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = "#" + entry.target.id;
          spyLinks.forEach((l) =>
            l.getAttribute("href") === id
              ? l.setAttribute("aria-current", "true")
              : l.removeAttribute("aria-current")
          );
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => io.observe(s));
  }
}

/* ------------------------------------------------------------------ *
 * 4. Navbar desktop: sidebar → pill glass
 * ------------------------------------------------------------------ */
function setupSideNav() {
  const nav = $("#site-nav");
  if (!nav) return;
  const mq = matchMedia("(min-width: 1024px)");
  let cur = root.dataset.nav || "top";
  let busy = false;
  let introDone = reduce;

  // Hysteresis supaya tidak "berkedip" di sekitar batas scroll
  const decide = () => {
    if (!mq.matches) return "top";
    const y = window.scrollY;
    if (cur === "side") return y > 80 ? "top" : "side";
    return y < 20 ? "side" : "top";
  };
  const parts = () => $$(".nav-brand, .nav-link, .nav-cta", nav);
  const offset = (state) => (state === "side" ? "translateX(-48px)" : "translateY(-36px)");

  async function swap(next) {
    if (next === cur) return;
    if (reduce || !introDone) { root.dataset.nav = next; cur = next; return; }
    if (busy) return;
    busy = true;
    await animate(
      nav,
      { opacity: [1, 0], transform: ["translate(0px,0px)", offset(cur)] },
      { duration: 0.28, ease: [0.5, 0, 1, 0.5] }
    ).finished;
    root.dataset.nav = next;
    cur = next;
    animate(
      nav,
      { opacity: [0, 1], transform: [offset(next), "translate(0px,0px)"] },
      { duration: 0.7, ease: EASE_OUT }
    );
    await animate(
      parts(),
      { opacity: [0, 1], transform: ["translateY(10px)", "translateY(0px)"] },
      { duration: 0.5, ease: EASE_OUT, delay: stagger(0.05, { startDelay: 0.12 }) }
    ).finished;
    busy = false;
    update();
  }

  const update = () => swap(decide());
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; update(); });
  }, { passive: true });
  mq.addEventListener("change", update);
  update();

  if (!reduce) {
    getHeroReady().then(() => {
      introDone = true;
      animate(nav, { opacity: [0, 1], transform: [offset(cur), "translate(0px,0px)"] }, { duration: 0.8, ease: EASE_OUT });
      animate(
        parts(),
        { opacity: [0, 1], transform: ["translateY(10px)", "translateY(0px)"] },
        { duration: 0.6, ease: EASE_OUT, delay: stagger(0.06, { startDelay: 0.15 }) }
      );
    });
  }
}

/* ------------------------------------------------------------------ *
 * 5. Motion tambahan: loop, scroll-linked, interaktif
 * ------------------------------------------------------------------ */
function setupLoops() {
  getHeroReady().then(() => {
    // Panah "Explore My Work": meluncur turun terus-menerus (di-clip oleh kotak ikon)
    $$("[data-arrow-down]").forEach((el) =>
      animate(
        el,
        { transform: ["translateY(-110%)", "translateY(0%)", "translateY(0%)", "translateY(110%)"] },
        { duration: 1.7, times: [0, 0.35, 0.7, 1], ease: "easeInOut", repeat: Infinity, repeatDelay: 0.2 }
      )
    );
    // Indikator "Scroll": naik-turun pelan
    $$("[data-bob]").forEach((el) =>
      animate(el, { transform: ["translateY(0px)", "translateY(5px)", "translateY(0px)"] },
        { duration: 1.4, ease: "easeInOut", repeat: Infinity })
    );
    // Gambar hero: melayang
    $$("[data-float]").forEach((el) =>
      animate(el, { transform: ["translateY(0px)", "translateY(-12px)", "translateY(0px)"] },
        { duration: 5, ease: "easeInOut", repeat: Infinity })
    );
    // Marquee: berjalan terus, melambat saat di-hover
    const track = $("#marquee");
    if (track) {
      const c = animate(track, { transform: ["translateX(0%)", "translateX(-50%)"] },
        { duration: 32, ease: "linear", repeat: Infinity });
      track.parentElement.addEventListener("pointerenter", () => (c.speed = 0.25));
      track.parentElement.addEventListener("pointerleave", () => (c.speed = 1));
    }
  });
}

function setupScrollLinked() {
  // Progress bar
  const bar = $("#progress");
  if (bar) scroll(animate(bar, { transform: ["scaleX(0)", "scaleX(1)"] }, { ease: "linear" }));

  // Hero: headline naik pelan, gambar turun pelan saat di-scroll
  const home = $("#home");
  if (home) {
    const opt = { target: home, offset: ["start start", "end start"] };
    const h1 = $("h1", home);
    if (h1) scroll(animate(h1, { transform: ["translateY(0px)", "translateY(-70px)"] }, { ease: "linear" }), opt);
    const img = $("[data-float]", home);
    if (img) img.style.willChange = "transform";
  }

  // Parallax gambar di dalam frame (selain hero)
  $$("[data-clip]").forEach((box) => {
    if (box.hasAttribute("data-hero")) return;
    const img = $("img", box);
    if (!img) return;
    const wrap = document.createElement("div");
    wrap.style.cssText = "width:100%;height:116%;margin-top:-8%;will-change:transform";
    img.replaceWith(wrap);
    wrap.append(img);
    scroll(
      animate(wrap, { transform: ["translateY(-6%)", "translateY(6%)"] }, { ease: "linear" }),
      { target: box, offset: ["start end", "end start"] }
    );
  });
}

function setupPointerFx() {
  if (!matchMedia("(pointer: fine)").matches) return;

  // Tombol magnetik
  $$("[data-magnetic]").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.3;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.4;
      animate(el, { transform: `translate(${dx}px, ${dy}px)` }, { duration: 0.3, ease: "easeOut" });
    });
    el.addEventListener("pointerleave", () =>
      animate(el, { transform: "translate(0px, 0px)" }, { type: "spring", stiffness: 260, damping: 12 })
    );
  });

  // Kursor "View" mengikuti pointer saat hover kartu project
  const cur = $("#cursor");
  const cards = $$("#work a.group, #next-project a.group");
  if (!cur || !cards.length) return;
  let tx = 0, ty = 0, x = 0, y = 0, sc = 0, tsc = 0, raf = null;
  const loop = () => {
    x += (tx - x) * 0.2; y += (ty - y) * 0.2; sc += (tsc - sc) * 0.18;
    cur.style.transform = `translate(${x}px, ${y}px) scale(${sc})`;
    cur.style.opacity = sc > 0.02 ? "1" : "0";
    const moving = Math.abs(tx - x) > 0.2 || Math.abs(ty - y) > 0.2 || Math.abs(tsc - sc) > 0.005;
    raf = moving ? requestAnimationFrame(loop) : null;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
  window.addEventListener("pointermove", (e) => { tx = e.clientX; ty = e.clientY; if (tsc) kick(); }, { passive: true });
  cards.forEach((card) => {
    card.style.cursor = "none";
    card.addEventListener("pointerenter", (e) => {
      tx = e.clientX; ty = e.clientY;
      if (sc < 0.05) { x = tx; y = ty; }
      tsc = 1; kick();
    });
    card.addEventListener("pointerleave", () => { tsc = 0; kick(); });
  });
}

/* ------------------------------------------------------------------ */
export function init() {
  window.__owReady = true; // memberi tahu fallback di <head> bahwa Motion sudah termuat
  try { sessionStorage.removeItem("ow-nav"); } catch (_) {}
  setupNav();
  setupSideNav();
  if (reduce) return;
  setupPageLinks();
  setupMotion();
  setupLoops();
  setupScrollLinked();
  setupPointerFx();
}
