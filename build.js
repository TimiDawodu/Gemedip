import { news, work, guide } from "./sections.js";
import { mkdirSync, writeFileSync, cpSync } from "node:fs";
import { offers } from "./offers.js";
mkdirSync("docs", { recursive: true });
for (const file of ["assets", "style.css", "app.js"])
  cpSync(file, "docs/" + file, { recursive: true });
const logo =
  '<a class="brand" href="/" aria-label="Gemedip home"><img width="35" height="35" src="/assets/mark.svg" alt="">Gemedip</a>';
const arrow =
  '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 12H21M13 4L21 12L13 20"/></svg>';

const chat = "https://wa.me/2348092323235?text=";
const header = `<header>${logo}<nav id="menu"><a href="/#how">How it works</a><a href="/opportunities/">Opportunities</a><details><summary>Resources</summary><div><a href="/investors/">Investor guide</a><a href="/#work">What we do</a><a href="/#insights">Creative Industry Stats</a><a href="/#blocks">Funding blocks</a><a href="/#faq">FAQs</a><a href="/#contact">Contact us</a></div></details><a class="mobile" href="/diaspora/">Diaspora</a></nav><div class="right"><a href="/diaspora/">Diaspora</a><a class="accent" href="/opportunities/">Get started</a><button class="mobile" aria-controls="menu" aria-expanded="false" aria-label="Menu"><span></span></button></div></header>`;
const faq = [
  [
    "What is Gemedip?",
    "Gemedip is an investment company and the creative funding arm of Genius Creative Brands. Through the Genius Media Investment Program, eligible investors can fund specific projects in Nigeria by private placement.",
  ],
  [
    "How do I fund a project?",
    "Choose the project you want to fund directly. You do not have to pool your money with other investors. Our team will confirm your eligibility and send you the terms. Check the funding agreement, fees, risks and payment instructions before committing money. This site does not collect deposits.",
  ],
  [
    "How much can I invest?",
    "The minimum investment is ₦25,000. Growth Partner starts at ₦20 million and Strategic Partner at ₦100 million. Confirm the current minimum with the team.",
  ],
  [
    "When do I receive my returns?",
    "The agreement sets your payment schedule and maturity date. Medium-Term normally pays quarterly over 12 months. Selected investors can receive returns upfront if their agreement allows it. Ad Block payments depend on campaign results.",
  ],
  [
    "How do I follow my investment?",
    "Gemedip provides monthly progress reports, access to studio open days and priority for reinvestment.",
  ],
  [
    "Is my investment guaranteed?",
    "No. A delayed release, fewer bookings or weak sales could reduce returns. You may lose some or all of your capital.",
  ],
  [
    "Can I withdraw before maturity?",
    "No. Your principal stays invested until the maturity date in your signed agreement, even if you receive returns upfront.",
  ],
  [
    "Can I receive creative services instead of cash?",
    "Yes. You can use eligible returns for services such as studio time or audiovisual production. Agree on the services and their value with the team before signing.",
  ],
  [
    "Does the loyalty premium accumulate?",
    "No. An eligible rollover adds 2.5 percentage points for the next cycle only. The premium does not compound across rounds.",
  ],
  [
    "What happens if a project underperforms?",
    "For secured placements, equipment or other physical assets may be sold under the terms of the agreement. Sale proceeds may fall short of the amount invested. Ask which assets secure your placement and how recovery works.",
  ],
  [
    "Can I invest from outside Nigeria?",
    'Yes. International and diaspora investors can <a href="/diaspora/">contact our team</a> to confirm eligibility, currency options and transfer arrangements.',
  ],
  [
    "Can creators submit projects?",
    "Creator submissions are not open yet. We plan to support creator partnerships in a future release.",
  ],
];
const questions = faq
  .map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`)
  .join("");
const footer = `<footer id="contact">${logo}<div><a href="/opportunities/">Opportunities</a><a href="/diaspora/">Diaspora</a><a href="/#how">How it works</a><a href="/#faq">FAQ</a></div><div><a href="mailto:invest@gemedip.com.ng">invest@gemedip.com.ng →</a><a href="${chat}Hi%20Gemedip">WhatsApp →</a><a href="tel:+2348092323235">+234 809 232 3235</a><span>Lagos, Nigeria</span></div><small>© Gemedip · Genius Media Investment Program</small><small>Private placement information only. Returns depend on operating performance and capital is at risk.</small></footer>
<button class="ask" aria-label="Ask Gemedip" aria-controls="help" aria-expanded="false"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 0Q13 11 24 12Q13 13 12 24Q11 13 0 12Q11 11 12 0"/></svg><span>Ask Gemedip</span><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 3 3 9Q1 10 4 12L10 14 13 21Q14 23 15 20Z M10 14 16 8"/></svg></button>
<aside id="help" hidden aria-label="Gemedip help"><button aria-label="Close help">×</button><h2>Ask Gemedip</h2><input type="search" placeholder="Search questions" aria-label="Search questions"><div>${questions}</div><a href="${chat}Hi%20Gemedip">Chat on WhatsApp →</a></aside>`;
function page(path, title, body) {
  mkdirSync("docs/" + path, { recursive: true });
  writeFileSync(
    "docs/" + path + "index.html",
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} · Gemedip</title><meta name="description" content="Explore Nigerian creative funding with Gemedip. Compare funding options for music, film and studio projects."><link rel="icon" href="/assets/mark.svg"><link rel="preload" href="/assets/inter.woff2" as="font" crossorigin><link rel="stylesheet" href="/style.css"><script src="/app.js" defer></script></head><body class="${path ? "inner" : "home"}">${header}<main>${body}</main>${footer}</body></html>`,
  );
}
function card(o) {
  return `<a class="card" data-cat="${o.category}" href="/opportunities/${o.slug}/"><img src="/assets/doc-0${o.image}.jpg" alt="" loading="lazy"><div><span>${o.block} Block</span><strong>30% target</strong><small>${o.asset ? "Medium-Term tier · 12 months" : "Term agreed per production"}</small><h3>${o.title}</h3><p>${o.summary}</p><b>₦25,000</b><small>Minimum investment</small></div></a>`;
}
const catalogue = `<div class="filters" role="group" aria-label="Filter opportunities">${["All", ...offers.map((o) => o.category)].map((x) => `<button aria-pressed="${x === "All"}">${x}</button>`).join("")}</div><div class="grid">${offers.map(card).join("")}</div>`;
const hero = `<section class="hero"><img src="/assets/hero.webp" fetchpriority="high" alt=""><div><h1>Invest in the<br>next wave of<br>African creativity.</h1><p>From Nigeria or abroad, fund a studio, film or equipment purchase directly. Private placements start at ₦25,000.</p><div class="actions"><a class="primary" href="/opportunities/">Explore opportunities <i>${arrow}</i></a><a class="outline" href="#how">How it works</a></div></div></section>`;
const how = `<section id="how" aria-label="How it works"><h2>Invest. Earn. Repeat.</h2><div class="loop"><article><i>₦</i><h3>Choose a project</h3><p>Choose what to fund directly, starting at ₦25,000. Our team will confirm availability and walk you through the agreement.</p></article><div class="dots"><b></b><b></b><b></b><b></b></div><article><i>%</i><h3>Receive your returns</h3><p>Follow monthly reports and receive cash or eligible creative services as agreed. Your principal stays invested until maturity.</p></article></div><p>Returns depend on the terms you sign. <strong>Capital is at risk.</strong></p><a href="#blocks">Learn about funding blocks →</a><a class="blue" href="#active">Explore opportunities</a></section>`;
const active = `<section id="active"><h2>Active funding opportunities</h2><p>Five rounds are listed in the investor brief. Confirm availability before investing.</p><div class="stage" role="region" aria-roledescription="carousel" aria-label="Funding opportunities. Swipe or use left and right arrows.">${offers.map(card).join("")}</div><div class="controls"><a class="primary" href="/opportunities/">View all opportunities <i>${arrow}</i></a></div></section>`;
const blocks = `<section id="blocks"><h2>Where your money goes</h2><p>Space, Gear and Project currently target 30% over the agreed term. Ad Block runs for a few months with a variable return.</p><div>${[
  [
    "Project",
    "Fund films, music, podcasts, content series and training programmes. Income can come from licensing, sales and sponsorships.",
    1,
  ],
  [
    "Gear",
    "Fund cameras, audio equipment and lighting kits for recording sessions and audiovisual productions.",
    4,
  ],
  [
    "Space",
    "Fund creative spaces, production sets, recording studios and venues that earn money from bookings.",
    5,
  ],
  [
    "Ad",
    "Promote finished projects and attract customers for businesses and services. Returns vary with campaign performance.",
    7,
  ],
]
  .map(
    ([n, d, i]) =>
      `<article><img alt="" loading="lazy" src="/assets/${i}.webp"><h3>${n} Block</h3><p>${d}</p></article>`,
  )
  .join("")}</div></section>`;
const pair = `<section class="pair"><a href="/opportunities/">Investments<strong>Invest with Gemedip</strong><span>Explore opportunities ${arrow}</span></a><a href="/diaspora/">Diaspora<strong>Invest from abroad</strong><span>Talk to our team ${arrow}</span></a></section>`;
page(
  "",
  "Invest in African creativity",
  hero +
    work +
    how +
    active +
    blocks +
    news +
    `<section id="faq"><h2>Frequently asked questions</h2>${questions}</section>` +
    pair,
);
page(
  "opportunities/",
  "Funding opportunities",
  `<section class="market"><h1>Funding opportunities</h1><p>The investor brief lists five rounds. Each closes when its target is reached. Confirm availability with Gemedip.</p>${catalogue}<a class="accent" href="/investors/">Compare investment tiers →</a></section>`,
);
page(
  "diaspora/",
  "Invest from abroad",
  `<section class="project"><img alt="" src="/assets/6.webp"><div><strong>International and diaspora investors</strong><h1>Invest from abroad.</h1><p>Choose a Nigerian production, studio or equipment purchase to fund directly. Private placements start at ₦25,000.</p><p>Tell us your country, preferred currency and the project you have in mind. Our team will confirm your eligibility, available currencies, exchange costs and how you can receive payments.</p><p>Review the agreement before transferring funds. Your capital is at risk and you cannot withdraw it before maturity.</p><a class="accent" href="${chat + encodeURIComponent("Hi Gemedip, I would like to invest from abroad. Please confirm eligibility and currency options for my country.")}">Talk to us on WhatsApp →</a><p><a href="mailto:invest@gemedip.com.ng?subject=International%20investment">invest@gemedip.com.ng</a></p></div></section>` +
    blocks,
);
page(
  "creators/",
  "Creator partnerships",
  `<section class="project"><img alt="" src="/assets/6.webp"><div><strong>Creator partnerships</strong><h1>Project submissions are closed.</h1><p>We plan to partner with creators on funding future projects. You can explore the private placements currently listed by Gemedip.</p><a class="accent" href="/opportunities/">Explore opportunities →</a></div></section>`,
);
const review = `<section class="review"><h2>Before you invest</h2><p>Check the details of your funding agreement.</p><div>
<article><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v19m-6 0h12M2 6h20M6 6l-4 9h8L6 6m12 0-4 9h8l-4-9"/></svg><h3>Contract terms</h3><p>Check who is responsible for repaying your principal and what happens if a production runs behind schedule.</p></article>
<article><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="9" r="7"/><path d="M15 9a6 6 0 1 1-6 7M8 7h1v5"/></svg><h3>Payment schedule</h3><p>Check the payment dates and fees. You cannot withdraw your principal before maturity.</p></article>
<article><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2Q9 5 3 5v7q0 6 9 10 9-4 9-10V5q-6 0-9-3M8 12l3 3 5-6"/></svg><h3>Project risks</h3><p>Sales and bookings can fall short of forecasts. Review the project budget and consider how much you can afford to lose.</p></article>
</div></section>`;
page("investors/", "Investor guide", guide + blocks + review);
const estimate = `<section id="estimate" data-months="12"><h2>Medium-Term estimate</h2><p>This illustration uses the tier’s 30% target over 12 months, divided into four equal payments. Confirm eligibility and actual dates with Gemedip.</p><div class="inputs"><label>Investment amount (₦)<input type="number" min="25000" value="100000" required></label><label>Start date<input type="date" required></label></div><div role="status"><p id="error"></p><div id="results"><dl><dt>Estimated maturity</dt><dd id="date"></dd><dt>Quarterly target</dt><dd data-value=".075"></dd><dt>Total estimated profit</dt><dd data-value=".3"></dd><dt>Total including principal</dt><dd data-value="1.3"></dd></dl></div></div><p>Before taxes and fees. Returns and repayment of principal are not guaranteed.</p></section>`;
for (const o of offers) {
  page(
    "opportunities/" + o.slug + "/",
    o.title,
    `<section class="project"><img alt="" src="/assets/doc-0${o.image}.jpg"><div><a href="/opportunities/">← All opportunities</a><strong>${o.block} Block · Listed in the investor brief</strong><h1>${o.title}</h1><p>${o.summary}</p><dl><dt>Use of funds</dt><dd>${o.use}</dd><dt>Revenue source</dt><dd>${o.revenue}</dd><dt>Funding target</dt><dd>Request current allocation</dd><dt>Terms</dt><dd>${o.asset ? "From ₦25,000 · 30% target over 12 months" : "From ₦25,000 · 30% target over the agreed production term"}</dd></dl>
<a class="accent" href="${chat + encodeURIComponent("Hi Gemedip, is the " + o.title + " round still open? Please send me the current terms and funding target.")}">Request terms on WhatsApp →</a><p><a href="/investors/">Compare all four tiers →</a></p></div></section>` +
      (o.asset
        ? estimate
        : `<section id="estimate" data-months=""><h2>Production estimate</h2><p>Use the current 30% target to estimate your return over the full production term. The agreement sets the maturity date.</p><div class="inputs"><label>Investment amount (₦)<input type="number" min="25000" value="100000" required></label></div><div role="status"><p id="error"></p><dl id="results"><dt>Estimated profit</dt><dd data-value=".3"></dd><dt>Total including principal</dt><dd data-value="1.3"></dd></dl></div><p>Before fees and taxes. Returns are not guaranteed.</p></section>`) +
      review,
  );
}
// Preserve bookmarks from the original demo without advertising closed examples.
for (const slug of [
  "night-drive",
  "last-bus",
  "after-hours",
  "cinema-kit",
  "open-mic",
  "screen-time",
  "street-colour",
  "studio-b",
]) {
  const dest = {
    "last-bus": "film-series",
    "cinema-kit": "audiovisual-equipment",
    "open-mic": "podcast-studios",
    "studio-b": "podcast-studios",
    "street-colour": "content-spaces",
  }[slug];
  const path = "/opportunities/" + (dest ? dest + "/" : "");
  writeFileSyncAfterMkdir(slug, path);
}
function writeFileSyncAfterMkdir(slug, path) {
  const dir = "docs/opportunities/" + slug;
  mkdirSync(dir, { recursive: true });
  writeFileSync(
    dir + "/index.html",
    `<!doctype html><html lang="en"><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=${path}"><title>Gemedip funding</title><a href="${path}">See current opportunities</a></html>`,
  );
}

// Relative URLs work at both the GitHub project path and a custom domain.
import { readdirSync, readFileSync } from "node:fs";
for (const file of readdirSync("docs", {recursive:true})) {
  if (!file.endsWith(".html")) continue;
  const prefix = "../".repeat(file.split(/[\\/]/).length - 1) || "./";
  const html = readFileSync("docs/" + file, "utf8");
  writeFileSync("docs/" + file, html.replace(/((?:href|src)="|;url=)\/(?!\/)/g, "$1" + prefix));
}
writeFileSync("docs/.nojekyll", "");
