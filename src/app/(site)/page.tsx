import { Check, Clock, GraduationCap, MapPin, Podcast } from "lucide-react";
import Image from "next/image";
import type { Metadata } from "next";
import { BlurFade } from "@/components/blur-fade";
import { FirstVisit } from "@/components/first-visit";
import { Hero } from "@/components/hero";
import { BrandIcon } from "@/components/icons";
import { ReferenceMap } from "@/components/map";
import { Bubble, Phone } from "@/components/phone";
import { Costs, Testimonials } from "@/components/sections";
import { SlideUpText } from "@/components/slide-up-text";
import { Socials } from "@/components/socials";
import { TeamPhoto } from "@/components/specialists";
import { Button, CardArrow, cx, Heading, heroDelay, Photo, PhotoLabel, Section, SmartLink } from "@/components/ui";
import { getSite } from "@/content";
import { isPreview } from "@/lib/env";
import { formatPhone, messages, whatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const costs = [
  { title: "Primera consulta", text: "Te informamos la tarifa vigente y qué incluye antes de tu cita." },
  { title: "Tratamientos", text: "Te explicamos el costo referencial y qué factores pueden modificarlo." },
  { title: "Pago y financiamiento", text: "Consulta los medios de pago y las opciones de financiamiento vigentes." },
];

// Anchos de la retícula de 12 columnas: angosta, ancha, ancha, angosta…
const wide = (index: number) => [1, 2, 5].includes(index % 6);

export default async function HomePage() {
  const { settings, home, areas, specialists, testimonials, partners } = await getSite();
  const appointmentUrl = whatsappUrl(settings.whatsapp, messages.appointment);
  const infoUrl = whatsappUrl(settings.whatsapp, messages.info);
  const showStats = isPreview || home.statsConfirmed;
  const points = [
    "Formación especializada en reproducción asistida.",
    showStats && "Trayectoria y experiencia internacional.",
    "Atención cercana y personalizada.",
  ].filter(Boolean);

  return (
    <>
      <Hero>
        <section className="overflow-x-clip px-5 pt-14 pb-14 text-center sm:px-6 lg:pt-20 lg:pb-24">
          <SlideUpText as="h1" delay={heroDelay.title} className="type-display mx-auto max-w-[900px]">
            {home.heroTitle}
          </SlideUpText>
          <BlurFade delay={heroDelay.text}>
            <p className="mx-auto mt-6 max-w-[584px] text-pretty text-lg leading-7">{home.heroText}</p>
          </BlurFade>
          <BlurFade delay={heroDelay.buttons} className="mt-8 flex flex-col justify-center gap-4 sm:flex-row sm:gap-6">
            <Button href={appointmentUrl}>Solicitar cita</Button>
            <Button href="#areas" variant="secondary">
              Explorar servicios
            </Button>
          </BlurFade>
          <div className="relative mt-12 lg:mt-16">
            <div className="absolute -inset-x-6 top-1/2 h-px bg-primary-200" aria-hidden />
            <BlurFade className="relative mx-auto aspect-[4/5] max-w-[1200px] overflow-hidden rounded-panel bg-surface sm:aspect-video">
              <Photo image={home.heroImage} sizes="(min-width: 1200px) 1200px, 100vw" priority className="max-sm:object-[62%_50%]" />
            </BlurFade>
          </div>
        </section>
      </Hero>

      <Section id="areas">
        <Heading
          center
          title="Conoce nuestras áreas de atención."
          text="Cuidamos tu salud reproductiva y ginecológica con atención especializada en cada etapa de tu vida."
        />
        <ul className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-3 lg:mt-16">
          {areas.map((area, index) => (
            <BlurFade as="li" delay={index * 0.1} key={area.slug}>
              <SmartLink href={`/servicios/${area.slug}`} className="group block" label={`Conocer más sobre ${area.name}`}>
                <div className="relative h-[340px] overflow-hidden rounded-card bg-surface lg:h-[420px]">
                  <Photo image={area.cardImage} sizes="(min-width: 768px) 384px, 100vw" />
                  <CardArrow label="Conocer más" className="absolute right-4 bottom-4" />
                </div>
                <h3 className="type-h4 mt-6">{area.name}</h3>
              </SmartLink>
              <p className="mt-3">{area.summary}</p>
              <h4 className="mt-5 font-sans text-base">Servicios destacados:</h4>
              <ul className="mt-3 flex flex-wrap gap-2">
                {area.highlights.map((name) => (
                  <li key={name} className="rounded-full bg-primary-50 px-3.5 py-1.5 text-sm font-medium text-primary-700">
                    {name}
                  </li>
                ))}
              </ul>
            </BlurFade>
          ))}
        </ul>
      </Section>

      <Section id="situacion">
        <Heading
          title="¿Cuál es tu situación?"
          text="Cada historia es diferente. Elige la que más se parezca a la tuya y te mostramos por dónde empezar."
        />
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-[464px_224px_minmax(0,1fr)]">
          {home.situations.map((item, index) => (
            <BlurFade
              as="li"
              key={item.title}
              className={cx(
                wide(index) ? "lg:col-span-2" : "lg:col-span-1",
                index % 6 === 3 && "lg:col-start-3",
              )}
            >
              <SmartLink
                href={item.href}
                className="group relative flex h-[340px] flex-col justify-between overflow-hidden rounded-card bg-primary-50 p-6 lg:h-[380px] lg:p-9"
              >
                {/* En pantallas angostas la foto ancha baja para no quedar detrás del texto. */}
                <div className={cx("absolute inset-0", wide(index) && "max-lg:top-32 max-lg:mask-t-from-80%")}>
                  <Photo
                    image={item.image}
                    sizes={wide(index) ? "(min-width: 1024px) 712px, 100vw" : "(min-width: 1024px) 464px, 100vw"}
                    className="object-right"
                  />
                </div>
                <div className={cx("relative", wide(index) ? "lg:max-w-[360px]" : "max-w-[390px]")}>
                  <h3 className="type-h4">{item.title}</h3>
                  <p className="mt-2 max-w-[300px]">{item.text}</p>
                </div>
                <CardArrow label="Conocer opciones" className="relative self-start" />
              </SmartLink>
            </BlurFade>
          ))}
          <BlurFade as="li" className="lg:col-span-2">
            <SmartLink
              href={infoUrl}
              className="group relative flex h-[340px] flex-col justify-between overflow-hidden rounded-card bg-primary-50 p-6 lg:h-[380px] lg:p-9"
            >
              <div className="relative max-w-[280px]">
                <h3 className="type-h4">No sé por dónde empezar</h3>
                <p className="mt-2">Cuéntanos tu caso y te ayudamos a dar el primer paso.</p>
              </div>
              <CardArrow label="Escribir por WhatsApp" className="relative z-10 self-start" />
              <Phone className="absolute top-11 right-5 hidden h-[600px] w-[292px] sm:block md:hidden lg:block">
                <Bubble mine>Hola, no sé por dónde empezar.</Bubble>
                <Bubble>¡Hola! Gracias por escribirnos. Cuéntanos tu caso y te orientamos.</Bubble>
                <Bubble mine>¿Cómo solicito una cita?</Bubble>
              </Phone>
            </SmartLink>
          </BlurFade>
        </ul>
      </Section>

      <Section id="especialistas">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_560px]">
          <div className="max-w-[560px]">
            <SlideUpText className="type-h2">Conoce a nuestros especialistas.</SlideUpText>
            <BlurFade delay={0.15}>
              <p className="mt-4 text-lg leading-7">
                Conoce quién te atenderá, su especialidad y su formación antes de tu primera consulta.
              </p>
              <ul className="mt-8 space-y-4">
                {points.map((point) => (
                  <li key={String(point)} className="flex items-center gap-4 text-title">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary-200 text-secondary-700">
                      <Check size={16} aria-hidden />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <Button href="/nosotros#equipo" className="mt-9">
                Conocer equipo médico
              </Button>
            </BlurFade>
          </div>
          <TeamPhoto image={home.specialistsPhoto} people={specialists} whatsapp={settings.whatsapp} />
        </div>
      </Section>

      <Section id="confianza">
        <Heading center title="¿Por qué confiar en CREARE?" text={home.trustText} className="lg:max-w-[640px]" />
        <BlurFade className="mt-6 text-center">
          <Button href="/nosotros" variant="secondary">
            Conoce CREARE
          </Button>
        </BlurFade>
        <ul className="mt-10 grid gap-6 md:grid-cols-3 lg:mt-14">
          <BlurFade as="li" className="relative h-[540px] overflow-hidden rounded-card bg-surface p-7 text-xl text-title md:h-[560px] md:text-lg lg:h-[580px] lg:text-2xl">
            <Image src="/images/inicio/laboratorio.webp" alt="" fill sizes="(min-width: 768px) 384px, 100vw" className="object-cover object-bottom" />
            <div className="relative font-medium">
              <h3 className="font-sans text-lg text-primary-700">Trayectoria</h3>
              {showStats && home.years ? (
                <p className="mt-4">
                  Más de
                  <strong className="block text-4xl font-semibold lg:text-[40px] lg:leading-[48px]">{home.years} años</strong>
                  de experiencia en medicina reproductiva.
                </p>
              ) : (
                <p className="mt-4">Un equipo dedicado a la medicina reproductiva.</p>
              )}
            </div>
          </BlurFade>
          <BlurFade as="li" delay={0.1} className="relative flex h-[460px] items-end overflow-hidden rounded-card bg-primary-900 p-7 text-xl text-white md:h-[560px] md:text-lg lg:h-[580px] lg:text-2xl">
            <Image src="/images/inicio/consulta.webp" alt="" fill sizes="(min-width: 768px) 384px, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-[#3a2620]/90 to-transparent to-60%" />
            <p className="relative font-medium">
              {showStats && home.patients ? (
                <>
                  Más de
                  <strong className="block text-4xl font-semibold lg:text-[40px] lg:leading-[48px]">{home.patients}</strong>
                  pacientes atendidos con dedicación y atención especializada.
                </>
              ) : (
                "Atención especializada, con dedicación a cada paciente."
              )}
            </p>
          </BlurFade>
          <BlurFade as="li" delay={0.2} className="flex h-[360px] flex-col justify-between rounded-card bg-surface p-7 md:h-[560px] lg:h-[580px]">
            <div>
              <h3 className="font-sans text-lg text-primary-700">Respaldo</h3>
              <p className="mt-4 text-xl font-medium text-title lg:text-2xl">Formación y credenciales que puedes comprobar.</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="flex size-20 shrink-0 items-center justify-center rounded-full bg-primary-700 text-white ring-1 ring-white ring-offset-4 ring-offset-primary-700">
                <GraduationCap size={34} strokeWidth={1.5} aria-hidden />
              </span>
              {isPreview && (
                <p>
                  <span className="block font-medium text-title">Institución</span>
                  Logo por confirmar
                </p>
              )}
            </div>
          </BlurFade>
        </ul>
      </Section>

      <FirstVisit question="Hola, quisiera información sobre la primera consulta." appointmentUrl={appointmentUrl} />

      <Costs
        title="¿Cuánto cuesta empezar?"
        text="Todo parte de la primera consulta. Escríbenos y te informamos la tarifa y qué incluye, sin compromiso."
        items={costs}
        url={whatsappUrl(settings.whatsapp, messages.costs)}
        partners={partners.filter((partner) => partner.kind === "convenio")}
      />

      <Testimonials items={testimonials} />

      {(isPreview || settings.podcastUrl) && (
        <Section id="podcast">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Heading
              className="lg:max-w-[600px]"
              title="Conecta con CREARE."
              text="Compartimos información, experiencias y consejos de nuestros especialistas."
            />
            <BlurFade>
              <Socials settings={settings} tiles />
            </BlurFade>
          </div>
          <BlurFade className="relative mt-10 flex min-h-[520px] overflow-hidden rounded-panel bg-primary-600 p-6 sm:p-9 lg:mt-14 lg:min-h-[460px] lg:items-center">
            <Image
              src="/images/inicio/podcast.webp"
              alt=""
              fill
              sizes="(min-width: 1200px) 1200px, 100vw"
              className="object-cover object-[88%_50%]"
            />
            <div className="absolute inset-0 bg-linear-to-b from-primary-700 via-primary-700/85 to-transparent lg:hidden" />
            <div className="relative max-w-[540px] text-white">
              <p className="inline-block rounded-full bg-primary-100 px-3 py-1 text-sm font-medium text-primary-800">Nuevo</p>
              <h3 className="type-h2 mt-2 flex items-center gap-4 text-white">
                <SlideUpText as="span" delay={0.3}>
                  Podcast CREARE
                </SlideUpText>
                <Podcast size={36} strokeWidth={1.5} className="shrink-0" aria-hidden />
              </h3>
              <p className="mt-4 text-lg leading-7">
                {settings.podcastEpisode ||
                  "Conversaciones con especialistas, respuestas a tus dudas y una mirada más cercana a la salud reproductiva."}
              </p>
              {settings.podcastUrl ? (
                <Button href={settings.podcastUrl} variant="light" icon={<BrandIcon name="spotify" size={24} className="text-[#1ed760]" />} className="mt-7">
                  Escuchar en Spotify
                </Button>
              ) : (
                <p className="mt-7 inline-flex h-14 items-center rounded-full bg-white px-6 text-sm font-semibold whitespace-nowrap text-primary-700 sm:text-base">
                  Enlace de Spotify por confirmar
                </p>
              )}
            </div>
          </BlurFade>
        </Section>
      )}

      <Section id="contacto">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_688px]">
          <div>
            <SlideUpText className="type-h2">Encuéntranos en Trujillo.</SlideUpText>
            <BlurFade delay={0.15}>
              <ul className="mt-8 space-y-6">
                {[
                  { icon: <MapPin strokeWidth={1.5} aria-hidden />, title: "Dirección", text: settings.address },
                  {
                    icon: <Clock strokeWidth={1.5} aria-hidden />,
                    title: "Horario de atención",
                    text: settings.hours ?? (isPreview ? "Por confirmar con CREARE" : ""),
                  },
                  {
                    icon: <BrandIcon name="whatsapp" size={24} />,
                    title: "WhatsApp",
                    text: formatPhone(settings.whatsapp),
                    href: infoUrl,
                  },
                ]
                  .filter((row) => row.text)
                  .map((row) => (
                    <li key={row.title} className="flex items-center gap-5">
                      <span className="flex size-14 shrink-0 items-center justify-center rounded-card bg-primary-50 text-primary-700">
                        {row.icon}
                      </span>
                      <div>
                        <h3 className="type-h6">{row.title}</h3>
                        {row.href ? (
                          <SmartLink href={row.href} className="underline-offset-4 hover:underline">
                            {row.text}
                          </SmartLink>
                        ) : (
                          <p className="whitespace-pre-line">{row.text}</p>
                        )}
                      </div>
                    </li>
                  ))}
              </ul>
              <Button href={settings.mapsUrl} variant="secondary" className="mt-9">
                Cómo llegar
              </Button>
            </BlurFade>
          </div>
          <BlurFade delay={0.1} className="grid h-[420px] grid-cols-2 grid-rows-2 gap-3 sm:h-[560px] sm:gap-6">
            <div className="relative row-span-2 overflow-hidden rounded-card bg-surface">
              <Image src="/images/inicio/edificio.webp" alt="Edificio donde se encuentra CREARE" fill sizes="(min-width: 1024px) 332px, 50vw" className="object-cover" />
              <PhotoLabel className="bottom-4 left-4">Edificio</PhotoLabel>
            </div>
            <div className="relative overflow-hidden rounded-card">
              <ReferenceMap />
              <PhotoLabel className="bottom-4 left-4">Mapa referencial</PhotoLabel>
            </div>
            <div className="relative overflow-hidden rounded-card bg-surface">
              <Image src="/images/inicio/recepcion.webp" alt="Recepción de CREARE" fill sizes="(min-width: 1024px) 332px, 50vw" className="object-cover" />
              <PhotoLabel className="top-4 left-4">Recepción</PhotoLabel>
            </div>
          </BlurFade>
        </div>
      </Section>

      <Section className="text-center">
        <SlideUpText className="mx-auto max-w-[620px] font-display text-[clamp(2.125rem,1.4rem+2.8vw,3.5rem)] leading-[1.14] font-normal text-title">
          Da el primer paso, a tu propio ritmo.
        </SlideUpText>
        <BlurFade delay={0.15}>
          <p className="mx-auto mt-5 max-w-[528px] text-lg leading-7">
            Cuéntanos qué necesitas por WhatsApp. Escribir no confirma una cita: el equipo de CREARE coordinará contigo la
            fecha y la hora.
          </p>
          <Button href={infoUrl} icon={<BrandIcon name="whatsapp" />} className="mt-8">
            Escríbenos por WhatsApp
          </Button>
        </BlurFade>
      </Section>
    </>
  );
}
