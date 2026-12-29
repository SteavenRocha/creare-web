"use client";

import { createContext, type ReactNode, useEffect, useRef, useState } from "react";

/** null fuera de la portada; dentro, indica si sus fotos ya cargaron. */
export const HeroReady = createContext<boolean | null>(null);

/** Tiempo máximo que los botones y textos esperan a las fotos en una conexión lenta. */
const maxWait = 2000;

export function Hero({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const show = () => setReady(true);
    const timer = setTimeout(show, maxWait);
    const photos = [...(ref.current?.querySelectorAll("img") ?? [])];
    // decode() también falla si la foto no existe; en ese caso no hay nada que esperar.
    Promise.allSettled(photos.map((photo) => photo.decode())).then(show);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div ref={ref}>
      <HeroReady value={ready}>{children}</HeroReady>
    </div>
  );
}
