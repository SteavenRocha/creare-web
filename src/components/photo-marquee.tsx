import type { Img } from "@/content/types";
import { BlurFade } from "./blur-fade";
import { Photo } from "./ui";

const total = 6;

/** Completa seis fotos repitiendo las primeras, separadas para que no queden juntas. */
const complete = (photos: Img[]) => [
  ...photos.slice(0, 3),
  ...photos.slice(0, Math.max(0, total - photos.length)),
  ...photos.slice(3),
];

/**
 * Fila de fotos que avanza sin fin y se detiene con el cursor encima.
 * Adaptado de Marquee de Magic UI: https://magicui.design/docs/components/marquee
 */
export function PhotoMarquee({ photos }: { photos: Img[] }) {
  if (photos.length === 0) return null;
  const items = complete(photos);
  return (
    <BlurFade className="overflow-hidden">
      {/* La fila va tres veces: cubre pantallas muy anchas y vuelve a empezar sin salto. */}
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[...items, ...items, ...items].map((image, index) => (
          <div key={index} className="shrink-0 pr-4 lg:pr-6">
            <div className="relative size-[280px] overflow-hidden rounded-card bg-surface lg:size-[400px]">
              <Photo
                // Cada foto se describe una sola vez para los lectores de pantalla.
                image={items.indexOf(image) === index ? image : { ...image, alt: "" }}
                sizes="400px"
                priority
              />
            </div>
          </div>
        ))}
      </div>
    </BlurFade>
  );
}
