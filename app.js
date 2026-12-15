const $ = (s) => document.querySelector(s);
const all = (s) => [...document.querySelectorAll(s)];
const header = $("header"),
  menu = $("#menu"),
  toggle = $(".right button");
const browse = $(".browse");
const browseToggle = $("#browse-toggle");
const browseLinks = $("#browse-links");
function showBrowse(open) {
  browseToggle.setAttribute("aria-expanded", open);
  browseLinks.hidden = !open;
}
browseToggle.onclick = () => showBrowse(browseLinks.hidden);
document.addEventListener("click", e => {
  if (!browse.contains(e.target) || e.target.closest("a")) showBrowse(false);
});
document.addEventListener("focusin", e => {
  if (!browse.contains(e.target)) showBrowse(false);
  if (!header.contains(e.target)) expand(false);
});
for (const link of all("#menu a")) {
  if (link.pathname === location.pathname && !link.hash)
    link.setAttribute("aria-current", "page");
}
function expand(open) {
  if (!open) showBrowse(false);
  toggle.setAttribute("aria-expanded", open);
  menu.classList.toggle("open", open);
  if (open) menu.querySelector("a").focus();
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
    if (!browseLinks.hidden) {
      showBrowse(false);
      browseToggle.focus();
      return;
    }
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
    (a) => (a.hidden = cat === "Spaces" ? a.dataset.block !== "Space" : cat !== "All" && a.dataset.cat !== cat),
  );
}
if (filters.length) {
  filter(location.hash.slice(1));
  window.addEventListener("hashchange", () => filter(location.hash.slice(1)));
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
  const cards = all(".stage .card");
  const size = cards.length;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let velocity = 0,
    lastTime = 0,
    position = 0,
    target = 0,
    frame,
    drag,
    suppressClick = false;
  let hoverTimer,
    hoverAnchor,
    lastWheel = -Infinity,
    wheelDistance = 0;
  const mod = (n) => ((n % size) + size) % size;
  // Wrap beyond either edge. Only the centre card is full size.
  function draw() {
    cards.forEach((card, i) => {
      const n = mod(i - position + size / 2) - size / 2;
      const distance = Math.abs(n);
      const near = Math.min(distance, 1);
      const emphasis = near * near * (3 - 2 * near);
      const far = Math.max(0, distance - 1);
      const x = Math.sign(n) * (near * 0.96 + far * 0.8);
      const scale = 1 - emphasis * 0.24 - far * 0.09;
      card.style.transform =
        "translate(" +
        x * 100 +
        "%, " +
        (-50 * emphasis - 47 * far) +
        "px) rotate(" +
        -2.4 * n +
        "deg) scale(" +
        scale +
        ")";
      card.style.opacity = Math.min(1, (size / 2 - distance) * 3);
      card.style.zIndex = Math.round(3 - distance);
    });
  }
  // Exact critically damped response. Retargeting preserves current velocity.
  function updateBackdrop(){
    const image = cards[mod(target)].querySelector("img");
    $("#active").style.setProperty("--back", 'url("' + image.src + '")');
  }
  function tick(time) {
    frame = null;
    if (drag && suppressClick) {
      draw();
      return;
    }
    const dt = Math.max(0, (time - lastTime) / 1000);
    lastTime = time;
    const rate = 19;
    const error = position - target;
    const slope = velocity + rate * error;
    const decay = Math.exp(-rate * dt);
    position = target + (error + slope * dt) * decay;
    velocity = (velocity - rate * slope * dt) * decay;
    if (
      reduced.matches ||
      (Math.abs(position - target) < 0.001 && Math.abs(velocity) < 0.02)
    ) {
      position = target;
      velocity = 0;
      updateBackdrop();
    } else {
      frame = requestAnimationFrame(tick);
    }
    draw();
  }
  function select(next, instant = false) {
    clearTimeout(hoverTimer);
    target = next;
    const active = cards[mod(target)];
    cards.forEach((card) => {
      card.classList.toggle("selected", card === active);
      card.tabIndex = card === active ? 0 : -1;
    });
    if (stage.contains(document.activeElement))
      active.focus({ preventScroll: true });
    if (instant || reduced.matches) {
      cancelAnimationFrame(frame);
      frame = null;
      position = target;
      velocity = 0;
      updateBackdrop();
      draw();
    } else if (frame == null) {
      lastTime = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }
  function centre(card) {
    const offset =
      mod(cards.indexOf(card) - target + Math.floor(size / 2)) -
      Math.floor(size / 2);
    if (offset) select(target + offset);
  }
  // Require actual pointer travel after a selection. A moving card beneath a
  // stationary cursor must never start another rotation.
  function hover(e) {
    if (e.pointerType !== "mouse" || e.buttons) return;
    const x = e.clientX,
      y = e.clientY;
    if (hoverAnchor && Math.hypot(x - hoverAnchor.x, y - hoverAnchor.y) < 24)
      return;
    clearTimeout(hoverTimer);
    const card = e.target.closest(".card");
    if (!card || card === cards[mod(target)]) return;
    hoverTimer = setTimeout(() => {
      if (!drag && card.matches(":hover")) {
        hoverAnchor = { x, y };
        centre(card);
      }
    }, 95);
  }
  stage.addEventListener(
    "wheel",
    (e) => {
      const delta = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX;
      if (
        e.ctrlKey ||
        !delta ||
        (!e.shiftKey && Math.abs(delta) <= Math.abs(e.deltaY))
      )
        return;
      e.preventDefault();
      const now = performance.now();
      if (now - lastWheel > 180 || wheelDistance * delta < 0) wheelDistance = 0;
      lastWheel = now;
      wheelDistance += delta * (e.deltaMode === 1 ? 16 : 1);
      if (Math.abs(wheelDistance) >= 55) {
        hoverAnchor = { x: e.clientX, y: e.clientY };
        const direction = Math.sign(wheelDistance);
        // Limit the queue during trackpad momentum and reverse immediately.
        const base =
          (target - position) * direction < -0.05
            ? Math.round(position)
            : target;
        if ((base - position) * direction < 1.2) select(base + direction);
        wheelDistance = 0;
      }
    },
    { passive: false },
  );
  stage.ondragstart = () => false;
  stage.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    clearTimeout(hoverTimer);
    suppressClick = false;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
  };
  stage.onpointermove = (e) => {
    if (!drag) return hover(e);
    if (drag.id !== e.pointerId) return;
    const dx = drag.x - e.clientX;
    if (!suppressClick) {
      if (Math.abs(dx) < 6) return;
      if (Math.abs(dx) < Math.abs(e.clientY - drag.y)) {
        drag = null;
        return;
      }
      suppressClick = true;
      cancelAnimationFrame(frame);
      frame = null;
      velocity = 0;
      drag.origin = position;
      drag.step = cards[0].offsetWidth * 0.9;
      stage.setPointerCapture(e.pointerId);
      stage.classList.add("dragging");
    }
    position = drag.origin + dx / drag.step;
    if (frame == null) frame = requestAnimationFrame(tick);
  };
  function finish(e) {
    if (e.type === "lostpointercapture" && e.target !== stage) return;
    if (drag?.id !== e.pointerId) return;
    const dx = drag.x - e.clientX;
    drag = null;
    stage.classList.remove("dragging");
    if (!suppressClick) return;
    cancelAnimationFrame(frame);
    frame = null;
    hoverAnchor = { x: e.clientX, y: e.clientY };
    let next = Math.round(position);
    if (next === target && Math.abs(dx) > 32) next += Math.sign(dx);
    select(e.type === "pointerup" ? next : target);
  }
  stage.onpointerup =
    stage.onpointercancel =
    stage.onlostpointercapture =
      finish;
  stage.onpointerleave = () => {
    clearTimeout(hoverTimer);
    hoverAnchor = null;
    if (!suppressClick) drag = null;
  };
  stage.onclick = (e) => {
    if (suppressClick && e.detail) return e.preventDefault();
    const card = e.target.closest(".card");
    if (!card || card === cards[mod(target)] || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    hoverAnchor = { x: e.clientX, y: e.clientY };
    centre(card);
    card.focus({ preventScroll: true });
  };
  stage.onkeydown = (e) => {
    if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
    e.preventDefault();
    select(target + (e.key === "ArrowRight" ? 1 : -1));
    cards[mod(target)].focus({ preventScroll: true });
  };
  select(0, true);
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
// Keep the published figure available to screen readers and without JavaScript.
const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
if (!motionPreference.matches) {
  const counters = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.intersectionRatio < 0.6) continue;
      const figure = entry.target;
      counters.unobserve(figure);
      const label = figure.getAttribute("aria-label");
      const number = label.match(/[\d.]+/)[0];
      const decimals = number.split(".")[1]?.length || 0;
      const units = Math.round(Number(number) * 10 ** decimals);
      const start = performance.now() + 180;

      function tick(now) {
        const t = motionPreference.matches ? 1 : Math.min(1, Math.max(0, (now - start) / 1800));
        const value = Math.floor(units * (1 - (1 - t) ** 2));
        const display = (value / 10 ** decimals).toFixed(decimals);
        figure.firstElementChild.textContent = label.replace(number, display);
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
  }, { threshold: 0.6 });

  for (const figure of all(".bulletins strong")) {
    const label = figure.getAttribute("aria-label");
    figure.firstElementChild.textContent = label.replace(/[\d.]+/, "0");
    counters.observe(figure);
  }
}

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
