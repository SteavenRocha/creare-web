import { isPreview } from "./env";

const PENDING = /por (confirmar|completar|validar)|\(muestra\)/i;

/** En producción descarta los textos que todavía son provisionales. */
export const ready = (...texts: (string | undefined | null)[]) =>
  isPreview || !texts.some((text) => text && PENDING.test(text));
