/**
 * Carga inicial: copia a Sanity los textos y fotos del diseño.
 * Uso: `pnpm seed`. No pisa los documentos que ya existen.
 */
import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import { basename, join } from "node:path";
import { createClient } from "@sanity/client";
import { areas } from "../src/content/areas";
import { about, home, partners, settings, specialists, testimonials } from "../src/content/seed";

const { SANITY_PROJECT_ID, SANITY_DATASET = "production", SANITY_WRITE_TOKEN } = process.env;
if (!SANITY_PROJECT_ID || !SANITY_WRITE_TOKEN) {
  console.error("Faltan SANITY_PROJECT_ID o SANITY_WRITE_TOKEN en el archivo .env");
  process.exit(1);
}

const client = createClient({
  projectId: SANITY_PROJECT_ID,
  dataset: SANITY_DATASET,
  token: SANITY_WRITE_TOKEN,
  apiVersion: "2026-12-01",
  useCdn: false,
});

const uploads = new Map<string, Promise<string>>();
function upload(src: string) {
  let id = uploads.get(src);
  if (!id) {
    id = readFile(join("public", src))
      .then((file) => client.assets.upload("image", file, { filename: basename(src) }))
      .then((asset) => asset._id);
    uploads.set(src, id);
  }
  return id;
}

/** Convierte { src, alt } en imágenes de Sanity y da a cada elemento de lista su _key. */
async function convert(value: unknown): Promise<unknown> {
  if (Array.isArray(value)) {
    const items = [];
    for (const item of value) {
      const next = await convert(item);
      items.push(next && typeof next === "object" ? { _key: randomUUID().slice(0, 12), ...next } : next);
    }
    return items;
  }
  if (!value || typeof value !== "object") return value;
  if ("src" in value && typeof value.src === "string") {
    const alt = "alt" in value && value.alt ? { alt: value.alt } : {};
    return { _type: "image", asset: { _type: "reference", _ref: await upload(value.src) }, ...alt };
  }
  const result: Record<string, unknown> = {};
  for (const [key, item] of Object.entries(value)) {
    if (item !== null && item !== undefined) result[key] = await convert(item);
  }
  return result;
}

const documents = [
  { _id: "homePage", _type: "homePage", data: home },
  { _id: "aboutPage", _type: "aboutPage", data: about },
  ...areas.map((data) => ({ _id: `area-${data.slug}`, _type: "area", data })),
  ...specialists.map(({ id, ...data }, order) => ({ _id: `specialist-${id}`, _type: "specialist", data: { ...data, order } })),
  ...testimonials.map(({ id, ...data }, order) => ({ _id: `testimonial-${id}`, _type: "testimonial", data: { ...data, order } })),
  ...partners.map(({ id, ...data }, order) => ({ _id: `partner-${id}`, _type: "partner", data: { ...data, order } })),
  // Va al final: su presencia indica a la web que la carga terminó.
  { _id: "siteSettings", _type: "siteSettings", data: settings },
];

const existing = new Set(await client.fetch<string[]>("*[_id in $ids]._id", { ids: documents.map((doc) => doc._id) }));

for (const { _id, _type, data } of documents) {
  if (existing.has(_id)) {
    console.log(`= ${_id} ya existe, no se modifica`);
    continue;
  }
  const fields = (await convert(data)) as Record<string, unknown>;
  await client.createIfNotExists({ _id, _type, ...fields });
  console.log(`+ ${_id}`);
}
console.log("Listo. El contenido ya se puede editar en /studio.");
