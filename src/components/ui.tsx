import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Img } from "@/content/types";
import { BlurFade } from "./blur-fade";
import { SlideUpText } from "./slide-up-text";

/** Segundos de espera en la portada: primero las fotos, luego los botones y al final los textos. */
export const heroDelay = { buttons: 0.5, title: 0.9, text: 1.2 };

export const cx = (...names: (string | false | null | undefined)[]) => names.filter(Boolean).join(" ");

export function Section({ id, className, children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={cx("mx-auto w-full max-w-[1248px] px-5 py-14 sm:px-6 lg:py-24", className)}>
      {children}
    </section>
  );
}

export function Heading({
  title,
  text,
  center,
  className,
}: {
  title: string;
  text?: string;
  center?: boolean;
  className?: string;
}) {
  return (
    <div className={cx("max-w-[760px]", center && "mx-auto text-center", className)}>
      <SlideUpText className="type-h3">{title}</SlideUpText>
      {text && (
        <BlurFade delay={0.15}>
          <p className="mt-4 text-pretty">{text}</p>
        </BlurFade>
      )}
    </div>
  );
}

const isExternal = (href: string) => /^https?:/.test(href);

/** Enlace interno o externo; los externos se abren en otra pestaña. */
export function SmartLink({
  href,
  className,
  children,
  label,
}: {
  href: string;
  className?: string;
  children: ReactNode;
  label?: string;
}) {
  if (isExternal(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className} aria-label={label}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} aria-label={label}>
      {children}
    </Link>
  );
}

const buttonStyles = {
  primary: "bg-primary-700 text-white hover:bg-primary-800",
  secondary: "border border-primary-700 bg-white text-primary-700 hover:bg-primary-50",
  light: "bg-white text-primary-700 hover:bg-primary-50",
};

export function Button({
  href,
  variant = "primary",
  small,
  icon = <ArrowRight size={small ? 20 : 24} aria-hidden />,
  className,
  children,
}: {
  href: string;
  variant?: keyof typeof buttonStyles;
  icon?: ReactNode;
  small?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <SmartLink
      href={href}
      className={cx(
        "inline-flex items-center justify-center gap-2 rounded-full px-6 font-semibold whitespace-nowrap transition-colors",
        small ? "h-10 text-sm" : "h-12",
        buttonStyles[variant],
        className,
      )}
    >
      {children}
      {icon}
    </SmartLink>
  );
}

/** Círculo con flecha que muestra su texto al pasar el cursor por la tarjeta. */
export function CardArrow({ label, className }: { label: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={cx(
        "inline-flex h-12 items-center rounded-full bg-white px-3 font-semibold text-primary-700 transition-[padding] duration-300 group-hover:pr-6 group-focus-visible:pr-6",
        className,
      )}
    >
      <span className="grid grid-cols-[0fr] transition-[grid-template-columns] duration-300 group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr]">
        <span className="overflow-hidden whitespace-nowrap">
          <span className="pr-2 pl-3">{label}</span>
        </span>
      </span>
      <ArrowUpRight size={24} strokeWidth={1.75} />
    </span>
  );
}

/** Foto que llena su contenedor, que debe ser `relative`. */
export function Photo({
  image,
  sizes,
  priority,
  className,
}: {
  image?: Img | null;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  if (!image?.src) return null;
  return (
    <Image
      src={image.src}
      alt={image.alt || ""}
      fill
      sizes={sizes}
      preload={priority}
      className={cx(!className?.includes("object-contain") && "object-cover", className)}
      style={image.focus ? { objectPosition: `${image.focus.x * 100}% ${image.focus.y * 100}%` } : undefined}
    />
  );
}

export function PhotoLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cx("absolute rounded-full bg-white px-4 py-2 text-sm font-medium text-primary-700", className)}
    >
      {children}
    </span>
  );
}
