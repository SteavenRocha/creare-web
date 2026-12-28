/**
 * "preview": lo que ve el cliente mientras se construye. Muestra el contenido
 * provisional, avisa que lo es y pide a los buscadores que no indexen.
 * "production": oculta cifras, testimonios y logotipos sin confirmar.
 */
export const isPreview = process.env.SITE_ENV !== "production";
export const siteUrl = process.env.SITE_URL || "http://localhost:3000";

export const sanityEnv = {
  projectId: process.env.SANITY_PROJECT_ID || "",
  dataset: process.env.SANITY_DATASET || "production",
  apiVersion: "2026-12-01",
};
export const hasSanity = sanityEnv.projectId !== "";
