#!/usr/bin/env node
/*
 * Minimal static-site build: assembles head + header + page content + footer
 * for every page in PAGES, writing plain static HTML to the project root.
 * No dependencies, no bundler — just string templates.
 */
const fs = require("fs");
const path = require("path");

const PROJECT_DIR = path.join(__dirname, "..");
const OUT_DIR = path.join(PROJECT_DIR, "dist");
const PARTIALS_DIR = path.join(__dirname, "partials");
const PAGES_DIR = path.join(__dirname, "pages");
const SITE_URL = "https://www.lasersteel.com.co";

const NAV_ITEMS = [
  { key: "home", label: "Inicio", href: "" },
  {
    key: "servicios",
    label: "Servicios",
    dropdown: [
      { key: "corte-laser", label: "Corte Láser de Metales", href: "corte-laser/" },
      { key: "plegado-cnc", label: "Plegado CNC", href: "plegado-cnc/" },
      { key: "fabricacion-piezas-metalicas", label: "Fabricación de Piezas Metálicas", href: "fabricacion-piezas-metalicas/" },
      { key: "soluciones-metalmecanicas-integrales", label: "Soluciones Metalmecánicas Integrales", href: "soluciones-metalmecanicas-integrales/" },
    ],
  },
  { key: "materiales", label: "Materiales", href: "materiales/" },
  { key: "venta-acero-inoxidable", label: "Venta de Acero Inoxidable", href: "venta-acero-inoxidable/" },
  { key: "capacidad-instalada", label: "Capacidad", href: "capacidad-instalada/" },
  { key: "industrias", label: "Industrias", href: "industrias/" },
  { key: "proyectos", label: "Proyectos", href: "proyectos/" },
  { key: "nosotros", label: "Nosotros", href: "nosotros/" },
  { key: "contactenos", label: "Contáctenos", href: "contactenos/" },
];

const PAGES = [
  {
    key: "home",
    outDir: "",
    contentFile: "home.html",
    title: "Laser Steel S.A.S. | Corte Láser de Metales y Plegado CNC en Bogotá",
    description:
      "Laser Steel S.A.S.: corte láser de metales con tecnología CNC y plegado CNC para la industria en Bogotá y toda Colombia. Fabricación bajo plano, precisión y cumplimiento.",
  },
  {
    key: "corte-laser",
    outDir: "corte-laser",
    contentFile: "corte-laser.html",
    title: "Corte Láser de Metales con Tecnología CNC | Laser Steel",
    description:
      "Corte láser CNC de acero al carbono, inoxidable, aluminio, galvanizado y latón. Precisión, cortes limpios y fabricación bajo plano para la industria.",
  },
  {
    key: "plegado-cnc",
    outDir: "plegado-cnc",
    contentFile: "plegado-cnc.html",
    title: "Plegado CNC de Metales para Componentes de Alta Precisión | Laser Steel",
    description:
      "Plegado CNC de láminas metálicas con precisión, repetibilidad y calidad para aplicaciones industriales. Fabricación bajo plano.",
  },
  {
    key: "fabricacion-piezas-metalicas",
    outDir: "fabricacion-piezas-metalicas",
    contentFile: "fabricacion-piezas-metalicas.html",
    title: "Fabricación de Piezas Metálicas a Medida | Laser Steel",
    description:
      "Fabricación de piezas metálicas bajo plano combinando corte láser y plegado CNC en un solo proceso. Precisión, acabado y cumplimiento para la industria.",
  },
  {
    key: "soluciones-metalmecanicas-integrales",
    outDir: "soluciones-metalmecanicas-integrales",
    contentFile: "soluciones-metalmecanicas-integrales.html",
    title: "Soluciones Metalmecánicas Integrales | Laser Steel",
    description:
      "Acompañamiento integral desde el análisis del plano hasta la entrega: corte, plegado, ensamble y asesoría técnica para proyectos metalmecánicos completos.",
  },
  {
    key: "venta-acero-inoxidable",
    outDir: "venta-acero-inoxidable",
    contentFile: "venta-acero-inoxidable.html",
    title: "Venta de Acero Inoxidable | Láminas, Rollos y Placas | Laser Steel",
    description:
      "Venta de acero inoxidable AISI 304, 304L, 316, 316L y 430 en láminas completas, por tramos, rollos, placas y flejes. Acabados 2B, BA, satinado, espejo, alfajor y perforado.",
  },
  {
    key: "capacidad-instalada",
    outDir: "capacidad-instalada",
    contentFile: "capacidad-instalada.html",
    title: "Capacidad Instalada | Laser Steel S.A.S.",
    description:
      "Infraestructura, tecnología y capacidad productiva de Laser Steel: cortadoras láser de fibra y dobladoras CNC para proyectos industriales.",
  },
  {
    key: "materiales",
    outDir: "materiales",
    contentFile: "materiales.html",
    title: "Materiales que Procesamos | Laser Steel S.A.S.",
    description:
      "Acero al carbono (CR y HR), acero inoxidable, aluminio, acero galvanizado y latón. Conozca los materiales que procesamos en Laser Steel.",
  },
  {
    key: "industrias",
    outDir: "industrias",
    contentFile: "industrias.html",
    title: "Soluciones para Diferentes Sectores Industriales | Laser Steel",
    description:
      "Manufactura, maquinaria, construcción, arquitectura, energía, minería, petróleo y gas, agroindustria y transporte — soluciones metálicas para cada sector.",
  },
  {
    key: "proyectos",
    outDir: "proyectos",
    contentFile: "proyectos.html",
    title: "Proyectos | Laser Steel S.A.S.",
    description:
      "Conozca proyectos reales desarrollados por Laser Steel: piezas y componentes metálicos fabricados con precisión para la industria.",
  },
  {
    key: "nosotros",
    outDir: "nosotros",
    contentFile: "nosotros.html",
    title: "¿Por Qué Laser Steel? | Un Aliado para la Industria",
    description:
      "Experiencia, compromiso y una forma de trabajar orientada a relaciones de largo plazo. Conozca la historia y los principios de Laser Steel S.A.S.",
  },
  {
    key: "contactenos",
    outDir: "contactenos",
    contentFile: "contactenos.html",
    title: "Solicitar Cotización | Laser Steel S.A.S.",
    description:
      "Envíenos su plano o requerimiento técnico y reciba una cotización ajustada a las necesidades de su proyecto.",
  },
  {
    key: "404",
    outDir: "",
    outFile: "404.html",
    contentFile: "404.html",
    title: "Página no encontrada | Laser Steel S.A.S.",
    description: "La página que buscas no existe o fue movida.",
  },
];

function read(p) {
  return fs.readFileSync(p, "utf8");
}

function buildNav(activeKey) {
  return NAV_ITEMS.map((item) => {
    if (item.dropdown) {
      const isActive = item.dropdown.some((d) => d.key === activeKey);
      const subLinks = item.dropdown
        .map(
          (d) =>
            `<a href="{{ROOT}}${d.href}" class="dropdown-link${d.key === activeKey ? " active" : ""}">${d.label}</a>`
        )
        .join("\n        ");
      return `<div class="nav-item has-dropdown${isActive ? " active" : ""}">
        <span class="nav-toplevel">${item.label}</span>
        <div class="dropdown-menu">
        ${subLinks}
        </div>
      </div>`;
    }
    const href = item.key === "home" ? "/" : `{{ROOT}}${item.href}`;
    return `<a href="${href}" class="${item.key === activeKey ? "active" : ""}">${item.label}</a>`;
  }).join("\n      ");
}

function rootPrefix(outDir) {
  return outDir ? "../" : "";
}

function assemble(page) {
  const head = read(path.join(PARTIALS_DIR, "head.html"));
  const header = read(path.join(PARTIALS_DIR, "header.html"));
  const footer = read(path.join(PARTIALS_DIR, "footer.html"));
  const content = read(path.join(PAGES_DIR, page.contentFile));

  // The 404 page is served by Vercel for any unmatched URL (e.g. old indexed
  // links like /portafolio or /contactenos), often several path segments deep.
  // A relative ROOT would then resolve assets against that broken URL, so this
  // page alone must use an absolute, domain-root-relative prefix.
  const root = page.key === "404" ? "/" : rootPrefix(page.outDir);
  const nav = buildNav(page.key);
  const canonical = `${SITE_URL}/${page.outDir ? page.outDir + "/" : ""}`;
  const robots = page.key === "404" ? '<meta name="robots" content="noindex" />' : "";

  let html = head + header + content + footer;

  html = html
    .split("{{TITLE}}").join(page.title)
    .split("{{DESCRIPTION}}").join(page.description)
    .split("{{NAV_LINKS}}").join(nav)
    .split("{{CANONICAL}}").join(canonical)
    .split("{{ROBOTS}}").join(robots)
    .split("{{ROOT}}").join(root);

  return html;
}

// Personal digital business cards, published at /<slug>/ (QR codes already
// printed point to these exact URLs — do not change the slugs). Each card ships
// its client-provided .vcf, copied verbatim from cards/<slug>/.
const GA_ID = "G-1SZ7FBPXNQ";
const CARDS = [
  {
    slug: "carlos-rubiano",
    name: "Carlos Rubiano",
    firstName: "Carlos",
    role: "Gerente",
    phone: "+573122805617",
    phoneDisplay: "+57 312 280 5617",
    email: "carlosrubiano@lasersteel.com.co",
    vcf: "Carlos_Rubiano_Laser_Steel.vcf",
  },
  {
    slug: "laura-garzon",
    name: "Laura Garzón",
    firstName: "Laura",
    role: "Gerente Comercial",
    phone: "+573176002020",
    phoneDisplay: "+57 317 600 2020",
    email: "lauragarzon@lasersteel.com.co",
    vcf: "Laura_Garzon_Laser_Steel.vcf",
  },
];

function writeCard(card) {
  const waText = `Hola ${card.firstName}, quiero solicitar una cotización con Laser Steel.`;
  const tokens = {
    "{{GA_ID}}": GA_ID,
    "{{SITE_URL}}": SITE_URL,
    "{{URL}}": `${SITE_URL}/${card.slug}/`,
    "{{SLUG}}": card.slug,
    "{{NAME}}": card.name,
    "{{ROLE}}": card.role,
    "{{PHONE}}": card.phone,
    "{{PHONE_DISPLAY}}": card.phoneDisplay,
    "{{EMAIL}}": card.email,
    "{{VCF}}": card.vcf,
    "{{WA_URL}}": `https://wa.me/${card.phone.replace("+", "")}?text=${encodeURIComponent(waText)}`,
  };
  let html = read(path.join(PARTIALS_DIR, "card.html"));
  for (const [token, value] of Object.entries(tokens)) {
    html = html.split(token).join(value);
  }
  const outDir = path.join(OUT_DIR, card.slug);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), html, "utf8");
  fs.copyFileSync(path.join(PROJECT_DIR, "cards", card.slug, card.vcf), path.join(outDir, card.vcf));
  console.log("built:", `${card.slug}/index.html + ${card.vcf}`);
}

function writePage(page) {
  const html = assemble(page);
  const outDir = path.join(OUT_DIR, page.outDir);
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, page.outFile || "index.html");
  fs.writeFileSync(outFile, html, "utf8");
  console.log("built:", path.relative(OUT_DIR, outFile));
}

// Clean output dir, then rebuild
fs.rmSync(OUT_DIR, { recursive: true, force: true });
fs.mkdirSync(OUT_DIR, { recursive: true });

// Copy static assets as-is
fs.cpSync(path.join(PROJECT_DIR, "assets"), path.join(OUT_DIR, "assets"), { recursive: true });

// Copy robots.txt as-is
fs.copyFileSync(path.join(PROJECT_DIR, "robots.txt"), path.join(OUT_DIR, "robots.txt"));

PAGES.forEach(writePage);
CARDS.forEach(writeCard);

// Generate sitemap.xml from the same PAGES list so it never drifts out of sync
const sitemapUrls = PAGES.filter((p) => p.key !== "404")
  .map((p) => `${SITE_URL}/${p.outDir ? p.outDir + "/" : ""}`)
  .map((url) => `  <url><loc>${url}</loc></url>`)
  .join("\n");
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>\n`;
fs.writeFileSync(path.join(OUT_DIR, "sitemap.xml"), sitemap, "utf8");
console.log("built: sitemap.xml, robots.txt");

console.log(`\n${PAGES.length} páginas generadas en /dist.`);
