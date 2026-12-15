import { offers } from "./offers.js";

// Music enquiries go directly to the team until a round is listed.
const sectors = [
  ["Music", null, "Ask our team about funding new recordings and album releases.",
    '<circle cx="47" cy="54" r="38"/><circle cx="47" cy="54" r="14"/><circle cx="47" cy="54" r="2"/><path d="M17 53q2-21 23-28M24 53q1-14 16-21M76 58Q73 76 54 83"/><path fill="white" d="M70 39V14l26-7v26q-2 9-12 7c-7-5 2-12 8-10V16l-18 5v19q-4 11-14 6-4-8 10-7Z"/>'],
  ["Film", "film-series", "Fund films and series for cinemas and streaming platforms.",
    '<path d="M11 41h79v46H11zM12 41 7 26 82 5l4 15zM12 55h77M22 40l11 15m9-15 11 15m9-15 11 15M22 37l7-17m13 11 7-16m14 11 7-17M22 67h54M22 77h29"/>'],
  ["Content", "content-spaces", "Invest in sets for video creators and brand campaigns.",
    '<rect x="7" y="19" width="86" height="60" rx="9"/><path d="M42 32v26l22-13zM17 68h13m9 0h43M72 11l4-7m5 9 9-6"/><circle cx="34" cy="68" r="4"/>'],
  ["Equipment", "audiovisual-equipment", "Help crews rent cameras, lights and sound equipment.",
    '<path d="M9 39q0-6 6-6h13l7-13h27l7 13h16q6 0 6 6v37q0 6-6 6H15q-6 0-6-6zM16 32v-6h11v6M76 20l6-9m0 15 11-4"/><circle cx="50" cy="56" r="20"/><path d="M37 55q2-10 12-12M75 43h7"/>'],
  ["Podcasts", "podcast-studios", "Fund recording booths and studios for podcast teams.",
    '<rect x="33" y="7" width="34" height="55" rx="17"/><path d="M23 39v6a27 27 0 0 0 54 0v-6M50 73v17M33 90h34M34 26h9m-9 9h9m-9 9h9M57 26h9m-9 9h9m-9 9h9M14 31l-7-6m6 18H4m82-12 7-6m-6 18h9"/>'],
  ["Events", "event-spaces", "Invest in venues for live shows, conferences and broadcasts.",
    '<path d="M7 12h86v74H7zM8 55Q36 43 37 13q14 16 26 0 2 30 29 42M8 58q18 4 18 28M92 58Q74 62 74 86M19 14q0 18-10 26m72-26q0 18 10 26M26 76h48M50 75V54m-7 0h14"/><circle cx="50" cy="48" r="5"/>'],
  ["Creative Spaces", "spaces", "Fund flexible studios, sets and rooms for creative teams.",
    '<path d="M10 29 50 9l40 20v48L50 94 10 77zM10 29l40 19 40-19M50 48v46M21 71V47l17 8v24M62 57l17-7v15l-17 7z"/>'],
];

function sectorUrl(slug) {
  if (slug === "spaces") return "/opportunities/#Spaces";
  return slug ? "/opportunities/" + slug + "/" : "mailto:invest@gemedip.com.ng?subject=Music%20investment%20enquiry";
}
export const sectorLinks = sectors.map(([name,slug]) =>
  `<a href="${sectorUrl(slug)}">${name === "Film" ? "Film &amp; Series" : name}${slug ? "" : " (email)"}</a>`).join("");
export const sectorList = `<section id="sectors" aria-labelledby="sector-title">
  <h2 id="sector-title">Invest in</h2>
  <ul role="list">${sectors.map(([name, slug, description, drawing]) => {
    if (slug && slug !== "spaces" && !offers.some(offer => offer.slug === slug)) throw Error("Missing offer " + slug);
    const url = sectorUrl(slug);
    const key = name.replaceAll(" ", "-");
    return `<li><a class="sector" href="${url}" aria-labelledby="sector-title title-${key}" aria-describedby="info-${key}">
      <svg aria-hidden="true" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${drawing}</svg>
      <span id="title-${key}">${name}</span>
      <small id="info-${key}">${description}</small>
      <b aria-hidden="true"></b>
    </a></li>`;
  }).join("")}</ul>
</section>`;
