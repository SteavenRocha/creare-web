import type { Metadata } from "next";
import Image from "next/image";
import { BlurFade } from "@/components/blur-fade";
import { Hero } from "@/components/hero";
import { History } from "@/components/history";
import { Icon } from "@/components/icons";
import { ClosingBanner, Partners, Testimonials } from "@/components/sections";
import { SlideUpText } from "@/components/slide-up-text";
import { SpecialistCards } from "@/components/specialists";
import { Heading, heroDelay, Photo, PhotoLabel, Section } from "@/components/ui";
import { getSite } from "@/content";
import { messages, whatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Nosotros",
  description: "Conoce a CREARE, su equipo, sus valores y sus espacios de atención en Trujillo.",
  alternates: { canonical: "/nosotros" },
};

export default async function AboutPage() {
  const { settings, about, specialists, testimonials, partners } = await getSite();
  return (
    <>
      <Hero>
        <section className="overflow-hidden pt-14 pb-14 text-center lg:pt-20 lg:pb-24">
          <div className="px-5 sm:px-6">
            <SlideUpText as="h1" delay={heroDelay.title} className="type-display mx-auto max-w-[760px]">
              {about.heroTitle}
            </SlideUpText>
            <BlurFade delay={heroDelay.text}>
              <p className="mx-auto mt-6 max-w-[584px] text-pretty text-lg leading-7">{about.heroText}</p>
            </BlurFade>
          </div>
          <ul className="no-scrollbar mt-12 flex snap-x gap-4 overflow-x-auto px-5 lg:mt-16 lg:justify-center lg:gap-6 lg:overflow-visible">
            {about.gallery.map((image, index) => (
              <BlurFade as="li" delay={index * 0.1} key={image.src} className="relative size-[280px] shrink-0 snap-center overflow-hidden rounded-card bg-surface lg:size-[400px]">
                <Photo image={image} sizes="400px" priority />
              </BlurFade>
            ))}
          </ul>
        </section>
      </Hero>

      <Section id="historia">
        <Heading title={about.historyTitle} text={about.historyText} />
        <History milestones={about.milestones} />
      </Section>

      {specialists.length > 0 && (
        <Section id="equipo">
          <Heading
            title="Las personas detrás de CREARE."
            text="Conoce a quienes fundaron CREARE, su especialidad y su formación."
          />
          <SpecialistCards people={specialists} whatsapp={settings.whatsapp} />
        </Section>
      )}

      <Section id="mision">
        <Heading title="Lo que nos mueve, lo que queremos construir." className="lg:max-w-[596px]" />
        <div className="mt-10 grid gap-6 md:grid-cols-[1fr_331px_1fr] lg:mt-14">
          <BlurFade className="rounded-card bg-surface p-7 lg:p-10">
            <h3 className="type-h3">Nuestra misión</h3>
            <p className="mt-5 text-lg leading-7">{about.mission}</p>
          </BlurFade>
          <BlurFade delay={0.1} className="relative h-[320px] overflow-hidden rounded-card md:h-[400px]">
            <Image src="/images/nosotros/manos.webp" alt="" fill sizes="(min-width: 768px) 331px, 100vw" className="object-cover" />
          </BlurFade>
          <BlurFade delay={0.2} className="rounded-card bg-surface p-7 lg:p-10">
            <h3 className="type-h3">Nuestra visión</h3>
            <p className="mt-5 text-lg leading-7">{about.vision}</p>
          </BlurFade>
        </div>
      </Section>

      <Section id="valores">
        <Heading title="Nuestros valores." text="Así trabajamos en cada consulta." />
        <ul className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-2 lg:gap-y-12">
          {about.values.map((value, index) => (
            <BlurFade as="li" delay={(index % 2) * 0.1} key={value.title} className="flex items-center gap-6">
              <span className="flex size-24 shrink-0 items-center justify-center rounded-card bg-surface text-primary-700 sm:size-[180px]">
                <span className="flex size-16 items-center justify-center rounded-card bg-white shadow-md sm:size-[90px]">
                  <Icon name={value.icon} size={40} />
                </span>
              </span>
              <div>
                <h3 className="type-h5">{value.title}</h3>
                <p className="mt-2">{value.text}</p>
              </div>
            </BlurFade>
          ))}
        </ul>
      </Section>

      <Section>
        <BlurFade>
          <figure className="relative grid overflow-hidden rounded-card bg-primary-50 px-6 pt-10 sm:px-10 lg:h-[520px] lg:grid-cols-[1fr_371px] lg:gap-16 lg:px-16 lg:pt-4">
            <div className="self-center lg:pb-6">
              <blockquote className="text-xl leading-8 font-medium text-title lg:text-[28px] lg:leading-9">“{about.quote}”</blockquote>
              <figcaption className="mt-8 lg:mt-14">
                <span className="block text-xl font-medium text-primary-800">{about.quoteAuthor}</span>
                <span className="mt-1 block text-lg">{about.quoteRole}</span>
              </figcaption>
            </div>
            <div className="relative mt-8 h-[360px] lg:mt-0 lg:h-full">
              <Photo image={about.quoteImage} sizes="371px" className="object-contain object-bottom" />
            </div>
          </figure>
        </BlurFade>
      </Section>

      <Section id="espacios">
        <Heading title="Conoce nuestros espacios." text="Así son los lugares donde te recibimos y te atendemos." />
        <ul className="mt-10 grid gap-6 md:grid-cols-3 lg:mt-14">
          {about.places.map((place, index) => (
            <BlurFade as="li" delay={(index % 3) * 0.1} key={place.label} className="relative h-[320px] overflow-hidden rounded-card bg-surface lg:h-[420px]">
              <Photo image={place.image} sizes="(min-width: 768px) 384px, 100vw" />
              <PhotoLabel className="bottom-4 left-4">{place.label}</PhotoLabel>
            </BlurFade>
          ))}
        </ul>
        {about.procedures.length > 0 && (
          <BlurFade className="mt-10 rounded-card bg-surface p-7 lg:mt-14 lg:p-10">
            <h3 className="type-h4">¿Dónde se realizan los procedimientos?</h3>
            <dl className="mt-7 grid gap-7 md:grid-cols-3 lg:gap-14">
              {about.procedures.map((item) => (
                <div key={item.title}>
                  <dt className="font-display text-xl font-medium text-primary-700">{item.title}</dt>
                  <dd className="mt-2">{item.text}</dd>
                </div>
              ))}
            </dl>
          </BlurFade>
        )}
      </Section>

      {partners.length > 0 && (
        <Section id="respaldo">
          <Heading
            title="Respaldo que puedes comprobar."
            text="Acreditaciones, sociedades médicas e instituciones con las que trabajamos."
            className="[&>h2]:max-w-[560px]"
          />
          <BlurFade className="mt-10 lg:mt-14">
            <Partners
            partners={[
              ...partners.filter((partner) => partner.kind === "respaldo"),
              ...partners.filter((partner) => partner.kind === "convenio"),
            ].slice(0, 8)}
            />
          </BlurFade>
        </Section>
      )}

      <Testimonials items={testimonials} />

      <ClosingBanner
        text="Conversemos. Estamos aquí para escucharte, resolver tus dudas y orientarte para que puedas dar el primer paso con claridad y confianza."
        url={whatsappUrl(settings.whatsapp, messages.info)}
      />
    </>
  );
}
