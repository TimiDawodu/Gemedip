const diagonal =
  '<span class="diagonal" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 21L21 3H4M21 3V20"/></svg></span>';
const stats = [
  [
    "Recorded music",
    "US$120M",
    "Recorded music revenue in sub-Saharan Africa in 2025, up 15.2% from 2024.",
    "IFPI · 2026",
    "https://www.ifpi.org/global-music-report-2026-global-recorded-music-revenues-grow-6-4-as-record-companies-drive-innovation/",
  ],
  [
    "Cinema",
    "₦15.6B",
    "Box office revenue across 122 West African cinemas in 2025.",
    "FilmOne via Punch · 2026",
    "https://punchng.com/west-african-cinemas-generate-n15-6bn-in-2025/",
  ],
  [
    "Podcasts",
    "≈60M",
    "Hours of podcasts streamed in Nigeria during Spotify’s first five years, from 2021 to 2026.",
    "Spotify · 2026",
    "https://newsroom.spotify.com/2026-02-23/5-years-nigeria-music-trends/",
  ],
];
export const industryStats = `<section class="editorial" id="insights"><div class="bulletins">
<h2>Creative <br>Industry Stats</h2>
${stats.map(([title, figure, description, source, url]) => `<a href="${url}" target="_blank" rel="noopener"><span>${title} ${diagonal}</span><strong aria-label="${figure}"><span aria-hidden="true">${figure}</span></strong><p>${description}</p><small>${source}</small></a>`).join("")}
</div></section>`;
export const contactPanel = `<section class="editorial"><div class="statement">
<h2>Invest in the infrastructure behind African creativity.</h2>
<a class="experts" href="/contact/">${["#ffb987", "#eae1d4", "#ff8858"].map((fill) => `<svg aria-hidden="true" viewBox="0 0 40 40" width="40" height="40" fill="#222"><circle cx="20" cy="20" r="19.5" fill="${fill}" stroke="#222"/><circle cx="20" cy="15" r="7"/><path d="M7 33C8 20 32 20 33 33Q20 45 7 33"/></svg>`).join("")}<span>Contact<br>our team</span></a>
</div></section>`;
const rows = [
  [
    "Invest",
    "We fund the cameras, studios and production spaces that creative teams in Lagos need to do their work.",
    "/opportunities/",
    "funding-agreement",
  ],
  [
    "Create",
    "Our teams produce music, films, digital series and broadcasts. Each project has its own audience and its own sources of income.",
    "/opportunities/film-series/",
    "doc-000",
  ],
  [
    "Operate",
    "We manage bookings, rent out equipment and distribute finished work. Monthly reports show investors what we produced and how it performed.",
    "/investors/",
    "studio-crew",
  ],
];
export const introduction = `<section class="work intro-copy" id="about" aria-label="About Gemedip"><p>Gemedip is an investment company and the creative funding arm of Genius Creative Brands in Lagos. We connect investors directly with projects across Africa’s creative economy.</p><a href="/about/">Discover Gemedip <i aria-hidden="true">→</i></a></section>`;
export const work = `<section class="work" id="work"><small>Our work</small><h2>What we do</h2>${rows.map(([h, p, url, img], i) => `<article><span>0${i + 1}</span><div><h3>We ${h.toLowerCase()}</h3><p>${p}</p><a href="${url}" aria-label="Explore ${h.toLowerCase()}">Explore <i aria-hidden="true">→</i></a></div><figure><img loading="lazy" alt="" src="/assets/${img}.jpg"></figure></article>`).join("")}</section>`;
const sectors = [
  [
    "Music and music business",
    "Recordings and live shows earn royalties, streaming revenue, brand fees and ticket income.",
  ],
  [
    "Film production",
    "Cinema releases, streaming licences, distribution deals and brand placements support films and series.",
  ],
  [
    "Content creation",
    "Creators rent studios and earn production fees and commissions for branded videos.",
  ],
  [
    "News and broadcast",
    "Podcast networks, talk shows and online television earn advertising, licensing and sponsorship revenue.",
  ],
  [
    "Creative academy",
    "Students and partner institutions pay for courses in production, broadcasting and audio engineering.",
  ],
  [
    "Creative agency",
    "Talent management, campaigns and events earn retainers, commissions and production fees.",
  ],
];
const tiers = [
  [
    "Ad Block",
    "₦25,000",
    "A few months",
    "Variable",
    "Campaigns promote finished projects and attract customers. Payments depend on the campaign results and are due at the end of the cycle.",
  ],
  [
    "Medium-Term",
    "₦25,000",
    "12 months",
    "30% target",
    "Space and Gear investments target quarterly payments. Eligible rollovers add 2.5 percentage points for the next cycle only. The premium does not compound.",
  ],
  [
    "Growth Partner",
    "₦20 million",
    "2 years",
    "35% annual base target",
    "Physical equipment and studio expansion. The brief describes half-yearly base payments plus a quarterly 5% share of asset profits. Check collateral rights, costs and profit calculations in the agreement.",
  ],
  [
    "Strategic Partner",
    "₦100 million",
    "5–10 years",
    "Equity and co-ownership",
    "Equity in selected subsidiaries or infrastructure can include dividends, capital appreciation and board observer options. The agreement defines the rights.",
  ],
];
export const guide = `<section class="guide"><h1>Investor guide</h1><p>Invest in African creativity and earn rewards. Gemedip offers private placements starting at ₦25,000. You can fund a specific project directly without pooling your money. <a href="/diaspora/"><u>Investing from abroad?</u></a></p>
<h2 id="tiers">Choose your tier</h2><p>Ask which tiers are available for your chosen block. All rates are targets and capital is at risk.</p>
<div class="tierlist">${tiers.map(([name, min, term, rate, body]) => `<article><h3>${name}</h3><p>From ${min} · ${term}</p><strong>${rate}</strong><p>${body}</p></article>`).join("")}</div>
<h2>How your placement works</h2><p>Space, Gear and Project currently target 30% for the agreed term. For individual productions, check the project agreement for the exact term and payment dates.</p><p>Selected investors may receive returns upfront. You can also agree to receive creative services instead of cash. You cannot withdraw principal before maturity.</p><p>Some placements are secured by physical assets such as production equipment. If the project fails, those assets may be sold under the agreement. Sale proceeds may not cover the full investment.</p><h2>Six creative sectors</h2>${sectors.map(([name, p]) => `<details><summary>${name}</summary><p>${p}</p></details>`).join("")}
<h2>What you receive</h2><ol><li>A signed certificate recording your amount, block, tier and agreed return terms.</li><li>Monthly production and revenue reports.</li><li>Open days to visit the studios, inspect equipment and meet the teams.</li><li>Priority access to new rounds before wider announcements.</li></ol>
<h2>How to get started</h2><p>Contact the team to discuss eligibility. Select a block and tier, review the proposal and sign the agreement before transferring funds. Confirm payment details independently and retain your certificate.</p><p>Gemedip estimates 48 hours for Ad Block and Medium-Term processing. Growth and Strategic placements typically take 7–14 days for confidentiality agreements, asset checks, due diligence and legal review.</p>
<a class="accent" href="/opportunities/">See funding rounds →</a>
<p>Private placement information only. This is not a public offer or a binding agreement. Payments depend on operating performance. Past results do not guarantee future returns. Seek independent financial advice.</p></section>`;
