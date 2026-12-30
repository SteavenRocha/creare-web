import type { Img } from "@/content/types";
import { BlurFade } from "./blur-fade";
import { cx, Photo } from "./ui";

const total = 6;

/** Completa seis fotos repitiendo las primeras, separadas para que no queden juntas. */
const complete = (photos: Img[]) => [
  ...photos.slice(0, 3),
  ...photos.slice(0, Math.max(0, total - photos.length)),
  ...photos.slice(3),
];

/**
 * Columnas de fotos que suben sin fin y se detienen con el cursor encima.
 * Adaptado de Marquee de Magic UI: https://magicui.design/docs/components/marquee
 */
export function PhotoMarquee({ photos }: { photos: Img[] }) {
  if (photos.length === 0) return null;
  const items = complete(photos);
  return (
    <div className="group grid h-[460px] grid-cols-2 gap-4 overflow-hidden mask-y-from-90% mask-y-to-100% lg:h-[600px] lg:grid-cols-3 lg:gap-6">
      {[0, 1, 2].map((column) => {
        // Cada columna va una foto y media más adelante, para alejar las repetidas de la columna vecina.
        const start = Math.floor(column * 1.5);
        const order = [...items.slice(start), ...items.slice(0, start)];
        return (
          <BlurFade key={column} delay={column * 0.1} className={cx(column === 2 && "hidden lg:block")}>
            {/* La lista va dos veces: al llegar a la mitad, el recorrido vuelve a empezar sin salto. */}
            <div
              className="animate-marquee-up group-hover:[animation-play-state:paused]"
              // La media foto de la columna del centro.
              style={column === 1 ? { animationDelay: `calc(var(--marquee-time) / ${-total * 2})` } : undefined}
            >
              {[...order, ...order].map((image, index) => (
                <div key={index} className="pb-4 lg:pb-6">
                  <div className="relative aspect-4/5 overflow-hidden rounded-card bg-surface">
                    <Photo
                      // Cada foto se describe una sola vez para los lectores de pantalla.
                      image={column === 0 && order.indexOf(image) === index ? image : { ...image, alt: "" }}
                      sizes="(min-width: 1024px) 34vw, 50vw"
                      priority
                    />
                  </div>
                </div>
              ))}
            </div>
          </BlurFade>
        );
      })}
    </div>
  );
}
