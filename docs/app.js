const $ = (s) => document.querySelector(s);
const all = (s) => [...document.querySelectorAll(s)];
const header = $("header"),
  menu = $("#menu"),
  toggle = $(".right button"),
  resources = $("nav details");
function expand(open) {
  toggle.setAttribute("aria-expanded", open);
  menu.classList.toggle("open", open);
  if (!open) resources.open = false;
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
    else if (resources.open) $("nav summary").focus();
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
  let current = 0,
    start;
  const cards = all(".stage .card");
  function select(index) {
    current = (index + cards.length) % cards.length;
    cards.forEach((card, i) => {
      let n = ((i - current + cards.length + 2) % cards.length) - 2;
      card.style.setProperty("--n", n);
      card.classList.toggle("selected", !n);
      card.style.opacity = Math.abs(n) > 2 ? 0 : 1;
      card.tabIndex = n ? -1 : 0;
      card.inert = Math.abs(n) > 2;
    });
    $("#active").style.setProperty(
      "--back",
      "url(" + cards[current].querySelector("img").src + ")",
    );
  }
  all(".controls button").forEach(
    (b, i) => (b.onclick = () => select(current + (i ? 1 : -1))),
  );
  stage.ontouchstart = (e) => (start = e.touches[0].clientX);
  stage.ontouchend = (e) => {
    let d = start - e.changedTouches[0].clientX;
    if (Math.abs(d) > 50) select(current + Math.sign(d));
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
const audio = $(".sound audio");
if (audio) {
  const play = $(".sound button");
  const reset = () => {
    play.setAttribute("aria-pressed", "false");
    play.setAttribute("aria-label", "Play studio income audio brief");
  };
  play.onclick = async () => {
    if (audio.paused) {
      try {
        await audio.play();
        play.setAttribute("aria-pressed", "true");
        play.setAttribute("aria-label", "Pause audio brief");
      } catch {
        $(".transcript").open = true;
      }
    } else audio.pause();
  };
  audio.onpause = reset;
  audio.ontimeupdate = () =>
    ($(".sound time").textContent =
      "0:" +
      String(Math.max(0, Math.round(22 - audio.currentTime))).padStart(2, "0"));
  audio.onended = () => ($(".sound time").textContent = "0:22");
}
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
