const $ = (s) => document.querySelector(s);
const all = (s) => [...document.querySelectorAll(s)];
const header = $("header"),
  menu = $("#menu"),
  toggle = $(".right button");
function expand(open) {
  toggle.setAttribute("aria-expanded", open);
  menu.classList.toggle("open", open);
}
toggle.onclick = () => expand(!menu.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (
    (!menu.contains(e.target) && !toggle.contains(e.target)) ||
    e.target.closest("nav a")
  )
    expand(false);
});
function scrolled() {
  header.classList.toggle("solid", scrollY > 50);
}
window.addEventListener("scroll", scrolled, { passive: true });
scrolled();
const help = $("#help"),
  ask = $(".ask");
function showHelp(open) {
  help.hidden = !open;
  ask.setAttribute("aria-expanded", open);
  if (open) $("#help input").focus();
  else ask.focus();
}
ask.onclick = () => showHelp(help.hidden);
$("#help button").onclick = () => showHelp(false);
$("#help input").oninput = (e) => {
  for (const d of all("#help details"))
    d.hidden = !d.textContent
      .toLowerCase()
      .includes(e.target.value.trim().toLowerCase());
};
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!help.hidden) showHelp(false);
    if (menu.classList.contains("open")) toggle.focus();

    expand(false);
  }
});
const filters = all(".filters button");
function filter(cat) {
  if (!filters.some((b) => b.textContent === cat)) cat = "All";
  filters.forEach((b) => b.setAttribute("aria-pressed", b.textContent === cat));
  all(".grid .card").forEach(
    (a) => (a.hidden = cat !== "All" && a.dataset.cat !== cat),
  );
}
if (filters.length) {
  filter(location.hash.slice(1));
  filters.forEach(
    (b) =>
      (b.onclick = () => {
        filter(b.textContent);
        history.replaceState(null, "", "#" + b.textContent);
      }),
  );
}
const stage = $(".stage");
if (stage) {
  let current = 0;
  const cards = all(".stage .card");
  function select(index) {
    current = (index + cards.length) % cards.length;
    cards.forEach((card, i) => {
      let n = ((i - current + cards.length + 2) % cards.length) - 2;
      // Reposition the one card crossing the loop boundary off the moving track.
      const previous = Number(card.style.getPropertyValue("--n"));
      card
        .getAnimations()
        .filter((a) => a.id === "wrap")
        .forEach((a) => a.cancel());
      card.style.setProperty("--n", n);
      card.style.setProperty("--drop", n * n * 16 + "px");
      if (!reduced.matches && Math.abs(n - previous) > 2) {
        card.classList.add("wrapping");
        void card.offsetWidth;
        card.classList.remove("wrapping");
        card.animate(
          [{ opacity: 0 }, { opacity: 0, offset: 0.36 }, { opacity: 1 }],
          { duration: 600, id: "wrap" },
        );
      }
      card.classList.toggle("selected", !n);
      card.style.opacity = Math.abs(n) > 2 ? 0 : 1;
      card.tabIndex = n ? -1 : 0;
      card.inert = Math.abs(n) > 2;
    });
    if (stage.contains(document.activeElement))
      cards[current].focus({ preventScroll: true });
    $("#active").style.setProperty(
      "--back",
      "url(" + cards[current].querySelector("img").src + ")",
    );
  }
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const hint = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      hint.disconnect();
      if (!reduced.matches && !drag) stage.classList.add("hint");
    },
    { threshold: 0.45 },
  );
  let drag,
    suppressClick = false;
  hint.observe(stage);
  let lastWheel = -Infinity;
  stage.addEventListener(
    "wheel",
    (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || e.ctrlKey) return;
      e.preventDefault();
      const now = performance.now();
      if (now - lastWheel > 200) {
        stage.classList.remove("hint");
        select(current + Math.sign(e.deltaX));
      }
      lastWheel = now;
    },
    { passive: false },
  );
  stage.ondragstart = () => false;
  stage.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    hint.disconnect();
    stage.classList.remove("hint");
    suppressClick = false;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
  };
  stage.onpointermove = (e) => {
    if (drag?.id !== e.pointerId) return;
    const dx = e.clientX - drag.x;
    if (!suppressClick) {
      if (Math.abs(dx) < 6) return;
      if (Math.abs(dx) < Math.abs(e.clientY - drag.y)) {
        drag = null;
        return;
      }
      suppressClick = true;
      stage.setPointerCapture(e.pointerId);
      stage.classList.add("dragging");
    }
    stage.style.transform =
      "translateX(" + Math.max(-600, Math.min(600, dx * 0.88)) + "px)";
  };
  function finish(e) {
    if (e.type === "lostpointercapture" && e.target !== stage) return;
    if (drag?.id !== e.pointerId) return;
    const dx = drag.x - e.clientX;
    drag = null;
    stage.classList.remove("dragging");
    stage.style.transform = "";
    if (e.type === "pointerup" && suppressClick && Math.abs(dx) > 32) {
      const step = cards[current].offsetWidth + 18;
      const count = Math.min(2, Math.max(1, Math.round(Math.abs(dx) / step)));
      select(current + count * Math.sign(dx));
    }
  }
  stage.onpointerup =
    stage.onpointercancel =
    stage.onlostpointercapture =
      finish;
  stage.onpointerleave = () => {
    if (!suppressClick) drag = null;
  };
  stage.onclick = (e) => {
    if (suppressClick && e.detail) return e.preventDefault();
    const target = e.target.closest(".card");
    if (!target || target === cards[current] || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    select(cards.indexOf(target));
    target.focus({ preventScroll: true });
  };
  stage.onkeydown = (e) => {
    if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
    e.preventDefault();
    stage.classList.remove("hint");
    select(current + (e.key === "ArrowRight" ? 1 : -1));
    cards[current].focus({ preventScroll: true });
  };
  select(0);
}
const estimate = $("#estimate");
if (estimate) {
  const [amount, start] = all(".inputs input");
  const local = new Date();
  if (start)
    start.valueAsDate = new Date(
      Date.UTC(local.getFullYear(), local.getMonth(), local.getDate()),
    );
  const currency = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
  });
  function update() {
    let valid = amount.validity.valid && (!start || start.validity.valid);
    $("#results").hidden = !valid;
    $("#error").textContent = valid
      ? ""
      : !amount.validity.valid
        ? "Enter a whole naira amount of " +
          currency.format(amount.min) +
          " or more."
        : "Choose a valid start date.";
    if (!valid) return;
    if (start) {
      let d = start.valueAsDate,
        day = d.getUTCDate();
      d.setUTCMonth(d.getUTCMonth() + Number(estimate.dataset.months) + 1, 0);
      d.setUTCDate(Math.min(day, d.getUTCDate()));
      $("#date").textContent = d.toLocaleDateString("en-GB", {
        dateStyle: "long",
        timeZone: "UTC",
      });
    }
    all("[data-value]").forEach(
      (x) =>
        (x.textContent = currency.format(
          amount.valueAsNumber * x.dataset.value,
        )),
    );
  }
  estimate.oninput = update;
  update();
}
const observer = new IntersectionObserver((entries) =>
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("seen");
      observer.unobserve(e.target);
    }
  }),
);
all("section:not(:first-child) h2,.loop article,.pair a").forEach((x) =>
  observer.observe(x),
);
all(".work article,.bulletins>*").forEach((item, i) => {
  item.style.setProperty(
    "--delay",
    item.closest(".bulletins") ? i * 75 + "ms" : "0ms",
  );
  observer.observe(item);
});
const intro = $(".statement");
if (intro) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  function drift() {
    const r = intro.getBoundingClientRect();
    if (r.bottom > 0 && r.top < innerHeight)
      intro.style.setProperty(
        "--offset",
        reduce.matches
          ? "0px"
          : (r.top + r.height / 2 - innerHeight / 2) * 0.09 + "px",
      );
  }
  drift();
  window.addEventListener("scroll", drift, { passive: true });
  reduce.addEventListener("change", drift);
}
if (location.pathname.endsWith("/opportunities/"))
  $('nav a[href$="opportunities/"]').setAttribute("aria-current", "page");
