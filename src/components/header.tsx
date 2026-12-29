"use client";

import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type SyntheticEvent, useEffect, useRef, useState } from "react";
import type { Img } from "@/content/types";
import { Button, cx, Photo } from "./ui";

type AreaLink = { href: string; name: string; text: string; image: Img };

const option = "relative flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-medium text-title";

export function Header({ areas, appointmentUrl }: { areas: AreaLink[]; appointmentUrl: string }) {
  const path = usePathname();
  const [openOn, setOpenOn] = useState<{ menu: "areas" | "mobile"; path: string } | null>(null);
  // El menú se cierra solo al cambiar de página.
  const open = openOn?.path === path ? openOn.menu : null;
  const setOpen = (menu: "areas" | "mobile" | null) => setOpenOn(menu && { menu, path });

  const [current, setCurrent] = useState(0);
  const areasButton = useRef<HTMLButtonElement>(null);
  const mobileButton = useRef<HTMLButtonElement>(null);
  const area = areas[current];

  // El menú de Servicios espera un instante antes de cerrarse, para dar tiempo a llevar el cursor hasta él.
  const closing = useRef<ReturnType<typeof setTimeout>>(undefined);
  const openAreas = () => {
    clearTimeout(closing.current);
    setOpen("areas");
  };
  const closeAreasSoon = () => {
    clearTimeout(closing.current);
    closing.current = setTimeout(() => setOpenOn((now) => (now?.menu === "areas" ? null : now)), 150);
  };
  useEffect(() => () => clearTimeout(closing.current), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpenOn(null);
      (open === "areas" ? areasButton : mobileButton).current?.focus();
    };
    document.addEventListener("keydown", onKey);
    if (open === "mobile") document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  // Un solo resaltado que se desliza de una opción a otra (Sliding Pill). Si estaba oculto, aparece en su sitio.
  const [pill, setPill] = useState({ left: 0, width: 0, visible: false, slide: false });
  const movePill = ({ currentTarget }: SyntheticEvent<HTMLElement>) => {
    const { offsetLeft: left, offsetWidth: width } = currentTarget;
    setPill((now) => ({ left, width, visible: true, slide: now.visible }));
  };
  const hidePill = () => setPill((now) => ({ ...now, visible: false }));

  const links = [
    { href: "/", name: "Inicio" },
    { href: "/nosotros", name: "Nosotros" },
    { href: "/nosotros#equipo", name: "Médicos" },
    { href: "/#contacto", name: "Contacto" },
  ];
  const item = ({ href, name }: { href: string; name: string }) => (
    <Link
      key={name}
      href={href}
      onClick={() => setOpen(null)}
      aria-current={path === href ? "page" : undefined}
      onMouseEnter={movePill}
      onFocus={movePill}
      className={option}
    >
      {name}
    </Link>
  );

  return (
    <header className="sticky top-0 z-40">
      {/* El desenfoque va en su propia capa: si estuviera en el header, anularía el del fondo del menú. */}
      <div className="absolute inset-0 bg-white/95 backdrop-blur" aria-hidden />
      <div hidden={!open} onClick={() => setOpen(null)} className="soft-in glass fixed inset-0 [--soft-from:none]" aria-hidden />
      <div className="relative mx-auto flex h-[72px] max-w-[1248px] items-center justify-between px-5 sm:px-6 lg:h-[88px]">
        <Link href="/" aria-label="CREARE, ir al inicio" onClick={() => setOpen(null)}>
          <Image src="/images/logo.webp" alt="" width={180} height={45} preload className="h-auto w-32 lg:w-[180px]" />
        </Link>

        <nav
          aria-label="Principal"
          className="absolute left-1/2 hidden -translate-x-1/2 rounded-full border border-surface bg-white p-1 lg:flex"
          onMouseLeave={hidePill}
          onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && hidePill()}
        >
          <span
            aria-hidden
            className={cx(
              "absolute inset-y-1 left-0 rounded-full bg-surface duration-300 ease-out",
              pill.slide ? "transition-[translate,width,opacity]" : "transition-opacity",
              !pill.visible && "opacity-0",
            )}
            style={{ width: pill.width, translate: pill.left }}
          />
          {links.slice(0, 2).map(item)}
          <button
            ref={areasButton}
            type="button"
            aria-expanded={open === "areas"}
            aria-controls="menu-areas"
            onMouseEnter={(event) => {
              movePill(event);
              openAreas();
            }}
            onMouseLeave={closeAreasSoon}
            onFocus={movePill}
            onClick={(event) => setOpen(open === "areas" && event.detail === 0 ? null : "areas")}
            className={option}
          >
            Servicios
            <ChevronDown size={16} aria-hidden className={cx("transition-transform", open === "areas" && "rotate-180")} />
          </button>
          {links.slice(2).map(item)}

          <div
            id="menu-areas"
            hidden={open !== "areas"}
            onMouseEnter={openAreas}
            onMouseLeave={closeAreasSoon}
            className="soft-in absolute top-full left-1/2 w-[672px] -translate-x-1/2 pt-2"
          >
            <div className="flex gap-6 rounded-card bg-white p-6 shadow-xl">
              <div className="flex-1">
                <p className="px-4 pt-3 pb-5 text-sm">Áreas de atención</p>
                <ul className="relative">
                  <li
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-14 rounded-lg bg-surface transition-[translate] duration-300 ease-out"
                    style={{ translate: `0 ${current * 100}%` }}
                  />
                  {areas.map((entry, index) => (
                    <li key={entry.href}>
                      <Link
                        href={entry.href}
                        onClick={() => setOpen(null)}
                        onMouseEnter={() => setCurrent(index)}
                        onFocus={() => setCurrent(index)}
                        className="relative flex h-14 items-center justify-between rounded-lg px-4 text-sm font-medium text-title"
                      >
                        {entry.name}
                        {index === current && <ArrowRight size={16} aria-hidden />}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="w-[360px]">
                <div className="relative h-[280px] overflow-hidden rounded-card bg-surface">
                  {areas.map((entry, index) => (
                    <div key={entry.href} aria-hidden={index !== current} className="swap">
                      <Photo image={entry.image} sizes="360px" />
                    </div>
                  ))}
                </div>
                <div key={area.href} className="transition-opacity duration-500 starting:opacity-0">
                  <p className="mt-6 font-display text-xl font-medium text-title">{area.name}</p>
                  <p className="mt-2 min-h-[72px]">{area.text}</p>
                </div>
              </div>
            </div>
          </div>
        </nav>

        <Button href={appointmentUrl} small className="max-lg:hidden">
          Solicitar cita
        </Button>

        <button
          ref={mobileButton}
          type="button"
          aria-expanded={open === "mobile"}
          aria-controls="menu-movil"
          aria-label={open === "mobile" ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen(open === "mobile" ? null : "mobile")}
          className="-mr-2 flex size-12 items-center justify-center rounded-full text-title lg:hidden"
        >
          {open === "mobile" ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>

      <nav
        id="menu-movil"
        aria-label="Menú móvil"
        hidden={open !== "mobile"}
        className="soft-in absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-surface bg-white px-5 pt-3 pb-6 [--soft-from:translateY(-12px)] lg:hidden"
      >
        <ul className="font-display text-xl font-medium text-title">
          {[
            ...links.slice(0, 2),
            ...areas.map(({ href, name }) => ({ href, name })),
            ...links.slice(2),
          ].map(({ href, name }) => (
            <li key={name} className="border-b border-surface">
              <Link href={href} onClick={() => setOpen(null)} className="block py-3.5" aria-current={path === href ? "page" : undefined}>
                {name}
              </Link>
            </li>
          ))}
        </ul>
        <Button href={appointmentUrl} className="mt-6 w-full">
          Solicitar cita
        </Button>
      </nav>
    </header>
  );
}
