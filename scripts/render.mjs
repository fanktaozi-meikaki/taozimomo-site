import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const site = JSON.parse(readFileSync(join(root, "content", "site.json"), "utf8"));

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function lines(parts) {
  return parts.map(esc).join("<br/>");
}

const ICONS = {
  globe: `<circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path>`,
  users: `<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><path d="M16 3.128a4 4 0 0 1 0 7.744"></path><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><circle cx="9" cy="7" r="4"></circle>`,
  trending: `<path d="M16 7h6v6"></path><path d="m22 7-8.5 8.5-5-5L2 17"></path>`,
  award: `<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"></path><circle cx="12" cy="8" r="6"></circle>`,
  chevron: `<path d="m9 18 6-6-6-6"></path>`,
  arrow: `<path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path>`,
  message: `<path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"></path>`,
};

function icon(name, className) {
  const body = ICONS[name];
  if (!body) throw new Error(`Unknown icon: ${name}`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${className}" aria-hidden="true">${body}</svg>`;
}

function logo(size) {
  const box = size === "sm"
    ? "w-8 h-8 bg-red-600 rounded flex items-center justify-center"
    : "w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center";
  const mark = size === "sm"
    ? "text-white font-bold text-sm"
    : "text-white font-bold text-xl";
  const word = size === "sm"
    ? "text-xl font-bold tracking-tighter text-gray-900"
    : "text-2xl font-bold tracking-tighter text-gray-900";
  return `<div class="flex items-center gap-2"><div class="${box}"><span class="${mark}">${esc(site.company.mark)}</span></div><span class="${word}">${esc(site.company.name)}</span></div>`;
}

function nav() {
  const links = site.nav.map((item) => {
    if (item.button) {
      return `<a href="${esc(item.href)}" class="bg-red-600 text-white px-5 py-2.5 rounded-full hover:bg-red-700 transition-all shadow-lg shadow-red-200">${esc(item.label)}</a>`;
    }
    return `<a href="${esc(item.href)}" class="hover:text-red-600 transition-colors">${esc(item.label)}</a>`;
  }).join("");
  return `<nav class="fixed top-0 w-full z-50 bg-[#fafafa]/80 backdrop-blur-md border-b border-gray-100"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="flex justify-between h-20 items-center">${logo("lg")}<div class="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">${links}</div></div></div></nav>`;
}

function hero() {
  const h = site.hero;
  return `<section class="relative h-[85vh] flex items-center overflow-hidden"><div class="absolute inset-0 z-0"><img alt="${esc(h.imageAlt)}" src="${esc(h.image)}" fetchpriority="high" decoding="async" class="absolute inset-0 h-full w-full object-cover brightness-[0.4]"/></div><div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white"><div class="max-w-3xl"><h1 class="text-5xl md:text-7xl font-bold leading-tight mb-6 animate-fade-in">${esc(h.titleLead)}<br/><span class="text-red-500">${esc(h.titleHighlight)}</span>${esc(h.titleRest)}</h1><p class="text-xl md:text-2xl text-gray-200 mb-10 leading-relaxed">${esc(h.body)}</p><div class="flex flex-wrap gap-4"><a href="${esc(h.primary.href)}" class="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full text-lg font-bold transition-all transform hover:scale-105 shadow-xl shadow-red-900/20">${esc(h.primary.label)} ${icon("arrow", "lucide lucide-arrow-right w-5 h-5")}</a><a href="${esc(h.secondary.href)}" class="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full text-lg font-bold transition-all">${esc(h.secondary.label)}</a></div></div></div><div class="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#fafafa] to-transparent"></div></section>`;
}

function mission() {
  const m = site.mission;
  return `<section class="py-32 relative overflow-hidden bg-white"><div class="absolute inset-0 bg-mesh opacity-60"></div><div class="absolute top-0 -left-4 w-72 h-72 bg-red-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div><div class="absolute top-0 -right-4 w-72 h-72 bg-red-50 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div><div class="absolute -bottom-8 left-20 w-72 h-72 bg-gray-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-4000"></div><div class="absolute top-1/4 left-1/3 w-2 h-2 bg-red-400 rounded-full animate-ping opacity-20"></div><div class="absolute bottom-1/4 right-1/3 w-2 h-2 bg-red-400 rounded-full animate-ping opacity-20 animation-delay-2000"></div><div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"><div class="inline-block px-4 py-1.5 bg-red-50 text-red-600 rounded-full text-sm font-black mb-8 tracking-widest animate-float">${esc(m.eyebrow)}</div><h2 class="text-4xl md:text-6xl font-black text-gray-900 mb-10 leading-tight">${esc(m.titleLead)}<br/><span class="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-400">${esc(m.titleHighlight)}</span>${esc(m.titleRest)}</h2><p class="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed font-medium">${lines(m.lines)}</p></div></section>`;
}

function services() {
  const s = site.services;
  const cards = s.items.map((item) => {
    const points = item.points.map((point) => `<li class="flex items-center gap-2">${icon("chevron", "lucide lucide-chevron-right w-4 h-4 text-red-600")} ${esc(point)}</li>`).join("");
    return `<div class="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all group"><div class="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-red-600 transition-colors">${icon(item.icon, "w-8 h-8 text-red-600 group-hover:text-white")}</div><h3 class="text-2xl font-bold mb-4">${esc(item.title)}</h3><p class="text-gray-600 leading-relaxed mb-6">${esc(item.body)}</p><ul class="space-y-3 text-sm text-gray-500">${points}</ul></div>`;
  }).join("");
  return `<section id="${esc(s.id)}" class="py-24 relative overflow-hidden bg-white"><div class="absolute top-0 right-0 w-1/3 h-1/2 bg-red-50/50 rounded-bl-full filter blur-3xl opacity-50 -z-10"></div><div class="absolute bottom-0 left-0 w-1/4 h-1/3 bg-gray-100 rounded-tr-full filter blur-3xl opacity-50 -z-10"></div><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="flex flex-col md:flex-row justify-between items-end mb-16 gap-6"><div><h2 class="text-4xl md:text-5xl font-bold text-gray-900 mb-4">${esc(s.title)}</h2><p class="text-xl text-gray-600">${esc(s.subtitle)}</p></div><div class="h-px flex-grow bg-gray-200 mx-8 hidden md:block"></div></div><div class="grid grid-cols-1 md:grid-cols-3 gap-8">${cards}</div></div></section>`;
}

function stats() {
  const cells = site.stats.map((item) => `<div><p class="text-5xl font-black mb-2">${esc(item.value)}<span class="text-2xl">${esc(item.suffix)}</span></p><p class="text-red-200 font-medium">${esc(item.label)}</p></div>`).join("");
  return `<section class="py-20 bg-red-600"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-white text-center">${cells}</div></div></section>`;
}

function partnership() {
  const p = site.partnership;
  const cards = p.cards.map((card) => {
    const head = `<div class="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center mb-6"><span class="text-white font-black text-lg">${esc(card.number)}</span></div><h3 class="text-xl font-bold mb-4 text-gray-900">${esc(card.title)}</h3>`;
    let body = "";
    if (card.items) {
      const items = card.items.map((item) => `<li class="flex items-start gap-3"><span class="w-2 h-2 bg-red-500 rounded-full mt-2 shrink-0"></span><span>${esc(item)}</span></li>`).join("");
      body = `<ul class="space-y-3 text-gray-600">${items}</ul>`;
    } else {
      body = `<p class="text-gray-600 mb-6 leading-relaxed">${esc(card.body)}</p><a href="${esc(card.button.href)}" class="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full font-bold transition-all">${esc(card.button.label)} ${icon("chevron", "lucide lucide-chevron-right w-4 h-4")}</a>`;
    }
    return `<div class="bg-white border-2 border-gray-100 rounded-3xl p-10 hover:border-red-200 hover:shadow-xl transition-all">${head}${body}</div>`;
  }).join("");
  return `<section class="py-24 relative overflow-hidden bg-gradient-to-b from-white via-red-50/30 to-gray-50"><div class="absolute top-1/2 left-0 w-full h-full bg-mesh opacity-20 -z-10"></div><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-16"><div class="inline-block px-4 py-1 bg-red-50 text-red-600 rounded-full text-sm font-bold mb-6">${esc(p.eyebrow)}</div><h2 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6">${esc(p.title)}</h2><p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">${esc(p.intro)}</p></div><div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">${cards}</div></div></section>`;
}

function achievements() {
  const a = site.achievements;
  const cards = a.items.map((item) => {
    if (item.type === "image") {
      return `<div class="relative h-80 rounded-3xl overflow-hidden shadow-lg group"><img alt="${esc(item.alt)}" src="${esc(item.src)}" loading="lazy" decoding="async" class="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"/><div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-8"><p class="text-white font-bold">${esc(item.caption)}</p></div></div>`;
    }
    if (item.type === "feature") {
      return `<div class="relative h-[400px] md:col-span-2 rounded-3xl overflow-hidden shadow-lg group"><img alt="${esc(item.alt)}" src="${esc(item.src)}" loading="lazy" decoding="async" class="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"/><div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-10"><div class="text-white"><h4 class="text-2xl font-bold mb-2">${esc(item.title)}</h4><p class="text-gray-200">${esc(item.caption)}</p></div></div></div>`;
    }
    if (item.type === "note") {
      return `<div class="bg-red-600 p-10 rounded-3xl flex flex-col justify-center text-white">${icon("award", "lucide lucide-award w-12 h-12 mb-6")}<h4 class="text-2xl font-bold mb-4">${esc(item.title)}</h4><p class="leading-relaxed opacity-90">${esc(item.body)}</p></div>`;
    }
    throw new Error(`Unknown achievement type: ${item.type}`);
  }).join("");
  return `<section id="${esc(a.id)}" class="py-24 bg-gray-50/50 overflow-hidden"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-16"><h2 class="text-4xl font-bold mb-4">${esc(a.title)}</h2><p class="text-xl text-gray-600">${esc(a.subtitle)}</p></div><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">${cards}</div></div></section>`;
}

function about() {
  const a = site.about;
  const rows = a.rows.map((row) => {
    const valueClass = row.balance
      ? "font-medium text-right text-sm text-balance"
      : row.small
        ? "font-medium text-right text-sm"
        : "font-medium text-right";
    return `<div class="border-b border-white/10 pb-4 flex justify-between"><span class="text-gray-400">${esc(row.label)}</span><span class="${valueClass}">${esc(row.value)}</span></div>`;
  }).join("");
  return `<section id="${esc(a.id)}" class="py-24 bg-gray-900 relative overflow-hidden text-white"><div class="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_60%_30%,rgba(220,38,38,0.08),transparent_50%)]"></div><div class="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_at_10%_80%,rgba(220,38,38,0.05),transparent_50%)]"></div><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"><div><h2 class="text-4xl font-bold mb-8">${esc(a.title)}</h2><div class="space-y-6">${rows}</div></div><div class="relative h-[500px] rounded-3xl overflow-hidden"><img alt="${esc(a.imageAlt)}" src="${esc(a.image)}" loading="lazy" decoding="async" class="absolute inset-0 h-full w-full object-cover"/><div class="absolute inset-0 bg-red-600/20 mix-blend-multiply"></div></div></div></div></section>`;
}

function contact() {
  const c = site.contact;
  return `<section id="${esc(c.id)}" class="py-24 bg-red-600"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white"><h2 class="text-4xl md:text-5xl font-bold mb-8">${esc(c.title)}</h2><p class="text-xl mb-12 opacity-90 max-w-2xl mx-auto">${lines(c.lines)}</p><div class="flex flex-col md:flex-row gap-6 justify-center items-center"><a href="mailto:${esc(site.company.email)}" class="inline-flex items-center gap-3 bg-white text-red-600 px-10 py-5 rounded-full text-xl font-bold hover:bg-gray-100 transition-all shadow-2xl">${icon("message", "lucide lucide-message-square w-6 h-6")} ${esc(c.emailLabel)}</a><a href="tel:${esc(site.company.phone)}" class="inline-flex items-center gap-3 bg-red-700/50 border border-white/20 backdrop-blur-sm text-white px-10 py-5 rounded-full text-xl font-bold hover:bg-red-800 transition-all">${esc(c.phoneLabel)}</a></div></div></section>`;
}

function footer() {
  const f = site.footer;
  const address = f.addressLines.map((line) => `<li>${esc(line)}</li>`).join("");
  const links = f.links.map((link) => `<a href="${esc(link.href)}" class="text-sm text-gray-500 hover:text-red-600 transition-colors">${esc(link.label)}</a>`).join("");
  return `<footer class="bg-gray-50 py-16 border-t border-gray-100"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12"><div class="space-y-4">${logo("sm")}<p class="text-gray-500 text-sm leading-relaxed max-w-xs">${esc(f.blurb)}</p></div><div class="space-y-4"><h4 class="font-bold text-gray-900">${esc(f.contactTitle)}</h4><ul class="text-sm text-gray-500 space-y-2">${address}</ul></div><div class="space-y-4"><h4 class="font-bold text-gray-900">${esc(f.linksTitle)}</h4><div class="flex gap-4">${links}</div></div></div><div class="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4"><p class="text-gray-400 text-xs">${esc(site.company.copyright)}</p><div class="text-gray-400 text-xs">${esc(f.registration)}</div></div></div></footer>`;
}

function render() {
  return `<!DOCTYPE html>
<html lang="ja" class="h-full antialiased">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<title>${esc(site.meta.title)}</title>
<meta name="description" content="${esc(site.meta.description)}"/>
<link rel="icon" href="favicon.ico" sizes="256x256" type="image/x-icon"/>
<link rel="preconnect" href="https://fonts.googleapis.com"/>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700;900&amp;display=swap"/>
<link rel="stylesheet" href="assets/styles.css"/>
</head>
<body class="min-h-full flex flex-col">
<div class="flex flex-col min-h-screen bg-[#fafafa]">
${nav()}
<main class="flex-grow pt-20">
${hero()}
${mission()}
${services()}
${stats()}
${partnership()}
${achievements()}
${about()}
${contact()}
</main>
${footer()}
</div>
</body>
</html>
`;
}

const required = [
  site.meta.title,
  site.hero.titleHighlight,
  site.mission.titleHighlight,
  "市場進出支援",
  "KOL/SNSマーケティング",
  "ライブコマース",
  "300",
  "FANCL（ファンケル）",
  "山东柒楼传媒文化有限公司",
  site.company.email,
  site.company.phone,
  site.company.registrationNumber,
  "#about",
  "#services",
  "#achievements",
  "#contact",
  'lang="ja"',
];

const html = render();
for (const text of required) {
  if (!html.includes(text)) {
    throw new Error(`Generated page is missing: ${text}`);
  }
}

const dist = join(root, "dist");
rmSync(dist, { recursive: true, force: true });
mkdirSync(join(dist, "assets"), { recursive: true });
cpSync(join(root, "public"), dist, { recursive: true });
writeFileSync(join(dist, "index.html"), html);
console.log("Wrote dist/index.html");
