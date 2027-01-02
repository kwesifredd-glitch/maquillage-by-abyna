/**
 * Writes the gallery, structured data and sitemap into the HTML so search
 * engines see them without running JavaScript. Run after editing content.js:
 *   npm run build:seo
 */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, ".."), BASE = "https://maquillagebyabyna.com";
const read = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const write = (f, s) => fs.writeFileSync(path.join(ROOT, f), s);
const C = vm.runInNewContext(read("assets/js/content.js") + ";SITE_CONFIG");
const esc = s => s.replace(/&(?!\w+;)/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const abs = p => `${BASE}/${p}`;
const UPLOADED = "2026-10-01T12:00:00+00:00"; // the reels' first commit

const alt = i => esc(`${i.title}: ${i.categoryLabel} makeup by Maquillage by Abyna, Accra`);
const img = i => `<img src="${i.thumbnail}" alt="${alt(i)}" loading="lazy" width="600" height="750">`;
// Same markup main.js renders, so nothing shifts when it takes over
const card = (i, n) => `<article class="gallery-card" data-index="${n}">${img(i)}<div class="gallery-card-overlay"><span class="gallery-card-tag">${esc(i.tag || i.categoryLabel)}</span><h3 class="gallery-card-title">${esc(i.title)}</h3></div></article>`;
const linkCard = cat => i => `<a class="gallery-card" href="portfolio.html#${cat}">${img(i)}<div class="gallery-card-overlay"><span class="gallery-card-tag">${esc(i.tag || i.categoryLabel)}</span><h3 class="gallery-card-title">${esc(i.title)}</h3></div></a>`;
const fill = (s, cards, label = "") => {
  const re = new RegExp(`<!-- gallery:${label}start -->[\\s\\S]*?<!-- gallery:end -->`);
  if (!re.test(s)) throw new Error(`gallery marker missing (${label})`);
  return s.replace(re, () => `<!-- gallery:${label}start -->\n        ${cards.join("\n        ")}\n        <!-- gallery:end -->`);
};
const schema = (s, graph) => {
  s = s.replace(/  <script type="application\/ld\+json">[\s\S]*?<\/script>\n/g, "");
  const block = `  <script type="application/ld+json">\n${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 1).replace(/</g, "\\u003c")}\n  </script>\n`;
  return s.replace('  <link rel="stylesheet" href="assets/css/style.css', () => block + '  <link rel="stylesheet" href="assets/css/style.css');
};
const crumb = (name, f) => ({ "@type": "BreadcrumbList", itemListElement: [
  { "@type": "ListItem", position: 1, name: "Home", item: BASE + "/" },
  { "@type": "ListItem", position: 2, name, item: abs(f) }] });
const biz = { "@id": BASE + "/#business" };
const offers = list => list.map(([name, price]) => ({ "@type": "Offer", name, price: String(price), priceCurrency: "GHS" }));
const ghs = t => Number(t.replace(/\D/g, ""));
const packages = C.rates.map(r => [r.title, ghs(r.priceGHS)]);

const business = { "@type": "BeautySalon", ...biz, name: "Maquillage by Abyna",
  description: "Bridal, traditional, editorial and event makeup artist based in Accra, Ghana. On-location service across Ghana and worldwide.",
  url: BASE + "/", image: [abs("assets/images/share/maquillage-by-abyna-2.jpg")], logo: abs("assets/images/brand/logo-black.png"),
  telephone: "+233244246095", email: C.brand.email, priceRange: "GHC 700 – GHC 15,000", currenciesAccepted: "GHS",
  paymentAccepted: "Bank transfer, MTN Mobile Money",
  address: { "@type": "PostalAddress", addressLocality: "Accra", addressRegion: "Greater Accra", addressCountry: "GH" },
  areaServed: ["Accra", "Tema", "Aburi", "Kumasi", "Takoradi"].map(name => ({ "@type": "City", name })),
  founder: { "@id": BASE + "/about.html#abena" }, sameAs: [C.brand.instagramUrl, C.brand.tiktokUrl],
  makesOffer: offers(packages) };
const person = { "@type": "Person", "@id": BASE + "/about.html#abena", name: C.brand.artist, jobTitle: "Founder & Lead Makeup Artist",
  image: abs("assets/images/brand/abena-owner.jpg"), worksFor: biz, sameAs: [C.brand.instagramUrl] };
const service = (f, name, list) => ({ "@type": "Service", name, serviceType: name, url: abs(f), provider: biz,
  areaServed: { "@type": "City", name: "Accra" }, hasOfferCatalog: { "@type": "OfferCatalog", name, itemListElement: offers(list) } });

const by = c => C.portfolio.filter(i => i.category === c);
const edit = (f, graph, gallery) => {
  let s = read(f);
  if (gallery) s = gallery(s);
  write(f, schema(s, graph));
};

edit("index.html", [business, person, { "@type": "WebSite", "@id": BASE + "/#website", url: BASE + "/", name: "Maquillage by Abyna", publisher: biz }],
  s => fill(s, C.portfolio.slice(0, 6).map(card)));
edit("about.html", [{ "@type": "AboutPage", url: abs("about.html"), mainEntity: { "@id": person["@id"] } }, person, crumb("About", "about.html")]);
edit("rates.html", [service("rates.html", "Bridal makeup", packages), crumb("Rates", "rates.html")]);
edit("contact.html", [{ "@type": "ContactPage", url: abs("contact.html"), about: biz }, crumb("Contact", "contact.html")]);
edit("portfolio.html", [crumb("Portfolio", "portfolio.html"),
  { "@type": "ImageGallery", name: "Maquillage by Abyna portfolio", url: abs("portfolio.html"),
    image: C.portfolio.map(i => ({ "@type": "ImageObject", contentUrl: abs(i.image), thumbnailUrl: abs(i.thumbnail), name: i.title })) },
  ...C.videos.map(v => ({ "@type": "VideoObject", name: v.title, description: v.caption, thumbnailUrl: abs(v.poster), contentUrl: abs(v.videoSrc), uploadDate: UPLOADED, publisher: biz }))],
  s => fill(s, C.portfolio.map(card)));

const text = h => h.replace(/<li>/g, " • ").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
const faqs = [...read("faqs.html").matchAll(/faq-question">([\s\S]*?)<\/span>[\s\S]*?<div class="faq-answer">([\s\S]*?)\n          <\/div>/g)];
edit("faqs.html", [{ "@type": "FAQPage", mainEntity: faqs.map(m => ({ "@type": "Question", name: text(m[1]), acceptedAnswer: { "@type": "Answer", text: text(m[2]) } })) }, crumb("FAQs", "faqs.html")]);

// Service pages: prices come from the rows on the page itself
const services = [
  ["traditional-wedding-makeup.html", "Traditional wedding makeup", "Traditional Weddings", "traditional"],
  ["white-wedding-makeup.html", "White wedding makeup", "White Weddings", "white-wedding"],
  ["event-makeup.html", "Event and photoshoot makeup", "Events & Shoots", "editorial"]];
for (const [f, name, label, cat] of services) {
  const list = [...read(f).matchAll(/alacarte-name">([^<]*)<[\s\S]*?alacarte-price">GHC ([\d,]+)/g)].map(m => [text(m[1]), ghs(m[2])]);
  edit(f, [service(f, name, list), crumb(label, f)], s => fill(s, by(cat).slice(0, 6).map(linkCard(cat)), cat + ":"));
}

edit("training.html", [{ "@type": "Course", name: "5 Brushes and a Beauty Blender Makeup Class", url: abs("training.html"),
  description: "A two-day, hands-on makeup class at Wydshot Studio, Accra, taught by Abena Egyirwah Arthur of Maquillage by Abyna, with photography and videography taught by Phloshop. For working people, students, and makeup artists who want to upgrade their skills and learn content creation.",
  provider: biz, image: abs("assets/images/training/class-look.jpg"),
  offers: [["Early bird", 2800], ["Late registration", 3000]].map(([name, price]) => ({ "@type": "Offer", name, priceCurrency: "GHS", price, category: "Paid", url: abs("training.html#join") })),
  hasCourseInstance: { "@type": "CourseInstance", courseMode: "Onsite", startDate: "2027-01-30T11:30:00+00:00", endDate: "2027-01-31T16:00:00+00:00",
    location: { "@type": "Place", name: "Wydshot Studio", address: { "@type": "PostalAddress", streetAddress: "97 Olusegun Obasanjo Way", addressLocality: "Accra", addressCountry: "GH" } } } }, crumb("Training", "training.html")]);

// Sitemap, with the portfolio photos listed for Google Images
const today = new Date().toISOString().slice(0, 10);
const pages = ["", "rates.html", ...services.map(x => x[0]), "portfolio.html", "training.html", "about.html", "faqs.html", "contact.html"];
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n` +
  pages.map(p => `  <url><loc>${abs(p)}</loc><lastmod>${today}</lastmod>` +
    (p === "portfolio.html" ? C.portfolio.map(i => `\n    <image:image><image:loc>${abs(i.image)}</image:loc></image:image>`).join("") : "") + `</url>`).join("\n") + "\n</urlset>\n");
console.log(`gallery ${C.portfolio.length}, videos ${C.videos.length}, faqs ${faqs.length}, sitemap ${pages.length} pages`);
