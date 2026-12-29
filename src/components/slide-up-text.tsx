"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { Fragment, useContext, useRef } from "react";
import { HeroReady } from "./hero";

/**
 * Título que sube palabra por palabra. Adaptado de Text Animate de Magic UI
 * ("Slide Up by Word"): https://magicui.design/docs/components/text-animate
 */
export function SlideUpText({
  as = "h2",
  delay = 0,
  className,
  children,
}: {
  as?: "h1" | "h2" | "h3" | "span";
  delay?: number;
  className?: string;
  children: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const visible = useContext(HeroReady) ?? inView;
  const reduced = useReducedMotion();
  const Tag = motion[as] as typeof motion.h2;
  const isHeading = as !== "span";
  return (
    <Tag
      ref={ref}
      className={className}
      // El lector de pantalla lee la frase completa, no palabra por palabra.
      aria-label={isHeading ? children : undefined}
      initial="hidden"
      animate={visible ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: { transition: reduced ? {} : { delayChildren: delay, staggerChildren: 0.06 } },
      }}
    >
      {children.trim().split(/\s+/).map((word, index) => (
        <Fragment key={index}>
          {index > 0 && " "}
          <motion.span
            data-blur-fade
            aria-hidden={isHeading || undefined}
            className="inline-block"
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            transition={{ duration: reduced ? 0 : 0.45, ease: "easeOut" }}
          >
            {word}
          </motion.span>
        </Fragment>
      ))}
    </Tag>
  );
}
