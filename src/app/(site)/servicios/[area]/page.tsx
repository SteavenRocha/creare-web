import { ArrowRight, GraduationCap, HeartHandshake, Microscope, Minus, Plus } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BlurFade } from "@/components/blur-fade";
import { FirstVisit } from "@/components/first-visit";
import { Hero } from "@/components/hero";
import { Icon } from "@/components/icons";
import { ClosingBanner, Costs } from "@/components/sections";
import { SlideUpText } from "@/components/slide-up-text";
import { Slider } from "@/components/slider";
import { SpecialistCards } from "@/components/specialists";
import { Button, CardArrow, cx, Heading, heroDelay, Photo, Section, SmartLink } from "@/components/ui";
import { getSite } from "@/content";
import type { Service } from "@/content/types";
import { isPreview } from "@/lib/env";
import { messages, whatsappUrl } from "@/lib/whatsapp";

type Props = { params: Promise<{ area: string }> };

async function findArea({ params }: Props) {
  const { area: slug } = await params;
  const site = await getSite();
  const area = site.areas.find((item) => item.slug === slug);
  return area ? { ...site, area } : null;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const found = await findArea(props);
  if (!found) return {};
  return {
    title: `${found.area.name} en Trujillo`,
    description: found.area.heroText,
    alternates: { canonical: `/servicios/${found.area.slug}` },
  };
}

function ServiceCard({ service, url }: { service: Service; url: string }) {
  return (
    <SmartLink href={url} label={`Consultar por ${service.name} en WhatsApp`} className="group block">
      <div className="relative h-[340px] overflow-hidden rounded-card bg-surface lg:h-[420px]">
        <Photo image={service.image} sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 100vw" />
        <CardArrow label="Consultar" className="absolute right-4 bottom-4" />
      </div>
      <h4 className="type-h5 mt-6">{service.name}</h4>
      <p className="mt-2">{service.text}</p>
    </SmartLink>
  );
}

export default async function AreaPage(props: Props) {
  const found = await findArea(props);
  if (!found) notFound();
  const { area, settings, specialists } = found;
  const appointmentUrl = whatsappUrl(settings.whatsapp, messages.appointment);
  const serviceUrl = whatsappUrl(settings.whatsapp, messages.service(area.name));
  const team = specialists.filter((person) => person.areas.includes(area.slug));

  return (
    <>
      <Hero>
        <Section className="lg:pt-10">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_568px]">
            <div className="max-w-[568px]">
              <SlideUpText as="h1" delay={heroDelay.title} className="type-h1">
                {area.heroTitle}
              </SlideUpText>
              <BlurFade delay={heroDelay.text}>
                <p className="mt-6 text-lg leading-7">{area.heroText}</p>
              </BlurFade>
              <BlurFade delay={heroDelay.buttons} className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Button href={appointmentUrl}>Solicitar cita</Button>
                <Button href="#servicios" variant="secondary">
                  {area.heroCta}
                </Button>
              </BlurFade>
            </div>
            <BlurFade className="relative aspect-square overflow-hidden rounded-card bg-surface">
              <Photo image={area.heroImage} sizes="(min-width: 1024px) 568px, 100vw" priority />
            </BlurFade>
          </div>
        </Section>
      </Hero>

      <Section>
        <Heading center title={area.aboutTitle} />
        <ul className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-2">
          {area.about.map((item, index) => (
            <BlurFade as="li" delay={(index % 2) * 0.1} key={item.title} className="relative h-[600px] overflow-hidden rounded-card bg-primary-50 p-6 sm:h-[696px] sm:p-12">
              <Photo image={item.image} sizes="(min-width: 1024px) 588px, 100vw" className="object-bottom" />
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: `linear-gradient(to bottom, ${item.tint ?? "#ffffff"} 0%, color-mix(in srgb, ${item.tint ?? "#ffffff"} 85%, transparent) 32%, transparent 58%)`,
                }}
              />
              <div className="relative max-w-[440px]">
                <h3 className="type-h4">{item.title}</h3>
                <p className="mt-4 text-[17px] leading-7 text-[#5b5e6b]">{item.text}</p>
              </div>
            </BlurFade>
          ))}
        </ul>
      </Section>

      <Section id="situacion">
        <Heading title="¿Cuál es tu situación?" text={area.situationsText} />
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {area.situations.map((item, index) => (
            <BlurFade as="li" delay={(index % 3) * 0.1} key={item.title}>
              <a href={`#${item.target}`} className="group flex h-full flex-col rounded-card bg-surface p-7 lg:min-h-80 lg:p-8">
                <span className="flex size-14 items-center justify-center rounded-card bg-white text-primary-700">
                  <Icon name={item.icon} />
                </span>
                <h3 className="type-h5 mt-6">{item.title}</h3>
                <p className="mt-3">{item.text}</p>
                <span className="mt-auto flex items-center gap-3 pt-6 font-semibold text-primary-700">
                  {item.cta}
                  <ArrowRight size={20} aria-hidden className="transition-transform group-hover:translate-x-1" />
                </span>
              </a>
            </BlurFade>
          ))}
        </ul>
      </Section>

      <Section id="servicios">
        <Heading title={area.servicesTitle} text={area.servicesText} />
        {area.groups.map((group) => (
          <div key={group.id} id={group.id} className="mt-14 lg:mt-20">
            {group.services.length > 3 ? (
              <Slider label={group.title} heading={<SlideUpText as="h3" className="type-h3">{group.title}</SlideUpText>}>
                {group.services.map((service) => (
                  <li key={service.name} className="w-[82%] shrink-0 snap-start sm:w-[384px]">
                    <ServiceCard service={service} url={serviceUrl} />
                  </li>
                ))}
              </Slider>
            ) : (
              <>
                <SlideUpText as="h3" className="type-h3">
                  {group.title}
                </SlideUpText>
                <ul className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3">
                  {group.services.map((service, index) => (
                    <BlurFade as="li" delay={(index % 3) * 0.1} key={service.name}>
                      <ServiceCard service={service} url={serviceUrl} />
                    </BlurFade>
                  ))}
                </ul>
              </>
            )}
          </div>
        ))}
      </Section>

      <Section id="estudios">
        <Heading title={area.studiesTitle} text={area.studiesText} />
        <BlurFade>
          <ul className="mt-10 flex flex-wrap gap-4 lg:gap-8">
            {area.studies.map((name) => (
              <li key={name} className="flex min-h-[60px] items-center gap-3 rounded-card bg-surface px-6 text-lg font-medium text-title">
                <Microscope size={24} strokeWidth={1.5} className="text-primary-700" aria-hidden />
                {name}
              </li>
            ))}
          </ul>
        </BlurFade>
      </Section>

      <FirstVisit question={area.chatQuestion} appointmentUrl={appointmentUrl} />

      <Section id="confianza">
        <Heading title="¿Por qué confiar en CREARE?" text={area.trustText} />
        <ul className="mt-10 grid gap-6 md:grid-cols-3 lg:mt-14">
          {[
            {
              title: "Formación especializada",
              text: area.trainingText,
              style: "bg-surface",
              foot: (
                <div>
                  <span className="flex size-24 items-center justify-center rounded-full bg-primary-700 text-white ring-1 ring-white ring-offset-4 ring-offset-primary-700">
                    <GraduationCap size={44} strokeWidth={1.5} aria-hidden />
                  </span>
                  {isPreview && (
                    <p className="mt-5">
                      <span className="block font-medium text-title">Nombre de la institución</span>
                      Logo provisional
                    </p>
                  )}
                </div>
              ),
            },
            {
              title: "Atención basada en la ciencia",
              text: "Cada recomendación parte de una evaluación médica y de evidencia científica.",
              style: "bg-[#362445] text-white",
              foot: null,
            },
            {
              title: "Atención personalizada",
              text: "Escuchamos tu historia y te explicamos tus opciones con claridad y sin presiones.",
              style: "bg-primary-50",
              foot: (
                <div className="flex items-center gap-4">
                  <span className="flex size-20 shrink-0 items-center justify-center rounded-full bg-primary-700 text-white">
                    <HeartHandshake size={34} strokeWidth={1.5} aria-hidden />
                  </span>
                  <p>
                    <span className="block text-lg font-medium text-title">Sin presiones</span>
                    Decides a tu propio ritmo
                  </p>
                </div>
              ),
            },
          ].map((card, index) => (
            <BlurFade
              as="li"
              delay={index * 0.1}
              key={card.title}
              className={cx("relative flex h-[420px] flex-col justify-between overflow-hidden rounded-card p-7 lg:h-[520px] lg:p-10", card.style)}
            >
              {!card.foot && (
                <>
                  <Image src="/images/inicio/area-fertilidad.webp" alt="" fill sizes="(min-width: 768px) 384px, 100vw" className="object-cover" />
                  <div className="absolute inset-0 bg-linear-to-b from-[#362445]/95 via-[#362445]/70 to-transparent" />
                </>
              )}
              <div className="relative">
                <h3 className={cx("type-h4", !card.foot && "text-white")}>{card.title}</h3>
                <p className="mt-4">{card.text}</p>
              </div>
              {card.foot}
            </BlurFade>
          ))}
        </ul>
      </Section>

      {team.length > 0 && (
        <Section id="especialistas">
          <Heading
            title="Conoce a nuestros especialistas."
            text="Conoce quién te atenderá, su especialidad y su formación antes de tu primera consulta."
          />
          <SpecialistCards people={team} whatsapp={settings.whatsapp} />
        </Section>
      )}

      <Costs
        title="Costos claros desde el inicio."
        text={area.costsText}
        items={area.costs}
        url={whatsappUrl(settings.whatsapp, messages.costs)}
      />

      {area.faqs.length > 0 && (
        <Section id="preguntas">
          <div className="grid gap-10 lg:grid-cols-[1fr_608px]">
            <Heading title="Preguntas frecuentes." text="Resolvemos las dudas más comunes antes de tu primera consulta." />
            <BlurFade delay={0.1} className="space-y-4">
              {area.faqs.map((faq, index) => (
                <details key={faq.question} open={index === 0} className="group rounded-card bg-surface open:bg-primary-50">
                  <summary className="flex list-none items-center justify-between gap-4 rounded-card p-6 font-display text-lg font-medium text-title [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <Plus size={22} className="shrink-0 text-primary-700 group-open:hidden" aria-hidden />
                    <Minus size={22} className="hidden shrink-0 text-primary-700 group-open:block" aria-hidden />
                  </summary>
                  <p className="-mt-1 px-6 pb-6 whitespace-pre-line">
                    {faq.answer || "Respuesta por validar con el equipo médico."}
                  </p>
                </details>
              ))}
            </BlurFade>
          </div>
        </Section>
      )}

      <ClosingBanner
        text="Conversemos por WhatsApp. Escribir no confirma una cita: el equipo de CREARE coordinará contigo la fecha y la hora."
        url={serviceUrl}
      />
    </>
  );
}
