"use client";

import { GraduationCap, Plus, Star, UserRound, X } from "lucide-react";
import { useRef, useState } from "react";
import type { Img, Specialist } from "@/content/types";
import { messages, whatsappUrl } from "@/lib/whatsapp";
import { BlurFade } from "./blur-fade";
import { BrandIcon } from "./icons";
import { Button, cx, Photo } from "./ui";

function useDetails(whatsapp: string) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [person, setPerson] = useState<Specialist | null>(null);
  const open = (next: Specialist) => {
    setPerson(next);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  const modal = (
    <dialog
      ref={dialog}
      aria-labelledby="especialista-nombre"
      onClick={(event) => event.target === event.currentTarget && close()}
      className="soft-in max-h-[92dvh] w-[min(1080px,calc(100vw-24px))] overflow-y-auto rounded-card bg-white text-body backdrop:glass"
    >
      {person && (
        <div className="grid md:grid-cols-[42%_1fr]">
          <div className="relative min-h-72 overflow-hidden bg-surface md:min-h-[560px]">
            <Photo image={person.photo} sizes="(min-width: 768px) 450px, 100vw" className="object-contain object-bottom pt-14" />
            {person.founder && (
              <span className="absolute top-5 left-5 flex items-center gap-2 rounded-full bg-primary-100 px-4 py-2 text-sm font-medium text-title">
                <Star size={14} fill="currentColor" aria-hidden />
                {person.founder}
              </span>
            )}
          </div>
          <div className="p-6 md:p-10">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="especialista-nombre" className="type-h3">
                  {person.name}
                </h2>
                <p className="mt-1 font-medium text-primary-600">{person.specialty}</p>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Cerrar"
                className="flex size-11 shrink-0 items-center justify-center rounded-full bg-surface text-title"
              >
                <X size={20} aria-hidden />
              </button>
            </div>
            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              {(["cmp", "rne"] as const).map((key) => (
                <div key={key} className="rounded-lg bg-surface px-4 py-3">
                  <dt className="text-sm font-semibold text-title">{key.toUpperCase()}</dt>
                  <dd className="text-sm">{person[key] || "N.º por completar"}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-7 text-lg">Formación</h3>
            <ul className="mt-3 space-y-3">
              {(person.education?.length
                ? person.education
                : [{ title: "Especialidad por completar", place: "Universidad, ciudad y país" }]
              ).map((item) => (
                <li key={item.title} className="flex gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-700">
                    <GraduationCap size={18} aria-hidden />
                  </span>
                  <span>
                    <span className="block font-medium text-title">{item.title}</span>
                    <span className="block text-sm">{item.place}</span>
                  </span>
                </li>
              ))}
            </ul>
            <h3 className="mt-7 text-lg">Experiencia</h3>
            <p className="mt-2 whitespace-pre-line">{person.bio || "Presentación por completar con cada especialista."}</p>
            <Button
              href={whatsappUrl(whatsapp, person.confirmed ? messages.specialist(person.name) : messages.appointment)}
              icon={<BrandIcon name="whatsapp" size={24} />}
              className="mt-8"
            >
              Solicitar cita
            </Button>
          </div>
        </div>
      )}
    </dialog>
  );
  return { open, modal };
}

export function SpecialistCards({ people, whatsapp }: { people: Specialist[]; whatsapp: string }) {
  const { open, modal } = useDetails(whatsapp);
  return (
    <>
      <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
        {people.map((person, index) => (
          <BlurFade as="li" delay={(index % 3) * 0.1} key={person.id}>
            <button type="button" onClick={() => open(person)} className="group block w-full text-left">
              <span className="relative block h-[400px] overflow-hidden rounded-card bg-surface">
                {!person.photo && (
                  <UserRound size={120} strokeWidth={0.75} className="absolute inset-0 m-auto text-primary-300" aria-hidden />
                )}
                <Photo
                  image={person.photo}
                  sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 100vw"
                  className="object-top pt-6"
                />
                <span className="absolute right-4 bottom-4 inline-flex h-12 items-center rounded-full bg-white px-3 font-semibold text-primary-700 transition-[padding] duration-300 group-hover:pr-6 group-focus-visible:pr-6">
                  <span className="grid grid-cols-[0fr] transition-[grid-template-columns] duration-300 group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr]">
                    <span className="overflow-hidden whitespace-nowrap">
                      <span className="pr-2 pl-3">Ver detalles</span>
                    </span>
                  </span>
                  <Plus size={24} strokeWidth={1.75} aria-hidden />
                </span>
              </span>
              <span className="mt-6 block text-2xl font-medium text-primary-800">{person.name}</span>
              <span className="mt-1.5 block">{[person.founder, person.specialty].filter(Boolean).join(" · ")}</span>
            </button>
          </BlurFade>
        ))}
      </ul>
      {modal}
    </>
  );
}

const spots = { left: "left-[20%]", center: "left-[53.5%]", right: "left-[75.5%]" };

export function TeamPhoto({ image, people, whatsapp }: { image: Img; people: Specialist[]; whatsapp: string }) {
  const { open, modal } = useDetails(whatsapp);
  return (
    <>
      <BlurFade delay={0.1} className="relative aspect-[28/31] overflow-hidden rounded-card bg-surface">
        <Photo image={image} sizes="(min-width: 1024px) 560px, 100vw" />
        {people.map(
          (person) =>
            person.spot && (
              <button
                key={person.id}
                type="button"
                onClick={() => open(person)}
                aria-label={`Ver detalles de ${person.name}`}
                className={cx(
                  "group absolute top-[39%] flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full",
                  spots[person.spot],
                )}
              >
                <span className="absolute size-7 animate-ping rounded-full bg-white/60" />
                <span className="size-4 rounded-full bg-white shadow" />
                <span
                  className={cx(
                    "pointer-events-none absolute bottom-full mb-1 rounded-card bg-white px-4 py-3 text-left text-sm whitespace-nowrap opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100",
                    person.spot === "left" ? "left-0" : "right-0",
                  )}
                >
                  <span className="block font-semibold text-title">{person.name}</span>
                  <span className="block">{person.specialty}</span>
                </span>
              </button>
            ),
        )}
      </BlurFade>
      {modal}
    </>
  );
}
