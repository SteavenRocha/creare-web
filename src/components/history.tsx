"use client";

import { useState } from "react";
import type { Milestone } from "@/content/types";
import { BlurFade } from "./blur-fade";
import { cx, Photo } from "./ui";

export function History({ milestones }: { milestones: Milestone[] }) {
  // Empieza en el hito central, como en el diseño.
  const [current, setCurrent] = useState(Math.floor((milestones.length - 1) / 2));
  const milestone = milestones[current];
  return (
    <BlurFade className="mt-10 grid items-center gap-8 lg:mt-14 lg:grid-cols-[544px_1fr_auto] lg:gap-12">
      <div className="relative aspect-square overflow-hidden rounded-card bg-surface">
        <Photo key={current} image={milestone.image} sizes="(min-width: 1024px) 544px, 100vw" />
      </div>
      <div aria-live="polite">
        <p className="font-display text-7xl font-medium tracking-tight text-primary-700 lg:text-8xl">{milestone.label}</p>
        <h3 className="type-h4 mt-3">{milestone.title}</h3>
        <p className="mt-3 text-lg leading-7">{milestone.text}</p>
      </div>
      <ul className="order-first flex gap-2 lg:order-none lg:flex-col">
        {milestones.map((item, index) => (
          <li key={item.label}>
            <button
              type="button"
              aria-pressed={index === current}
              onClick={() => setCurrent(index)}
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
  );
}
