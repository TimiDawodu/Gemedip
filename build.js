import { sectorLinks, sectorList } from "./sectors.js";
import { introduction, industryStats, contactPanel, work, guide } from "./sections.js";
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
const opportunitiesMenu = `<div class="browse">
<button type="button" id="browse-toggle" aria-expanded="false" aria-controls="browse-links">Opportunities <svg width="13" height="9" viewBox="0 0 14 9" aria-hidden="true"><path d="m1 1 6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button>
<div id="browse-links" hidden><div><strong>Explore investments</strong>
<a href="/opportunities/">All opportunities</a>${sectorLinks}</div>
<div><strong>Funding blocks</strong>${["Project","Gear","Space","Ad"].map(name => `<a href="/investors/#block-${name.toLowerCase()}">${name} Block</a>`).join("")}</div></div></div>`;
const header = `<header>${logo}<nav id="menu" aria-label="Main"><a href="/how-it-works/">How it works</a>${opportunitiesMenu}<a href="/investors/">Investor guide</a><a href="/about/">About us</a><a href="/faq/">FAQs</a></nav><div class="right"><a class="accent" href="/contact/">Contact us</a><button class="mobile" aria-controls="menu" aria-expanded="false" aria-label="Menu"><span></span></button></div></header>`;
const faq = [
  [
    "What is Gemedip?",
    "Genius Creative Brands describes Gemedip as Nigeria’s first investment company dedicated to the creative and media industries. It runs the Genius Media Investment Program, which lets eligible investors in Nigeria and abroad fund individual projects through private placements.",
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
const footer = `<footer id="contact">${logo}<div><a href="/opportunities/">Opportunities</a><a href="/diaspora/">Diaspora</a><a href="/how-it-works/">How it works</a><a href="/faq/">FAQs</a><a href="/legal/#privacy">Privacy policy</a><a href="/legal/#use">Terms of use</a><a href="/legal/#risks">Risk disclosure</a></div><div><a href="mailto:invest@gemedip.com.ng">invest@gemedip.com.ng →</a><a href="${chat}Hi%20Gemedip">WhatsApp →</a><a href="tel:+2348092323235">+234 809 232 3235</a><span>Lagos, Nigeria</span></div><small>© Gemedip · Genius Media Investment Program</small><small>Private placement information only. Returns depend on operating performance and capital is at risk.</small></footer>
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
  return `<a class="card" data-cat="${o.category}" data-block="${o.block}" href="/opportunities/${o.slug}/"><img src="/assets/${o.image}.jpg" alt="" loading="lazy"><div><span>${o.block} Block · Listed</span><strong>30% target</strong><small>${o.asset ? "Medium-Term tier · 12 months" : "Term agreed per production"}</small><h3>${o.title}</h3><p>${o.summary}</p><b>₦25,000</b><small>Minimum investment</small></div></a>`;
}
const catalogue = `<div id="Spaces" class="filters" role="group" aria-label="Filter opportunities">${["All", "Spaces", ...offers.map((o) => o.category)].map((x) => `<button aria-pressed="${x === "All"}">${x}</button>`).join("")}</div><div class="grid">${offers.map(card).join("")}</div>`;
const hero = `<section class="hero"><img src="/assets/hero-camera.jpg" fetchpriority="high" alt=""><div><h1>Invest in African<br>creativity.<br>Earn rewards.</h1><p>Fund the projects, equipment and spaces powering Africa’s creative economy. Private placements start at ₦25,000.</p><div class="actions"><a class="primary" href="/opportunities/">Explore opportunities <i>${arrow}</i></a><a class="outline" href="#how">How it works</a></div></div></section>`;
const how = `<section id="how" aria-label="How it works"><h2>How it works</h2><div class="loop">${[
 ["01","Choose","Explore projects, compare terms and ask our team to confirm availability and eligibility."],
 ["02","Invest","Review the risks, sign your agreement and verify payment instructions before funding your project."],
 ["03","Receive returns","Track monthly reports and receive payments according to your agreement. Your principal stays invested until maturity."]
].map(([n,h,p]) => `<article><i>${n}</i><h3>${h}</h3><p>${p}</p></article>`).join('<div class="dots" aria-hidden="true"><b></b><b></b><b></b></div>')}</div><p>Returns depend on the terms you sign. <strong>Capital is at risk.</strong></p><a href="/investors/#blocks">Learn about funding blocks →</a><a class="blue" href="/opportunities/">Explore opportunities</a></section>`;
const active = `<section id="active"><h2>Active investment opportunities</h2><p>Five rounds are listed in the investor brief. Confirm availability before investing.</p><div class="stage" role="region" aria-roledescription="carousel" aria-label="Funding opportunities. Hover, swipe or use left and right arrows to centre a card.">${offers.map(card).join("")}</div><div class="controls"><a class="primary" href="/opportunities/">View all opportunities <i>${arrow}</i></a></div></section>`;
const blocks = `<section id="blocks"><h2>Funding blocks</h2><p>Space, Gear and Project currently target 30% over the agreed term. Ad Block runs for a few months with a variable return.</p><div>${[
  [
    "Project",
    "Fund films, music, podcasts, content series and training programmes. Income can come from licensing, sales and sponsorships.",
  ],
  [
    "Gear",
    "Fund cameras, audio equipment and lighting kits for recording sessions and audiovisual productions.",
  ],
  [
    "Space",
    "Fund creative spaces, production sets, recording studios and venues that earn money from bookings.",
  ],
  [
    "Ad",
    "Promote finished projects and attract customers for businesses and services. Returns vary with campaign performance.",
  ],
]
  .map(
    ([n, d]) =>
      `<article id="block-${n.toLowerCase()}"><img alt="" loading="lazy" src="/assets/${n.toLowerCase()}.jpg"><h3>${n} Block</h3><p>${d}</p></article>`,
  )
  .join("")}</div></section>`;
const pair = `<section class="pair"><a href="/opportunities/">Investments<strong>Invest with Gemedip</strong><span>Explore opportunities ${arrow}</span></a><a href="/creators/">Creators<strong>Fund your project</strong><span>Partnership details ${arrow}</span></a></section>`;
page(
  "opportunities/",
  "Funding opportunities",
  `<section class="market"><h1>Funding opportunities</h1><p>The investor brief lists five rounds. Each closes when its target is reached. Confirm availability with Gemedip.</p>${catalogue}<a class="accent" href="/investors/">Compare investment tiers →</a></section>`,
);
page(
  "diaspora/",
  "Invest from abroad",
  `<section class="project"><img alt="" src="/assets/partnership.jpg"><div><strong>International and diaspora investors</strong><h1>Invest from abroad.</h1><p>Choose a Nigerian production, studio or equipment purchase to fund directly. Private placements start at ₦25,000.</p><p>Tell us your country, preferred currency and the project you have in mind. Our team will confirm your eligibility, available currencies, exchange costs and how you can receive payments.</p><p>Review the agreement before transferring funds. Your capital is at risk and you cannot withdraw it before maturity.</p><a class="accent" href="${chat + encodeURIComponent("Hi Gemedip, I would like to invest from abroad. Please confirm eligibility and currency options for my country.")}">Talk to us on WhatsApp →</a><p><a href="mailto:invest@gemedip.com.ng?subject=International%20investment">invest@gemedip.com.ng</a></p></div></section>` +
    blocks,
);
page(
  "creators/",
  "Creator partnerships",
  `<section class="project"><img alt="" src="/assets/creators.jpg"><div><strong>Creator partnerships</strong><h1>Project submissions are closed.</h1><p>We plan to partner with creators on funding future projects. You can explore the private placements currently listed by Gemedip.</p><a class="accent" href="/opportunities/">Explore opportunities →</a></div></section>`,
);
const review = `<section class="review"><h2>Before you invest</h2><p>Check the details of your funding agreement.</p><div>
<article><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v19m-6 0h12M2 6h20M6 6l-4 9h8L6 6m12 0-4 9h8l-4-9"/></svg><h3>Contract terms</h3><p>Check who is responsible for repaying your principal and what happens if a production runs behind schedule.</p></article>
<article><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="9" r="7"/><path d="M15 9a6 6 0 1 1-6 7M8 7h1v5"/></svg><h3>Payment schedule</h3><p>Check the payment dates and fees. You cannot withdraw your principal before maturity.</p></article>
<article><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2Q9 5 3 5v7q0 6 9 10 9-4 9-10V5q-6 0-9-3M8 12l3 3 5-6"/></svg><h3>Project risks</h3><p>Sales and bookings can fall short of forecasts. Review the project budget and consider how much you can afford to lose.</p></article>
</div></section>`;

const estimate = `<section id="estimate" data-months="12"><h2>Medium-Term estimate</h2><p>This illustration uses the tier’s 30% target over 12 months, divided into four equal payments. Confirm eligibility and actual dates with Gemedip.</p><div class="inputs"><label>Investment amount (₦)<input type="number" min="25000" value="100000" required></label><label>Start date<input type="date" required></label></div><div role="status"><p id="error"></p><div id="results"><dl><dt>Estimated maturity</dt><dd id="date"></dd><dt>Quarterly target</dt><dd data-value=".075"></dd><dt>Total estimated profit</dt><dd data-value=".3"></dd><dt>Total including principal</dt><dd data-value="1.3"></dd></dl></div></div><p>Before taxes and fees. Returns and repayment of principal are not guaranteed.</p></section>`;
const terms = `<section class="comparison" id="terms"><h2>Investment returns &amp; terms</h2>
<p>Compare entry-level placements. Your signed agreement sets the payment schedule and maturity date.</p>
<div class="compare-grid">${[
  ["Project", "30% target", "Agreed per production", "Production agreement"],
  ["Gear", "30% target", "12 months", "Medium-Term tier"],
  ["Space", "30% target", "12 months", "Medium-Term tier"],
  ["Ad", "Variable", "A few months", "Campaign results"],
].map(([name, rate, term, basis]) => `<article><h3>${name} Block</h3><strong>${rate}</strong><p>${basis}</p>
<dl><dt>Minimum investment</dt><dd>₦25,000</dd><dt>Maturity</dt><dd>${term}</dd><dt>Early withdrawal</dt><dd>No</dd></dl></article>`).join("")}</div>
<p>Targets cover the agreed term. You could lose some or all of your investment.</p>
<a class="accent" href="/investors/#estimate">Estimate a return ${arrow}</a></section>`;
const protections = review.replace("Before you invest", "Investor protections")
  .replace("Contract terms", "Contractual rights")
  .replace(/<h3>Payment schedule.*?<\/p>/, "<h3>Asset security</h3><p>Some placements use physical assets as collateral. Check which assets secure your agreement. A sale may recover less than you invested.</p>")
  .replace(/<h3>Project risks.*?<\/p>/, "<h3>Governance &amp; reporting</h3><p>Use monthly reports to track production and revenue. Ask the team about delays, costs and changes to expected payments.</p>");
const faqs = `<section id="faq"><h2>Frequently asked questions</h2>${questions}</section>`;
page("", "Invest in African creativity",
  hero + industryStats + introduction + sectorList + active + how + blocks +
  work + terms + protections + faqs + contactPanel + pair);
page("investors/", "Investor guide", guide + estimate + blocks + review);
page("how-it-works/", "How it works", how.replace("<h2>How it works</h2>", "<h1>How it works</h1>") + terms + protections);
page("faq/", "Frequently asked questions", faqs.replace(/h2>/g, "h1>") + contactPanel);
page("about/", "About Gemedip", `<section class="guide"><h1>About Gemedip</h1>
<p>Gemedip is the creative investment arm of Genius Creative Brands, a Nigerian media company based in Lagos. Our team works across music, film and broadcasting.</p>
<h2>Our story</h2><p>A film crew needs a camera, a recording artist needs a studio and a finished production needs an audience. The Genius Media Investment Program connects investors with the people who make that work possible.</p>
<p>Eligible investors in Nigeria and abroad can choose a specific private placement and review its budget, risks and repayment terms before committing.</p></section>` + work +
`<section class="guide team"><h2>Our team</h2><p>Our production teams make and distribute creative work. Studio operators manage bookings and equipment. The investment team can walk you through current rounds, documentation and reporting.</p><a class="accent" href="/contact/">Contact our team ${arrow}</a></section>`);
page("contact/", "Contact us", `<section class="project"><img src="/assets/partnership.jpg" alt=""><div>
<strong>Genius Creative Brands · Lagos, Nigeria</strong><h1>Contact our team</h1>
<p>Ask about a funding round, request its current agreement or discuss investing from abroad.</p>
<a class="accent" href="${chat}Hi%20Gemedip">Message on WhatsApp ${arrow}</a>
<p><a href="mailto:invest@gemedip.com.ng">invest@gemedip.com.ng</a></p><p><a href="tel:+2348092323235">+234 809 232 3235</a></p>
<p>Please leave banking details and identity documents out of your initial enquiry.</p></div></section>`);
page("legal/", "Legal information", `<section class="guide"><h1>Legal information</h1>
<h2 id="privacy">Privacy policy</h2><p>The estimate calculator and FAQ search run in your browser. When you contact Genius Creative Brands by email, phone or WhatsApp, the team receives your contact details and the information you share so it can respond. External services apply their own privacy policies.</p>
<p>For questions about how your information is handled or to request access, correction or deletion, email <a href="mailto:invest@gemedip.com.ng"><u>invest@gemedip.com.ng</u></a>.</p>
<h2 id="use">Terms of use</h2><p>This site provides general information about private placements. It does not provide financial advice or constitute a public offer. Listing a round does not confirm availability or eligibility. Only a signed agreement sets your investment terms.</p>
<h2 id="risks">Risk disclosure</h2><p>Revenue from bookings, distribution and campaigns can fall below expectations. Delays and costs may affect payments. Returns and repayment of principal are not guaranteed. You may lose your entire investment, even where assets provide security.</p>
<p>You cannot withdraw before maturity. If investing from abroad, consider exchange rates, transfer costs and local restrictions. Seek independent advice before committing funds.</p></section>`);
for (const o of offers) {
  page(
    "opportunities/" + o.slug + "/",
    o.title,
    `<section class="project"><img alt="" src="/assets/${o.image}.jpg"><div><a href="/opportunities/">← All opportunities</a><strong>${o.block} Block · Listed in the investor brief</strong><h1>${o.title}</h1><p>${o.summary}</p><dl><dt>Use of funds</dt><dd>${o.use}</dd><dt>Revenue source</dt><dd>${o.revenue}</dd><dt>Funding target</dt><dd>Request current allocation</dd><dt>Terms</dt><dd>${o.asset ? "From ₦25,000 · 30% target over 12 months" : "From ₦25,000 · 30% target over the agreed production term"}</dd></dl>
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
