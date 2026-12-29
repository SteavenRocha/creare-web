"use client";

import Image from "next/image";
import { type KeyboardEvent, type ReactNode, useRef, useState } from "react";
import { BlurFade } from "./blur-fade";
import { Bubble, Phone } from "./phone";
import { SlideUpText } from "./slide-up-text";
import { Button, cx, PhotoLabel, Section } from "./ui";

const steps = [
  { title: "Escríbenos", text: "Cuéntanos por WhatsApp qué necesitas. No tienes que compartir información médica." },
  { title: "Confirmamos tu cita", text: "CREARE te confirma por el mismo canal la fecha y la hora." },
  { title: "Conversamos y evaluamos", text: "El especialista escucha tu historia y resuelve tus dudas." },
  { title: "Conoces los siguientes pasos", text: "Recibes orientación para decidir a tu propio ritmo." },
];

const Note = ({ children }: { children: ReactNode }) => (
  <div className="w-[88%] rounded-card bg-white p-4 text-sm">{children}</div>
);

export function FirstVisit({ question, appointmentUrl }: { question: string; appointmentUrl: string }) {
  const [current, setCurrent] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent) => {
    const move = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (!move) return;
    event.preventDefault();
    const next = (current + move + steps.length) % steps.length;
    setCurrent(next);
    tabs.current[next]?.focus();
  };

  const chats = [
    <>
      <Bubble mine>{question}</Bubble>
      <Bubble>¡Hola! Gracias por escribirnos. ¿Qué te gustaría saber?</Bubble>
      <Bubble mine>¿Cómo solicito una cita?</Bubble>
      <Bubble>Te ayudamos por aquí. Primero revisamos la disponibilidad.</Bubble>
      <Bubble mine>¡Gracias!</Bubble>
    </>,
    <>
      <Bubble>Ya revisamos la disponibilidad. ¿Te parece bien este horario?</Bubble>
      <Bubble mine>Sí, me parece bien.</Bubble>
      <Note>
        <p className="text-xs font-semibold text-primary-700">Confirmada por CREARE</p>
        <p className="mt-1 font-semibold">Tu primera consulta</p>
        <p className="mt-3 text-body">Fecha: el día que acordamos</p>
        <p className="mt-1 text-body">Hora: la hora que acordamos</p>
        <p className="mt-1 text-body">Lugar: CREARE, Trujillo</p>
      </Note>
    </>,
    null,
    <>
      <Bubble>Gracias por tu visita. Te dejamos un recordatorio.</Bubble>
      <Note>
        <p className="font-semibold">Tus siguientes pasos</p>
        <ul className="mt-3 list-disc space-y-2 pl-4 text-body">
          <li>Revisar lo conversado con tu especialista</li>
          <li>Anotar las dudas que te queden</li>
          <li>Decidir a tu propio ritmo</li>
        </ul>
      </Note>
      <Bubble mine>Si tengo dudas, ¿les escribo por aquí?</Bubble>
      <Bubble>Sí, con gusto te orientamos.</Bubble>
    </>,
  ];

  return (
    <Section id="primera-consulta">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-6">
        <div className="lg:pr-20">
          <SlideUpText className="type-h2">Así es tu primera consulta.</SlideUpText>
          <BlurFade delay={0.15}>
            <p className="mt-4 text-lg leading-7">Saber qué va a pasar ayuda a dar el primer paso con tranquilidad.</p>
            <div role="tablist" aria-label="Pasos de la primera consulta" aria-orientation="vertical" className="my-10" onKeyDown={onKeyDown}>
              {steps.map((step, index) => {
                const active = index === current;
                return (
                  <button
                    key={step.title}
                    ref={(node) => {
                      tabs.current[index] = node;
                    }}
                    type="button"
                    role="tab"
                    id={`paso-${index}`}
                    aria-selected={active}
                    aria-controls="paso-panel"
                    tabIndex={active ? 0 : -1}
                    onClick={() => setCurrent(index)}
                    className={cx(
                      "block w-full border-l-[3px] py-3 pl-8 text-left transition-colors",
                      active ? "border-primary-700" : "border-primary-100 hover:border-primary-300",
                    )}
                  >
                    <span className={cx("type-h5 block font-display font-medium", active ? "text-primary-700" : "text-title")}>
                      {index + 1}. {step.title}
                    </span>
                    <span className="mt-2 block">{step.text}</span>
                  </button>
                );
              })}
            </div>
            <Button href={appointmentUrl} variant="secondary">
              Solicitar cita
            </Button>
          </BlurFade>
        </div>
        <BlurFade delay={0.1}>
          <div
            id="paso-panel"
            role="tabpanel"
            aria-labelledby={`paso-${current}`}
            className="relative h-[520px] overflow-hidden rounded-card bg-primary-100 lg:h-[720px]"
          >
            {chats.map((chat, index) => (
              <div key={steps[index].title} aria-hidden={index !== current} className="swap">
                {chat ? (
                  <Phone className="mx-auto mt-10 h-[744px] w-[300px] lg:mt-16 lg:w-[348px]">{chat}</Phone>
                ) : (
                  <>
                    <Image
                      src="/images/inicio/consulta.webp"
                      alt="Una especialista conversa con una paciente"
                      fill
                      sizes="(min-width: 1024px) 588px, 100vw"
                      className="object-cover"
                    />
                    <PhotoLabel className="bottom-6 left-6">Consulta presencial en CREARE, Trujillo</PhotoLabel>
                  </>
                )}
              </div>
            ))}
          </div>
        </BlurFade>
      </div>
    </Section>
  );
}
