"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { BlurFade } from "./blur-fade";
import { cx } from "./ui";

/**
 * Carrusel con desplazamiento nativo: también funciona con el dedo y el teclado.
 * Con `wide`, las tarjetas pasan de borde a borde de la pantalla; debe ir fuera de Section.
 */
export function Slider({
  heading,
  label,
  wide,
  children,
}: {
  heading: ReactNode;
  label: string;
  wide?: boolean;
  children: ReactNode;
}) {
  const track = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const node = track.current;
    if (!node) return;
    const update = () =>
      setEdges({
        start: node.scrollLeft < 8,
        end: node.scrollLeft + node.clientWidth > node.scrollWidth - 8,
      });
    update();
    node.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => {
      node.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);

  const move = (direction: number) => {
    const node = track.current;
    const card = node?.firstElementChild;
    if (node && card) node.scrollBy({ left: direction * (card.clientWidth + 24), behavior: "smooth" });
  };

  const arrow = (direction: number, disabled: boolean, name: string, icon: ReactNode) => (
    <button
      type="button"
      onClick={() => move(direction)}
      disabled={disabled}
      aria-label={name}
      className="flex size-14 items-center justify-center rounded-full bg-primary-700 text-white transition-colors hover:bg-primary-800 disabled:cursor-default disabled:bg-primary-200 lg:size-[70px]"
    >
      {icon}
    </button>
  );

  return (
    <div>
      <div className={cx("flex flex-wrap items-end justify-between gap-6", wide && "gutter")}>
        {heading}
        <BlurFade className={cx("flex gap-3 lg:gap-6", edges.start && edges.end && "hidden")}>
          {arrow(-1, edges.start, "Anterior", <ArrowLeft aria-hidden />)}
          {arrow(1, edges.end, "Siguiente", <ArrowRight aria-hidden />)}
        </BlurFade>
      </div>
      <BlurFade>
        <ul
          ref={track}
          aria-label={label}
          className={cx(
            "no-scrollbar mt-8 flex snap-x items-start gap-6 overflow-x-auto py-1 lg:mt-10",
            wide ? "gutter" : "-mx-5 scroll-px-5 px-5 sm:-mx-6 sm:scroll-px-6 sm:px-6",
          )}
        >
          {children}
        </ul>
      </BlurFade>
    </div>
  );
}
