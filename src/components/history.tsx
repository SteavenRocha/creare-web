"use client";

import { useEffect, useRef, useState } from "react";
import type { Milestone } from "@/content/types";
import { BlurFade } from "./blur-fade";
import { cx, Photo } from "./ui";

/** Cuánto hay que bajar en cada hito, en porcentaje del alto de la pantalla. */
const stepHeight = 45;

/** Historia que queda fija mientras se baja y avanza de un hito al siguiente. */
export function History({ milestones }: { milestones: Milestone[] }) {
  const [current, setCurrent] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const count = milestones.length;

  useEffect(() => {
    const update = () => {
      if (!track.current || !panel.current) return;
      const total = track.current.offsetHeight - panel.current.offsetHeight;
      const travelled = panel.current.getBoundingClientRect().top - track.current.getBoundingClientRect().top;
      if (total > 0) setCurrent(Math.min(count - 1, Math.max(0, Math.floor((travelled / total) * count))));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [count]);

  // Elegir un hito lleva la página a su punto del recorrido, para que siga desde ahí al bajar.
  const goTo = (index: number) => {
    if (!track.current || !panel.current) return;
    const total = track.current.offsetHeight - panel.current.offsetHeight;
    const start = window.scrollY + track.current.getBoundingClientRect().top - parseFloat(getComputedStyle(panel.current).top);
    window.scrollTo({ top: start + (total * (index + 0.5)) / count });
  };

  const milestone = milestones[current];
  if (!milestone) return null;
  return (
    <div ref={track} className="mt-10 lg:mt-14">
      {/* En escritorio se fija centrada en el espacio que deja el menú. */}
      <div ref={panel} className="sticky top-22 lg:top-[max(104px,calc(50svh-228px))]">
        <BlurFade className="grid items-center gap-6 lg:grid-cols-[544px_1fr_auto] lg:gap-12">
          <div className="relative aspect-square w-full overflow-hidden rounded-card bg-surface max-lg:max-h-[max(180px,calc(100svh-430px))]">
            {milestones.map((item, index) => (
              <div key={item.label} aria-hidden={index !== current} className="swap">
                <Photo image={item.image} sizes="(min-width: 1024px) 544px, 100vw" />
              </div>
            ))}
          </div>
          <div aria-live="polite">
            <div key={current} className="transition-opacity duration-500 starting:opacity-0">
              <p className="font-display text-7xl font-medium tracking-tight text-primary-700 lg:text-8xl">{milestone.label}</p>
              <h3 className="type-h4 mt-3">{milestone.title}</h3>
              <p className="mt-3 text-lg leading-7">{milestone.text}</p>
            </div>
          </div>
          <ul className="order-first flex gap-2 lg:order-none lg:flex-col">
            {milestones.map((item, index) => (
              <li key={item.label}>
                <button
                  type="button"
                  aria-pressed={index === current}
                  onClick={() => goTo(index)}
                  className={cx(
                    "px-3 py-2.5 text-xl transition-colors",
                    index === current ? "font-medium text-primary-700" : "hover:text-primary-700",
                  )}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </BlurFade>
      </div>
      <div aria-hidden style={{ height: `${count > 1 ? count * stepHeight : 0}svh` }} />
    </div>
  );
}
