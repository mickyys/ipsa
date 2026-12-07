// Extrae el contenido del espejo (legacy/) a JSON tipable y copia solo los activos referenciados a public/.
import * as cheerio from "cheerio";
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const LEGACY = path.join(ROOT, "legacy");
const PUBLIC = path.join(ROOT, "public");
const OUT = path.join(ROOT, "src/content");
const ORIGIN = /^https?:\/\/(www\.)?institutodelpuerto\.cl\/?/i;
fs.mkdirSync(OUT, { recursive: true });

const missing = new Set();

const read = (f) => {
  const live = path.join(LEGACY, "live", f.replace(/\.html$/, "") + ".html");
  return fs.readFileSync(fs.existsSync(live) ? live : path.join(LEGACY, f), "utf8");
};
const jobs = new Map(); // destino relativo -> { src?, url? }
const text = ($, el) => $(el).text().replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
const slugify = (s) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70);

function findLegacyFile(rel) {
  const direct = path.join(LEGACY, rel);
  if (fs.existsSync(direct) && fs.statSync(direct).isFile()) return direct;
  const dir = path.dirname(direct);
  if (!fs.existsSync(dir)) return null;
  const base = path.basename(direct);
  const hit = fs.readdirSync(dir).find((f) => f.startsWith(base + "?time=") || (f === base && fs.statSync(path.join(dir, f)).isFile()));
  return hit ? path.join(dir, hit) : null;
}

const PAGE_ROUTES = [
  [/^index\.html$/, "/"],
  [/^contacto(\.html)?$/, "/contacto"],
  [/^galeria(-imagen)?(\.html)?$/, "/galeria-imagen"],
  [/^galeria-video(\.html)?$/, "/galeria-video"],
  [/^novedades\/.*$/, "/novedades"],
];

/** Devuelve la URL nueva para un href/src del espejo. */
function mapUrl(raw, { asset = false } = {}) {
  if (!raw) return raw;
  let u = raw.trim();
  if (/^(mailto:|tel:|#|javascript:|data:)/i.test(u)) return u;
  if (/^https?:\/\//i.test(u) && !ORIGIN.test(u)) return u;
  u = u.replace(ORIGIN, "");
  u = u.replace(/^(\.\.\/|\.\/)+/, "").replace(/^\/+/, "");
  const hash = u.includes("#") ? "#" + u.split("#").slice(1).join("#") : "";
  u = u.split("#")[0].replace(/%3Ftime=\d+.*$/i, "").replace(/\?time=\d+.*$/i, "");
  try {
    u = decodeURIComponent(u);
  } catch {}
  if (/^(userfiles|imgmodulo|imgsitio)\//.test(u)) {
    if (!jobs.has(u)) {
      const src = findLegacyFile(u);
      if (!src) missing.add(u);
      jobs.set(u, src ? { src } : { url: "https://institutodelpuerto.cl/" + encodeURI(u) });
    }
    return "/" + encodeURI(u) + hash;
  }
  for (const [re, to] of PAGE_ROUTES) if (re.test(u)) return to + hash;
  const m = u.match(/^(nosotros|directivos|departamentos|reglamentos|centros|seccion)\/([^/]+?)(\.html)?$/);
  if (m) return `/${m[1]}/${m[2]}${hash}`;
  if (u === "" || u === "index") return "/";
  return raw;
}

const isEmptyBlock = ($, el) => {
  const $el = $(el);
  if ($el.find("img,iframe,table,video,a[href]").length) return false;
  return text($, el) === "";
};
const isUnderscore = ($, el) => /^[_\-–—=\s]{8,}$/.test(text($, el));

/** Limpia y normaliza un fragmento HTML del CMS antiguo. */
function cleanHtml(html) {
  const $ = cheerio.load(`<div id="r">${html}</div>`, null, false);
  const root = $("#r");
  root.find("script,style,link,form,input,button,noscript").remove();
  root.find("*").each((_, el) => {
    const $el = $(el);
    const cls = ($el.attr("class") || "").split(/\s+/);
    $el.removeAttr("style").removeAttr("class").removeAttr("id").removeAttr("align").removeAttr("face").removeAttr("color").removeAttr("data-fancybox");
    if (el.tagName === "div" && cls.includes("plantilla")) $el.attr("class", "cols");
    if (el.tagName === "img") {
      const w = parseInt($el.attr("width") || "", 10);
      $el.removeAttr("width").removeAttr("height").removeAttr("srcset").removeAttr("sizes");
      if (w > 0 && w <= 80) $el.attr("width", String(w)).attr("data-icon", "");
      $el.attr("loading", "lazy").attr("decoding", "async");
      if (!$el.attr("alt")) $el.attr("alt", "");
    }
  });
  const keep = new Set(["href", "src", "alt", "target", "rel", "loading", "decoding", "colspan", "rowspan", "class", "title", "allowfullscreen", "frameborder", "width", "data-icon"]);
  root.find("*").each((_, el) => {
    for (const k of Object.keys(el.attribs || {})) if (!keep.has(k)) $(el).removeAttr(k);
  });
  root.find("img").each((_, el) => $(el).attr("src", mapUrl($(el).attr("src"), { asset: true })));
  root.find("a[href]").each((_, el) => {
    const $a = $(el);
    const href = mapUrl($a.attr("href"));
    $a.attr("href", href);
    if (/^https?:\/\//.test(href)) $a.attr("target", "_blank").attr("rel", "noopener noreferrer");
  });
  root.find("h1").each((_, el) => {
    el.tagName = "h2";
  });
  root.find("font").each((_, el) => $(el).replaceWith($(el).contents()));
  // desenvolver span/div sin atributos (quedan vacíos tras quitar estilos)
  for (let i = 0; i < 4; i++) {
    root.find("span").each((_, el) => $(el).replaceWith($(el).contents()));
  }
  root.find("figcaption").each((_, el) => {
    if (text($, el) === "") $(el).remove();
  });
  root.find("p,div,h2,h3,h4,li,strong,b,em,u,small").each((_, el) => {
    if (isEmptyBlock($, el)) $(el).remove();
  });
  root.find("p,div").each((_, el) => {
    if (isUnderscore($, el)) $(el).remove();
  });
  root.find("br").each((_, el) => {
    const prev = el.prev;
    if (prev && prev.tagName === "br") $(el).remove();
  });
  return root.html().replace(/&nbsp;/g, " ").replace(/\n{3,}/g, "\n\n").trim();
}

function documentsIn(html) {
  const $ = cheerio.load(`<div id="r">${html}</div>`, null, false);
  const out = [];
  const seen = new Set();
  $("#r a[href]").each((_, el) => {
    const href = $(el).attr("href");
    const clean = href.split("?")[0].toLowerCase();
    if (!/\.(pdf|docx?|xlsx?|pptx?)$/.test(clean) || seen.has(href)) return;
    seen.add(href);
    const title = text($, el) || decodeURIComponent(path.basename(href));
    const ext = clean.split(".").pop().toUpperCase();
    out.push({ title, href, type: ext });
  });
  return out;
}

const isError = (h) => /Fatal error|Parse error|Warning: /i.test(h.slice(0, 4000)) && !/class="single-text"/.test(h);

// ---------------------------------------------------------------- navegación
const indexHtml = read("index.html");
{
  const $ = cheerio.load(indexHtml);
  const nav = [];
  $("nav.main-navigation > ul > li").each((_, li) => {
    const $li = $(li);
    const label = text($, $li.children("span,a").first());
    if (!label || /^inicio$/i.test(label)) return;
    const children = [];
    $li.find(".sub-menu a").each((_, a) => {
      const href = mapUrl($(a).attr("href"));
      children.push({ label: text($, a), href });
    });
    nav.push({ label: label.charAt(0).toUpperCase() + label.slice(1).toLowerCase(), children });
  });
  fs.writeFileSync(path.join(OUT, "nav.json"), JSON.stringify(nav, null, 2));
  console.log("nav", nav.map((n) => `${n.label}(${n.children.length})`).join(", "));
}

// ---------------------------------------------------------------- páginas internas
const pages = [];
for (const section of ["nosotros", "directivos", "departamentos", "reglamentos", "centros", "seccion"]) {
  const dir = path.join(LEGACY, section);
  if (!fs.existsSync(dir)) continue;
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".html")).sort()) {
    const raw = read(`${section}/${file}`);
    const $ = cheerio.load(raw);
    const slug = file.replace(/\.html$/, "");
    const title = text($, $("h1").first()) || slug;
    const error = isError(raw);
    let html = "";
    if (!error) {
      const box = $(".single-content").first();
      html = cleanHtml(box.html() || "");
    }
    pages.push({ section, slug, id: Number(slug.split("-")[0]), title, error, html, documents: documentsIn(html) });
  }
}
fs.writeFileSync(path.join(OUT, "pages.json"), JSON.stringify(pages, null, 1));
console.log("pages", pages.length, "errores", pages.filter((p) => p.error).length);

// ---------------------------------------------------------------- publicaciones de la portada
const MONTHS = { enero: 1, febrero: 2, marzo: 3, abril: 4, mayo: 5, junio: 6, julio: 7, agosto: 8, septiembre: 9, setiembre: 9, octubre: 10, noviembre: 11, diciembre: 12 };
const dateRe = /^(?:san antonio\s*,?\s*)?(?:(?:lunes|martes|miércoles|miercoles|jueves|viernes|sábado|sabado|domingo)\s+)?(\d{1,2})\s*de\s+([a-záéíóú]+)\s+(?:de\s+)?(\d{4})\s*\/?$/i;
const orgRe = /^(colegio )?instituto del puerto$/i;
{
  const $ = cheerio.load(indexHtml);
  const col = $("section").first().find(".col-lg-8").first();
  const kids = col.children().toArray();
  const t = (e) => text($, e);
  const dateIdx = [];
  kids.forEach((e, i) => {
    const s = t(e);
    if (["p", "div", "h1", "h2", "h3"].includes(e.tagName) && s.length < 90 && dateRe.test(s)) dateIdx.push(i);
  });
  const posts = [];
  let lastDate = null;
  dateIdx.forEach((start, n) => {
    const end = n + 1 < dateIdx.length ? dateIdx[n + 1] : kids.length;
    const m = t(kids[start]).match(dateRe);
    let date = null;
    if (m && MONTHS[m[2].toLowerCase()]) date = `${m[3]}-${String(MONTHS[m[2].toLowerCase()]).padStart(2, "0")}-${String(m[1]).padStart(2, "0")}`;
    let seg = kids.slice(start + 1, end);

    // recorte de cola: desde la última línea de guiones, si lo siguiente es solo texto corto
    let u = -1;
    seg.forEach((e, i) => {
      if (isUnderscore($, e)) u = i;
    });
    if (u >= 0) {
      const tail = seg.slice(u + 1);
      const short = tail.every((e) => !$(e).find("img,a[href]").length && t(e).length < 90);
      if (short) seg = seg.slice(0, u);
    }
    // quitar "DIRECCIÓN" y firmas finales
    while (seg.length && (isEmptyBlock($, seg[seg.length - 1]) || /^(dirección|direccion|rectoría|rectoria)$/i.test(t(seg[seg.length - 1])) || isUnderscore($, seg[seg.length - 1]))) seg.pop();

    // título: h1 no institucionales consecutivos
    const titleParts = [];
    const bodyEls = [];
    let titleDone = false;
    for (const e of seg) {
      const s = t(e);
      if (e.tagName === "h1") {
        if (s === "" || orgRe.test(s)) continue;
        if (!titleDone) {
          titleParts.push(s);
          continue;
        }
      } else if (titleParts.length && s !== "") titleDone = true;
      if (!titleParts.length && (s === "" || orgRe.test(s)) && !$(e).find("img").length) continue;
      if (!titleParts.length && e.tagName !== "h1") {
        // sin título aún: sigue como cuerpo (título provisional más abajo)
      }
      bodyEls.push(e);
    }
    let body = bodyEls.map((e) => $.html(e)).join("\n");
    let title = titleParts.join(" ").replace(/\s+/g, " ").trim();
    const html = cleanHtml(body);
    if (!title) {
      const first = cheerio.load(`<div>${html}</div>`)("div").children().first();
      title = first.text().replace(/\s+/g, " ").trim().slice(0, 80) || "Comunicado";
    }
    if (date) lastDate = date;
    else date = lastDate;
    posts.push({ title, date, html });
  });

  // descartar publicaciones sin contenido y asignar slug, portada, extracto
  const slugs = new Set();
  const out = [];
  for (const p of posts) {
    const $h = cheerio.load(`<div id="r">${p.html}</div>`, null, false);
    const img = $h("#r img").first().attr("src") || null;
    const plain = $h("#r").text().replace(/\s+/g, " ").trim();
    if (!plain && !img) continue;
    let base = slugify(p.title) || "publicacion";
    let slug = base;
    let k = 2;
    while (slugs.has(slug)) slug = `${base}-${k++}`;
    slugs.add(slug);
    const excerpt = plain.length > 170 ? plain.slice(0, 167).replace(/\s+\S*$/, "") + "…" : plain;
    out.push({ slug, title: p.title, date: p.date, year: p.date ? Number(p.date.slice(0, 4)) : null, cover: img && img.startsWith("/") ? img : img, excerpt, html: p.html, documents: documentsIn(p.html) });
  }
  fs.writeFileSync(path.join(OUT, "posts.json"), JSON.stringify(out, null, 1));
  console.log("posts", out.length, "con portada", out.filter((p) => p.cover).length);
}

// ---------------------------------------------------------------- banners de portada
{
  const $ = cheerio.load(indexHtml);
  const banners = [];
  $(".fullwidthbanner li img").each((_, el) => banners.push(mapUrl($(el).attr("src"))));
  fs.writeFileSync(path.join(OUT, "banners.json"), JSON.stringify([...new Set(banners)], null, 1));
  console.log("banners", banners.length);
}

// ---------------------------------------------------------------- videos
{
  const $ = cheerio.load(read("galeria-video.html"));
  const intro = cleanHtml($("section#video .text-center p").first().html() || "");
  const videos = [];
  $("section#video a.service-item").each((_, el) => {
    const $a = $(el);
    const href = $a.attr("href").replace(/&amp;/g, "&");
    const yt = href.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/);
    const thumb = mapUrl($a.find("img:not(.play)").attr("src"));
    videos.push({ title: text($, $a.find("h4")), url: href, youtubeId: yt ? yt[1] : null, thumb, description: text($, $a.find("p").first()) });
  });
  fs.writeFileSync(path.join(OUT, "videos.json"), JSON.stringify({ intro, videos }, null, 1));
  console.log("videos", videos.length);
}

// ---------------------------------------------------------------- álbumes de la galería de imágenes
{
  const $ = cheerio.load(read("galeria-imagen.html"));
  const intro = text($, $(".projects .row.mb-40 p").first());
  const albums = [];
  $(".thumb-holder").each((_, el) => {
    const $h = $(el);
    const main = $h.find("a.fancybox").first();
    const group = main.attr("data-fancybox") || "";
    const id = Number(group.replace(/\D/g, "")) || albums.length + 1;
    const title = main.attr("title") || text($, $h.find("h4"));
    const cover = mapUrl($h.find("img").first().attr("src"));
    const images = [];
    $h.find("a.fancybox").each((_, a) => {
      const href = $(a).attr("href");
      const full = mapUrl(href);
      if (!full.startsWith("/")) return;
      const rel = decodeURIComponent(full.slice(1));
      const thumbRel = path.posix.join(path.posix.dirname(rel), "t", path.posix.basename(rel));
      if (!jobs.has(thumbRel)) jobs.set(thumbRel, { src: findLegacyFile(rel) || undefined, url: findLegacyFile(rel) ? undefined : "https://institutodelpuerto.cl/" + encodeURI(rel), width: 520 });
      images.push({ src: full, thumb: "/" + encodeURI(thumbRel) });
    });
    albums.push({ id, slug: `${slugify(title)}-${id}`, title, cover, count: images.length, images });
  });
  fs.writeFileSync(path.join(OUT, "albums.json"), JSON.stringify({ intro, albums }, null, 1));
  console.log("álbumes", albums.length, "imágenes", albums.reduce((n, a) => n + a.count, 0));
}

// ---------------------------------------------------------------- activos que usa la UI directamente
for (const f of ["userfiles/images/logo_SNCAE_azul.png", "userfiles/images/images/LOGO MCAL 2526 ESP.png", "userfiles/images/images/Logo admisión Escolar.jpg", "imgmodulo/logo/2.png", "imgmodulo/logo/3.png", "userfiles/files/PEI.pdf", "userfiles/files/Estatuto del Centro de Alumnos (1).pdf"]) mapUrl(f);

// ---------------------------------------------------------------- copia / descarga / optimización de activos
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const failed = [];
async function processJob([rel, job]) {
  const dest = path.join(PUBLIC, rel);
  const width = job.width;
  const isImg = /\.(jpe?g|png)$/i.test(rel);
  if (fs.existsSync(dest)) return;
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  let buf = null;
  if (job.src) buf = fs.readFileSync(job.src);
  else {
    for (let i = 0; i < 3 && !buf; i++) {
      try {
        const res = await fetch(job.url, { headers: { "user-agent": "Mozilla/5.0" } });
        if (res.ok && !/text\/html/.test(res.headers.get("content-type") || "")) buf = Buffer.from(await res.arrayBuffer());
        else break;
      } catch {
        await sleep(500);
      }
    }
  }
  if (!buf) return failed.push(rel);
  if (isImg && (width || buf.length > 300_000)) {
    try {
      const img = sharp(buf, { failOn: "none" }).rotate().resize({ width: width || 1800, withoutEnlargement: true });
      buf = /\.png$/i.test(rel) ? await img.png({ compressionLevel: 9, palette: true }).toBuffer() : await img.jpeg({ quality: width ? 74 : 82, mozjpeg: true }).toBuffer();
    } catch {}
  }
  fs.writeFileSync(dest, buf);
}
const queue = [...jobs.entries()];
await Promise.all(Array.from({ length: 6 }, async () => { while (queue.length) await processJob(queue.shift()); }));
console.log("activos", jobs.size, "descargados", [...jobs.values()].filter((j) => j.url).length, "fallidos", failed.length);
if (failed.length) fs.writeFileSync(path.join(OUT, "assets-failed.txt"), failed.join("\n"));

