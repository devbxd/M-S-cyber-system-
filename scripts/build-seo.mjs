// SEO build: turns js/data.js into crawlable static HTML.
// Run after editing projects or services:  node scripts/build-seo.mjs
// Generates: work/<slug>.html, services/<slug>.html, prerendered lists in index.html
// and work.html, fresh <head> tags with JSON-LD, sitemap.xml, robots.txt, llms.txt, _redirects.
// Contact on generated pages: WhatsApp + the contact section of the home page.
import fs from "node:fs";
import vm from "node:vm";

const SITE = "https://mscybersystem.site";
const BRAND = "M&S Cyber Systems";
const OWNER = "Boudy Hajj";
const WHATSAPP = "+961 71 335 614";
const WA_LINK = "https://wa.me/96171335614";
const TODAY = new Date().toISOString().slice(0, 10);

const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync("js/data.js", "utf8"), ctx);
const P = ctx.window.PROJECTS;
const TIERS = ctx.window.TIERS;

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const host = (u) => u.replace(/^https?:\/\//, "").replace(/\/$/, "");
const ARROW = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
const LOGO = '<svg viewBox="0 0 512 512" fill="none" stroke="#fff" stroke-width="30" stroke-linecap="round"><path d="M256 161c-95 0-95 105-60 175M256 191c-65 0-65 80-35 135M256 221c-35 0-35 55-12 90M256 161c95 0 95 105 60 175M256 191c65 0 65 80 35 135"/></svg>';
const IMG = "/assets/work/";

// ---------------------------------------------------------------- services
const SERVICES = [
  {
    slug: "management-systems",
    name: "Management systems",
    title: "Custom Management Systems in Lebanon & Kuwait",
    h1: "Custom management systems for businesses in Lebanon and Kuwait",
    desc: "Invoicing, operations, logistics, staff and client systems built around how your team works. Web, desktop and phone, in English and Arabic.",
    intro: [
      "A management system is the software your team uses every day behind the counter: quotes and invoices, bookings, stock, staff, clients and reports. Off-the-shelf tools rarely fit the way a business in Lebanon or Kuwait actually works, with two currencies, two languages and its own way of doing things.",
      "I design and build these systems from the database to the last screen, then host and maintain them after launch. Six travel agencies run their whole business on M&S Agency Invoicing every day, and Middle East Airlines is evaluating a crew transport system built the same way.",
    ],
    points: [
      "Invoicing, quotes, receipts, credit notes and statements, in KWD and USD",
      "Operations: bookings, trips, visas, staff, rooms, buses, logistics",
      "Each company gets its own private space, branding and numbering",
      "Works in the browser, as a Windows desktop app and on the phone",
      "English and Arabic interfaces",
      "Reports by period, exports to Excel",
    ],
    related: (p) => p.tier === 1,
    faq: [
      ["Can the system be adapted to how my company already works?", "Yes. Each system is built around your team's real process, then adjusted after the first weeks of use."],
      ["Does it work in Arabic and with more than one currency?", "Yes. Systems are delivered in English and Arabic, and invoices, payments and reports can be handled in KWD and USD."],
      ["Who hosts it and what happens after launch?", "M&S Cyber Systems hosts the system, takes backups, monitors it and keeps maintaining it after launch."],
    ],
  },
  {
    slug: "online-stores",
    name: "Online stores",
    title: "Online Stores with Their Own Dashboard in Lebanon",
    h1: "Online stores with their own dashboard",
    desc: "E-commerce websites that the owner runs alone: products, stock, orders, delivery and WhatsApp in one dashboard. Built for shops in Lebanon.",
    intro: [
      "An online store is only half the job. The other half is the dashboard behind it: adding products, following stock, confirming orders, preparing deliveries and answering customers on WhatsApp.",
      "Every store I build comes with its own dashboard, so the owner runs the shop without calling a developer. Fashion, eyewear, beauty, fine spirits and ready-to-wear brands in Lebanon already sell this way, and Poudre Beauty moved more than 3,300 products from WordPress and WooCommerce to a single system that also runs its shop's point of sale.",
    ],
    points: [
      "A fast store designed for the brand, on phone and desktop",
      "Dashboard for products, categories, stock and prices",
      "Orders, cash on delivery and delivery follow-up",
      "WhatsApp contact built in",
      "Optional point of sale sharing the same stock as the website",
      "Migration from WordPress / WooCommerce",
    ],
    related: (p) => p.tier === 2 || p.slug === "poudre",
    faq: [
      ["Can I manage the store myself?", "Yes. Every store has a dashboard to add products, change prices, follow stock and handle orders without technical knowledge."],
      ["Can you move my existing WooCommerce store?", "Yes. Products, categories and order history can be migrated, as was done for Poudre Beauty's 3,300+ products."],
      ["Does it support cash on delivery and WhatsApp orders?", "Yes. Cash on delivery and WhatsApp contact are standard on stores built for Lebanon."],
    ],
  },
  {
    slug: "ai-integration",
    name: "AI integration",
    title: "AI for Businesses in Lebanon: Assistants & Automation",
    h1: "AI integration for businesses",
    desc: "AI assistants that know your numbers, route planning, document reading and promo videos, built into the software your team already uses.",
    intro: [
      "AI is useful when it sits inside the tools a team already uses and works on the company's own data. That is how I add it: as a feature of the system, not as a separate chatbot.",
      "In M&S Agency Invoicing, the M&S AI assistant answers questions about unpaid invoices, the month's revenue or upcoming passport expiries, and makes ready-to-post promo videos in Arabic or English. In the MEA crew transport system, an AI planner groups crew who live close to each other, cutting the distance driven.",
    ],
    points: [
      "Assistants that answer questions about your own business data",
      "Route and schedule planning",
      "Reading documents and filling the system automatically",
      "Promo videos with voice-over and captions, in Arabic or English",
      "The AI only reads the account's data and never changes it on its own",
    ],
    related: (p) => /\bAI\b/.test(JSON.stringify(p)),
    faq: [
      ["Does the AI see other companies' data?", "No. The assistant only sees the data of the account it runs in."],
      ["Can AI be added to a system I already have?", "Often yes, when the system can share its data through an API. The first step is to look at what the system already exposes."],
    ],
  },
  {
    slug: "security-hosting",
    name: "Security & hosting",
    title: "Security, Hosting & Maintenance for Business Software",
    h1: "Security, hosting and maintenance",
    desc: "Private accounts, backups, monitoring and maintenance after launch, from a founder trained in cybersecurity. For businesses in Lebanon and Kuwait.",
    intro: [
      "A system is only as good as the day it stops working. Every project I deliver is hosted, backed up and monitored, and I stay on after launch to fix, update and improve it.",
      "Security comes first in how systems are built: private accounts for each staff member, access by role, anti-fraud QR codes on invoices, and client data never shown in public screenshots.",
    ],
    points: [
      "Hosting and domain setup",
      "Daily backups and monitoring",
      "Private accounts and permissions by role",
      "Anti-fraud QR codes on invoices",
      "Updates and maintenance after launch",
    ],
    related: (p) => p.tier === 1,
    faq: [
      ["Do you maintain the system after launch?", "Yes. Hosting, backups, monitoring and fixes continue after launch."],
      ["What is your security background?", "Boudy Hajj holds a diploma in cybersecurity and web design and builds every system with private accounts, roles and backups from day one."],
    ],
  },
  {
    slug: "video-motion-design",
    name: "Video & motion design",
    title: "Promo Films & Motion Design in Lebanon & Kuwait",
    h1: "Promo films and motion design for businesses in Lebanon and Kuwait",
    desc: "Advertising films, motion design and 3D animation for your brand: story, editing, titles, sound design and versions for your website and social media.",
    intro: [
      "A good film says who you are in a minute. I write the story with you, then handle the editing, motion design, 3D animation, titles and sound until the film is ready to publish.",
      "The film below was made for White Sky Travel and M&S Travel Agency, a family business with offices in Lebanon, Kuwait and Sydney. It mixes selected stock footage with a 3D globe, animated routes and sound design.",
    ],
    points: [
      "Story and storyboard, approved by you before production",
      "Editing, colour and animated titles",
      "Motion design and 3D animation",
      "Sound design and properly licensed music",
      "Your logos, colours and contact details",
      "Files ready for your website and social media",
    ],
    film: true,
    related: (p) => p.slug === "white-sky",
    faq: [
      ["Do I need to film anything myself?", "No. A film can be built from licensed stock footage, 3D and motion design. If you have your own photos or footage, they can be used too."],
      ["Can the film go on my website?", "Yes. I can prepare a light version for the top of your website, with the full film one click away."],
      ["How do we start?", "Tell me what you want people to remember. You get a written story first, and production starts once you approve it."],
    ],
  },
];

const FILM_CREDIT = 'Film for White Sky Travel and M&amp;S Travel Agency, 1 min 29. Music: “Clear Skies” by <a href="https://www.scottbuckley.com.au" target="_blank" rel="noopener">Scott Buckley</a>, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>, edited.';

const HOME_FAQ = [
  ["What does M&S Cyber Systems build?", "Management systems (invoicing, operations, logistics), online stores with their own dashboard, AI features, secure hosting, promo films and motion design, for businesses in Lebanon and Kuwait."],
  ["Where is M&S Cyber Systems based?", "In Beirut, Lebanon. Clients are in Lebanon and Kuwait, and systems handle both KWD and USD."],
  ["Are the systems available in Arabic?", "Yes. Every system is delivered in English and Arabic."],
  ["Who is behind M&S Cyber Systems?", "Boudy Hajj, founder and CEO, trained in cybersecurity and web design. He designs, builds and maintains every system."],
  ["How do I start a project?", `Send a message on WhatsApp at ${WHATSAPP} with what your team needs, or use the contact options below. Answers usually come the same day.`],
];

// ---------------------------------------------------------------- building blocks
const ORG = {
  "@type": "ProfessionalService",
  "@id": `${SITE}/#org`,
  name: BRAND,
  url: SITE + "/",
  logo: `${SITE}/assets/mark.svg`,
  image: `${SITE}/assets/work/dash-msia.jpg`,
  description: "Management systems, online stores with dashboards, AI integration, secure hosting, promo films and motion design for businesses in Lebanon and Kuwait.",
  telephone: WHATSAPP.replace(/\s/g, ""),
  founder: { "@id": `${SITE}/#owner` },
  address: { "@type": "PostalAddress", addressLocality: "Beirut", addressCountry: "LB" },
  areaServed: [{ "@type": "Country", name: "Lebanon" }, { "@type": "Country", name: "Kuwait" }],
  knowsLanguage: ["en", "ar"],
  makesOffer: SERVICES.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, url: `${SITE}/services/${s.slug}` } })),
};
const PERSON = {
  "@type": "Person",
  "@id": `${SITE}/#owner`,
  name: OWNER,
  jobTitle: "Founder & CEO",
  worksFor: { "@id": `${SITE}/#org` },
  url: SITE + "/",
  knowsAbout: ["Management systems", "E-commerce", "Web development", "Cybersecurity", "AI integration", "Motion design"],
};

function head({ title, desc, path, image = "/assets/work/dash-msia.jpg", type = "website", ld = [] }) {
  const url = SITE + path;
  const graph = { "@context": "https://schema.org", "@graph": ld };
  return `<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="${esc(BRAND)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}${image}">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${SITE}${image}">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="/assets/mark.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400..600;1,6..72,400..500&family=IBM+Plex+Sans:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/style.css">
<script type="application/ld+json">${JSON.stringify(graph)}</script>
</head>`;
}

const filmPlayer = (label, credit) => `<figure class="film" data-film>
      <div class="film-frame">
        <video muted loop playsinline preload="none" poster="/assets/film/film-loop.jpg" data-loop="/assets/film/film-loop.mp4" data-full="/assets/film/film.mp4"></video>
        <button type="button" class="film-play"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z"/></svg><span>${esc(label)}</span></button>
        <button type="button" class="film-pause" aria-label="Pause"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path class="i-pause" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/><path class="i-play" d="M8 5v14l11-7z"/></svg></button>
      </div>
      <figcaption>${credit}</figcaption>
    </figure>`;
const crumbs = (items) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + path })),
});
const faqLd = (faq) => ({
  "@type": "FAQPage",
  mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});

const NAV = `<nav class="nav">
  <div class="container nav-in">
    <a href="/" class="brand">
      <span class="brand-logo">${LOGO}</span>
      <span>Boudy Hajj<small>M&amp;S Cyber Systems</small></span>
    </a>
    <div class="nav-links">
      <a href="/work">Work</a>
      <a href="/#services">Services</a>
      <a href="/#about">About</a>
      <a class="btn sm" href="/#contact">Contact</a>
    </div>
  </div>
</nav>`;

const FOOTER = `<footer class="footer">
  <div class="container footer-in">
    <span>© ${new Date().getFullYear()} M&amp;S Cyber Systems · Beirut, Lebanon</span>
    <span>${SERVICES.map((s) => `<a href="/services/${s.slug}">${esc(s.name)}</a>`).join(" · ")}</span>
    <span><a href="${WA_LINK}" target="_blank" rel="noopener">WhatsApp</a> · <a href="/#contact">Contact</a></span>
  </div>
</footer>`;

const SCRIPTS = `<script src="/js/main.js"></script>
<script src="/js/track.js" defer></script>`;

const page = (h, body) => `<!doctype html>
<html lang="en">
${h}
<body>

${NAV}

${body}

${FOOTER}

${SCRIPTS}
</body>
</html>
`;

const tags = (list) => `<div class="tags">${list.map((s) => `<span class="tag">${esc(s)}</span>`).join("")}</div>`;

function frame(shot, p, cls = "", lazy = true) {
  const dims = shot.kind === "mobile" ? 'width="780" height="1688"' : 'width="1440" height="900"';
  const img = `<img src="${IMG}${shot.src}.jpg" alt="${esc(p.name)} — ${esc(shot.cap)}"${lazy ? ' loading="lazy"' : ""} ${dims}>`;
  const blur = shot.blur ? " blurred" : "";
  if (shot.kind === "mobile") return `<div class="scr phone${blur} ${cls}">${img}</div>`;
  const addr = p.url ? host(p.url) : p.name.toLowerCase().replace(/\s+/g, "") + " · private";
  return `<div class="scr${blur} ${cls}"><div class="scr-bar"><i></i><i></i><i></i><span>${esc(addr)}</span></div>${img}</div>`;
}

function card(p) {
  const cover = p.shots.find((s) => s.src === p.cover) || p.shots[0];
  return `<a class="card rv" href="/work/${p.slug}" style="--c:${p.color}">
            <div class="card-media"><img src="${IMG}${cover.src}.jpg" alt="${esc(p.name)}" loading="lazy" width="1440" height="900"></div>
            <div class="card-body">
              <div class="card-top"><h3>${esc(p.name)}</h3><span class="sector">${esc(p.sector)}</span></div>
              <p>${esc(p.line)}</p>
              <span class="card-more">View project ${ARROW}</span>
            </div>
          </a>`;
}

const ctaBlock = (heading) => `<div class="cta">
      <div><h2>${esc(heading)}</h2><p>Tell me what your team needs. I usually answer the same day.</p></div>
      <div class="cta-actions">
        <a class="btn" href="${WA_LINK}" target="_blank" rel="noopener">WhatsApp ${WHATSAPP}</a>
        <a class="btn ghost" href="/#contact">All contact options</a>
      </div>
    </div>`;

// ---------------------------------------------------------------- project pages
fs.mkdirSync("work", { recursive: true });
P.forEach((p, i) => {
  const next = P[(i + 1) % P.length];
  const desk = p.shots.filter((s) => s.kind === "desktop");
  const mob = p.shots.filter((s) => s.kind === "mobile");
  const fig = (s, k) => `<figure class="rv">${frame(s, p, "", k > 0)}<figcaption>${esc(s.cap)}${s.blur ? " · client data blurred" : ""}</figcaption></figure>`;
  const rows = [];
  if (desk[0]) rows.push(`<div class="gal-row">${fig(desk[0], 0)}</div>`);
  for (let k = 1; k < desk.length; k += 2)
    rows.push(desk[k + 1] ? `<div class="gal-row pair">${fig(desk[k], k)}${fig(desk[k + 1], k)}</div>` : `<div class="gal-row">${fig(desk[k], k)}</div>`);
  if (mob.length) rows.push(`<div class="gal-row phones">${mob.map((s) => fig(s, 1)).join("")}</div>`);
  const cover = p.shots.find((s) => s.src === p.cover) || p.shots[0];
  const services = SERVICES.filter((s) => s.related(p));

  const title = `${p.name} — ${p.sector} | ${BRAND}`;
  const desc = `${p.line} ${p.client}. Built by ${OWNER}, ${BRAND}.`.slice(0, 300);
  const ld = [
    ORG,
    PERSON,
    {
      "@type": "CreativeWork",
      "@id": `${SITE}/work/${p.slug}#work`,
      name: p.name,
      headline: p.line,
      description: p.intro,
      creator: { "@id": `${SITE}/#owner` },
      publisher: { "@id": `${SITE}/#org` },
      image: `${SITE}${IMG}${cover.src}.jpg`,
      keywords: [p.sector, ...p.stack].join(", "),
      ...(p.url ? { sameAs: p.url } : {}),
    },
    crumbs([["Home", "/"], ["Work", "/work"], [p.name, `/work/${p.slug}`]]),
  ];

  const body = `<main>
      <div class="container">
        <header class="proj-head">
          <a href="/work" class="back">← All work</a>
          <h1>${esc(p.name)}</h1>
          <p class="lede">${esc(p.line)}</p>
          <div class="meta">
            <div><span class="eyebrow">Client</span><p>${esc(p.client)}</p></div>
            <div><span class="eyebrow">Sector</span><p>${esc(p.sector)}</p></div>
            <div><span class="eyebrow">Status</span><p>${esc(p.status)}</p></div>
            <div><span class="eyebrow">Live</span><p>${p.url ? `<a class="link" href="${p.url}" target="_blank" rel="noopener">${esc(host(p.url))} ↗</a>` : "Private system"}</p></div>
          </div>
        </header>
        <section class="proj-body">
          <div><h2>Overview</h2><p class="intro">${esc(p.intro)}</p><div style="margin-top:24px">${tags(p.stack)}</div></div>
          <div><h2>What it does</h2><ul class="checks">${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>${
            services.length
              ? `<p class="muted" style="margin-top:20px">Service: ${services.map((s) => `<a class="link" href="/services/${s.slug}">${esc(s.name)}</a>`).join(" · ")}</p>`
              : ""
          }</div>
        </section>
        <section class="gallery">${rows.join("")}</section>
        <a class="next" href="/work/${next.slug}">
          <div><span class="eyebrow">Next project</span><h3>${esc(next.name)}</h3></div>
          <span class="btn sm light">View ${ARROW}</span>
        </a>
      </div>
</main>`;
  fs.writeFileSync(`work/${p.slug}.html`, page(head({ title, desc, path: `/work/${p.slug}`, image: IMG + cover.src + ".jpg", type: "article", ld }), body));
});

// ---------------------------------------------------------------- service pages
fs.mkdirSync("services", { recursive: true });
for (const s of SERVICES) {
  const projects = P.filter(s.related);
  const others = SERVICES.filter((x) => x !== s);
  const ld = [
    ORG,
    PERSON,
    {
      "@type": "Service",
      "@id": `${SITE}/services/${s.slug}#service`,
      name: s.name,
      serviceType: s.name,
      description: s.desc,
      provider: { "@id": `${SITE}/#org` },
      areaServed: ORG.areaServed,
    },
    faqLd(s.faq),
    crumbs([["Home", "/"], ["Services", "/#services"], [s.name, `/services/${s.slug}`]]),
  ];
  const body = `<main class="container">
  <header class="page-head">
    <span class="eyebrow">Services · ${esc(s.name)}</span>
    <h1>${esc(s.h1)}</h1>
    ${s.intro.map((t) => `<p>${esc(t)}</p>`).join("\n    ")}
  </header>

  ${s.film ? filmPlayer("Watch with sound", FILM_CREDIT) : ""}

  <section class="proj-body" style="margin-top:8px">
    <div><h2>What's included</h2><ul class="checks">${s.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
    <div><h2>Questions</h2><div class="faq">${s.faq
      .map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`)
      .join("")}</div></div>
  </section>

  ${
    projects.length
      ? `<section class="tier">
    <div class="tier-head"><h2>Projects</h2><span class="muted">${projects.length} built with this service</span></div>
    <div class="grid t2">${projects.map(card).join("")}</div>
  </section>`
      : ""
  }

  <section class="section" style="padding-left:0;padding-right:0">
    ${ctaBlock(`Need ${s.name.toLowerCase()}?`)}
  </section>

  <p class="muted" style="margin:32px 0 64px">Other services: ${others.map((x) => `<a class="link" href="/services/${x.slug}">${esc(x.name)}</a>`).join(" · ")}</p>
</main>`;
  fs.writeFileSync(`services/${s.slug}.html`, page(head({ title: `${s.title} | ${BRAND}`, desc: s.desc, path: `/services/${s.slug}`, ld }), body));
}

// ---------------------------------------------------------------- index.html + work.html
function between(html, start, end, inner) {
  const a = html.indexOf(start), b = html.indexOf(end, a);
  if (a < 0 || b < 0) throw new Error(`markers not found: ${start}`);
  return html.slice(0, a + start.length) + inner + html.slice(b);
}
const replaceHead = (html, h) => html.replace(/<head>[\s\S]*?<\/head>/, h);

let index = fs.readFileSync("index.html", "utf8");
index = replaceHead(
  index,
  head({
    title: `Custom Software, Management Systems & Online Stores in Lebanon | ${BRAND}`,
    desc: "Boudy Hajj and M&S Cyber Systems build management systems, online stores with their own dashboard, AI features and secure hosting for businesses in Lebanon and Kuwait. English and Arabic.",
    path: "/",
    ld: [ORG, PERSON, { "@type": "WebSite", "@id": `${SITE}/#site`, url: SITE + "/", name: BRAND, publisher: { "@id": `${SITE}/#org` } }, faqLd(HOME_FAQ)],
  }),
);
if (!index.includes("<!--gen:featured-->")) index = index.replace("<div data-featured></div>", "<div data-featured><!--gen:featured--><!--/gen:featured--></div>");
index = between(
  index,
  "<!--gen:featured-->",
  "<!--/gen:featured-->",
  P.filter((p) => p.tier === 1)
    .map((p) => {
      const desk = p.shots.filter((s) => s.kind === "desktop");
      const mob = p.shots.filter((s) => s.kind === "mobile");
      const media =
        mob.length >= 3
          ? `<div class="phones">${mob.slice(0, 3).map((s) => frame(s, p)).join("")}</div>`
          : `<div class="stacked">${frame(desk[0], p)}${mob[0] ? frame(mob[0], p, "phone") : desk[1] ? frame(desk[1], p) : ""}</div>`;
      return `<article class="feature rv" style="--c:${p.color}">
        <div class="feature-text">
          <span class="status">${esc(p.status)}</span>
          <h3>${esc(p.name)}</h3>
          <p>${esc(p.line)}</p>
          <ul>${p.features.slice(0, 3).map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
          <div class="row"><a class="btn sm" href="/work/${p.slug}">View project ${ARROW}</a>${p.url ? `<a class="btn sm light" href="${p.url}" target="_blank" rel="noopener">Live site</a>` : ""}</div>
        </div>
        <a class="feature-media" href="/work/${p.slug}" aria-label="${esc(p.name)}">${media}</a>
      </article>`;
    })
    .join(""),
);
for (const s of SERVICES) {
  const plain = s.name.replace("&", "&amp;");
  index = index.replace(`<h4>${plain}</h4>`, `<h4><a href="/services/${s.slug}">${plain}</a></h4>`);
}
if (!index.includes("<!--gen:film-->")) index = index.replace('  <section class="section" style="padding-top:0">', '  <!--gen:film--><!--/gen:film-->\n\n  <section class="section" style="padding-top:0">');
index = between(
  index,
  "<!--gen:film-->",
  "<!--/gen:film-->",
  `<section class="section" id="film" style="padding-top:0">
    <div class="container">
      <div class="head"><div><span class="eyebrow">Video &amp; motion design</span><h2>I make films too</h2></div><p>Promo films, motion design and 3D animation, from the story to the final sound. <a class="link" href="/services/video-motion-design">See the service →</a></p></div>
      ${filmPlayer("Watch with sound", FILM_CREDIT)}
    </div>
  </section>`,
);
const faqHtml = `<section class="section soft" id="faq">
    <div class="container">
      <div class="head"><div><span class="eyebrow">FAQ</span><h2>Questions people ask</h2></div></div>
      <div class="faq">${HOME_FAQ.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>
    </div>
  </section>`;
if (!index.includes("<!--gen:faq-->")) index = index.replace('  <section class="section" id="contact">', '  <!--gen:faq--><!--/gen:faq-->\n\n  <section class="section" id="contact">');
index = between(index, "<!--gen:faq-->", "<!--/gen:faq-->", faqHtml);
index = index.replace(/href="work\.html"/g, 'href="/work"');
fs.writeFileSync("index.html", index);

let work = fs.readFileSync("work.html", "utf8");
work = replaceHead(
  work,
  head({
    title: `Work: Management Systems, Online Stores & Websites | ${BRAND}`,
    desc: `${P.length} systems, online stores and websites built by ${OWNER} and ${BRAND} for companies in Lebanon and Kuwait: travel, aviation, beauty, fashion, eyewear and dental.`,
    path: "/work",
    ld: [
      ORG,
      PERSON,
      { "@type": "CollectionPage", name: "Work", url: `${SITE}/work`, hasPart: P.map((p) => ({ "@type": "CreativeWork", name: p.name, url: `${SITE}/work/${p.slug}` })) },
      crumbs([["Home", "/"], ["Work", "/work"]]),
    ],
  }),
);
if (!work.includes("<!--gen:work-->")) work = work.replace("<div data-work></div>", "<div data-work><!--gen:work--><!--/gen:work--></div>");
work = between(
  work,
  "<!--gen:work-->",
  "<!--/gen:work-->",
  [1, 2, 3]
    .map((t) => {
      const list = P.filter((p) => p.tier === t);
      return `<section class="tier" data-tier="${t}">
        <div class="tier-head"><h2>${esc(TIERS[t].name)}</h2><span class="muted">${list.length} projects · ${esc(TIERS[t].blurb)}</span></div>
        <div class="grid t${t}">${list.map(card).join("")}</div>
      </section>`;
    })
    .join(""),
);
work = work.replace(/href="index\.html/g, 'href="/').replace(/href="work\.html"/g, 'href="/work"');
fs.writeFileSync("work.html", work);

// ---------------------------------------------------------------- sitemap, robots, llms, redirects
const urls = [
  ["/", "1.0"],
  ["/work", "0.9"],
  ...SERVICES.map((s) => [`/services/${s.slug}`, "0.8"]),
  ...P.map((p) => [`/work/${p.slug}`, p.tier === 1 ? "0.8" : "0.6"]),
];
fs.writeFileSync(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([u, pr]) => `  <url><loc>${SITE}${u}</loc><lastmod>${TODAY}</lastmod><priority>${pr}</priority></url>`).join("\n")}
</urlset>
`,
);
fs.writeFileSync(
  "robots.txt",
  `# Everyone welcome, search engines and AI assistants alike.
User-agent: *
Allow: /
Disallow: /.netlify/

Sitemap: ${SITE}/sitemap.xml
`,
);
fs.writeFileSync(
  "llms.txt",
  `# ${BRAND}

> ${BRAND} is a software studio in Beirut, Lebanon, founded and run by ${OWNER}. It builds management systems, online stores with their own dashboard, AI features and secure hosting for businesses in Lebanon and Kuwait. Every system is delivered in English and Arabic.

Contact: WhatsApp ${WHATSAPP} · ${SITE}/#contact

## Services
${SERVICES.map((s) => `- [${s.name}](${SITE}/services/${s.slug}): ${s.desc}`).join("\n")}

## Work
${P.map((p) => `- [${p.name}](${SITE}/work/${p.slug}): ${p.line} Client: ${p.client}. Status: ${p.status}.`).join("\n")}

## Facts
- ${P.length} systems, stores and websites delivered
- 6 travel agencies use M&S Agency Invoicing every day
- 3,300+ products managed in the Poudre Beauty system
- Clients in Lebanon and Kuwait; invoices in KWD and USD
`,
);
fs.writeFileSync(
  "_redirects",
  `# old query-string project links -> clean project pages
/project.html  p=:slug  /work/:slug  301!
/project.html  /work  301!
/index.html  /  301!
`,
);

console.log(`Built ${P.length} project pages, ${SERVICES.length} service pages, sitemap with ${urls.length} URLs.`);

// French and Arabic versions
await import("./build-i18n.mjs");
