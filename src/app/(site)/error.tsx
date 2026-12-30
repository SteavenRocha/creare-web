"use client";

import { SlideUpText } from "@/components/slide-up-text";
import { Section } from "@/components/ui";

export default function ErrorPage() {
  return (
    <Section className="text-center">
      <SlideUpText as="h1" className="type-display">
        No pudimos cargar esta página.
      </SlideUpText>
      <p className="mt-5 text-lg leading-7">Vuelve a intentarlo en unos minutos.</p>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="mt-8 h-14 rounded-full bg-primary-700 px-7 font-semibold text-white hover:bg-primary-800"
      >
        Volver a intentar
      </button>
    </Section>
  );
}
