// Toast, navegación (sombra + scrollspy) y reveal al hacer scroll.
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

let toastTimer = null;

// innerHTML solo con strings literales del código; nunca con datos externos (XSS).
export function toast(html) {
  const el = $("#toast");
  el.innerHTML = html;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

export function initNav() {
  const nav = $("#nav");
  const spy = $$(".navlinks a[data-spy]");
  let ticking = false;

  function onScroll() {
    nav.classList.toggle("scrolled", scrollY > 8);
    const offset = nav.offsetHeight + 40;
    let actual = null;
    spy.forEach((a) => {
      const target = $(a.getAttribute("href"));
      if (target && target.getBoundingClientRect().top <= offset) actual = a;
    });
    spy.forEach((a) => {
      a.classList.toggle("current", a === actual);
      if (a === actual) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  }

  addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        onScroll();
      });
    }
  }, { passive: true });

  onScroll();
}

export function initReveal() {
  const items = $$("[data-rev]");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion) {
    items.forEach((el) => el.classList.add("rev"));
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("rev");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  items.forEach((el) => io.observe(el));
}