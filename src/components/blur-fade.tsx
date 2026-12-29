"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { type ReactNode, useContext, useRef } from "react";
import { HeroReady } from "./hero";

/**
 * Aparición suave al bajar por la página. Adaptado de Blur Fade de Magic UI:
 * https://magicui.design/docs/components/blur-fade
 */
export function BlurFade({
  as = "div",
  delay = 0,
  className,
  children,
}: {
  as?: "div" | "li";
  /** Segundos de espera, para que las tarjetas de una fila aparezcan una tras otra. */
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  // En la portada no depende del desplazamiento, sino de que carguen sus fotos.
  const visible = useContext(HeroReady) ?? inView;
  const reduced = useReducedMotion();
  const Tag = motion[as] as typeof motion.div;
  return (
    <Tag
      ref={ref}
      data-blur-fade
      className={className}
      initial="hidden"
      animate={visible ? "visible" : "hidden"}
      variants={{
        hidden: { opacity: 0, y: 16, filter: "blur(6px)" },
        visible: { opacity: 1, y: 0, filter: "blur(0px)", transitionEnd: { filter: "none" } },
      }}
      transition={reduced ? { duration: 0 } : { duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </Tag>
  );
}
