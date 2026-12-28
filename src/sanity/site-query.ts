import "server-only";
import { createClient } from "next-sanity";
import type { About, Area, Home, Partner, Settings, Specialist, Testimonial } from "@/content/types";
import { sanityEnv } from "@/lib/env";

export const CONTENT_TAG = "sanity";

const image = (field: string) =>
  `"${field}": select(defined(${field}.asset) => ${field}{
    "src": asset->url + "?w=2000&fit=max&auto=format",
    "alt": coalesce(alt, ""),
    "focus": hotspot{x, y}
  })`;

// Una sola consulta para toda la web: gasta menos de la cuota gratuita.
const query = `{
  "settings": *[_id == "siteSettings"][0]{
    whatsapp, address, mapsUrl, hours, facebook, instagram, tiktok, youtube, podcastUrl, podcastEpisode
  },
  "home": *[_id == "homePage"][0]{
    heroTitle, heroText, ${image("heroImage")},
    situations[]{title, text, href, ${image("image")}},
    ${image("specialistsPhoto")}, trustText, statsConfirmed, years, patients
  },
  "about": *[_id == "aboutPage"][0]{
    heroTitle, heroText,
    "gallery": gallery[defined(asset)]{
      "src": asset->url + "?w=2000&fit=max&auto=format",
      "alt": coalesce(alt, ""),
      "focus": hotspot{x, y}
    },
    historyTitle, historyText, milestones[]{label, title, text, ${image("image")}},
    mission, vision, values[]{icon, title, text},
    quote, quoteAuthor, quoteRole, ${image("quoteImage")},
    places[]{label, ${image("image")}}, procedures[]{title, text}
  },
  "areas": *[_type == "area"]{
    slug, name, summary, menuText, highlights, ${image("cardImage")},
    heroTitle, heroText, ${image("heroImage")}, heroCta,
    aboutTitle, about[]{title, text, tint, ${image("image")}},
    situationsText, situations[]{icon, title, text, cta, target},
    servicesTitle, servicesText,
    groups[]{"id": coalesce(id, _key), title, "services": coalesce(services[]{name, text, ${image("image")}}, [])},
    studiesTitle, studiesText, studies, chatQuestion, trustText, trainingText,
    costsText, costs[]{title, text}, faqs[]{question, answer}
  },
  "specialists": *[_type == "specialist"] | order(order asc, name asc){
    "id": _id, name, specialty, founder, "areas": coalesce(areas, []), ${image("photo")},
    cmp, rne, education[]{title, place}, bio, "confirmed": coalesce(confirmed, false), spot
  },
  "testimonials": *[_type == "testimonial"] | order(order asc){
    "id": _id, quote, author, detail, ${image("photo")}, "authorized": coalesce(authorized, false)
  },
  "partners": *[_type == "partner"] | order(order asc, name asc){
    "id": _id, name, kind, ${image("logo")}, url
  }
}`;

type Nullable<T> = { [K in keyof T]: T[K] | null } | null;

export type RemoteSite = {
  settings: Nullable<Settings>;
  home: Nullable<Home>;
  about: Nullable<About>;
  areas: NonNullable<Nullable<Area>>[];
  specialists: Specialist[];
  testimonials: Testimonial[];
  partners: Partner[];
};

/** Se renueva cada minuto y, si el webhook está configurado, al publicar. */
export const fetchSite = () =>
  createClient({ ...sanityEnv, useCdn: false, perspective: "published" }).fetch<RemoteSite>(
    query,
    {},
    { next: { revalidate: 60, tags: [CONTENT_TAG] } },
  );
