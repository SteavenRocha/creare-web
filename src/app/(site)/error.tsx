"use client";

import { Section } from "@/components/ui";

export default function ErrorPage() {
  return (
    <Section className="text-center">
      <h1 className="type-h1">No pudimos cargar esta página.</h1>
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
