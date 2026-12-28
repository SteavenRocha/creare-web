import "server-only";
import { connection } from "next/server";
import { cache } from "react";
import { hasSanity, isPreview } from "@/lib/env";
import { ready } from "@/lib/pending";
import { fetchSite } from "@/sanity/site-query";
import { areas as localAreas } from "./areas";
import * as local from "./seed";
import type { Area } from "./types";

/** Sanity devuelve null en los campos vacíos: ahí se mantiene el texto inicial. */
function fill<T extends object>(base: T, remote: Partial<Record<keyof T, unknown>> | null | undefined): T {
  if (!remote) return base;
  const values = Object.entries(remote).filter(([, value]) => value !== null && value !== undefined);
  return { ...base, ...Object.fromEntries(values) };
}

/**
 * Todo el contenido público, ya filtrado según el entorno. Las páginas se
 * generan en cada visita para leer las variables del contenedor; la respuesta
 * de Sanity se guarda en caché.
 */
export const getSite = cache(async () => {
  await connection();
  const remote = hasSanity ? await fetchSite() : null;
  // Las listas pueden quedar vacías a propósito, pero solo después de la carga inicial.
  const loaded = Boolean(remote?.settings);

  const settings = fill(local.settings, remote?.settings);
  const home = fill(local.home, remote?.home);
  const about = fill(local.about, remote?.about);
  const areas = localAreas.map((area): Area => {
    const page = fill(area, remote?.areas.find((item) => item.slug === area.slug));
    return { ...page, faqs: page.faqs.filter((faq) => isPreview || faq.answer) };
  });
  const specialists = loaded ? remote!.specialists : local.specialists;
  const testimonials = loaded ? remote!.testimonials : local.testimonials;
  const partners = loaded ? remote!.partners : local.partners;

  return {
    settings: { ...settings, hours: ready(settings.hours) ? settings.hours : undefined },
    home,
    about: {
      ...about,
      milestones: about.milestones.filter((item) => ready(item.title, item.text)),
      places: about.places.filter((item) => ready(item.label)),
      procedures: about.procedures.filter((item) => ready(item.text)),
    },
    areas,
    specialists: specialists.filter((person) => isPreview || person.confirmed),
    testimonials: testimonials.filter((item) => isPreview || item.authorized),
    partners: partners.filter((item) => isPreview || item.logo),
  };
});
