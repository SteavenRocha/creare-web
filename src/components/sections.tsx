import { Quote } from "lucide-react";
import Image from "next/image";
import type { Partner, Testimonial, TextItem } from "@/content/types";
import { isPreview } from "@/lib/env";
import { BlurFade } from "./blur-fade";
import { BrandIcon, Icon } from "./icons";
import { SlideUpText } from "./slide-up-text";
import { Slider } from "./slider";
import { Button, cx, Heading, Photo, Section, SmartLink } from "./ui";

const costIcons = ["stethoscope", "clipboard", "credit-card"];

export function Costs({
  title,
  text,
  items,
  url,
  partners = [],
}: {
  title: string;
  text: string;
  items: TextItem[];
  url: string;
  partners?: Partner[];
}) {
  return (
    <Section id="costos">
      <div className="grid gap-10 lg:grid-cols-[1fr_608px]">
        <div className="lg:pr-10">
          <SlideUpText className="type-h3">{title}</SlideUpText>
          <BlurFade delay={0.15}>
            <p className="mt-4">{text}</p>
            <Button href={url} icon={<BrandIcon name="whatsapp" size={24} />} className="mt-8">
              Consultar costos
            </Button>
          </BlurFade>
        </div>
        <BlurFade delay={0.1}>
          <ul className="divide-y divide-primary-200 rounded-card bg-surface px-5 py-2 sm:px-10 sm:py-4">
            {items.map((item, index) => (
              <li key={item.title} className="flex gap-5 py-6">
                <span className="flex size-14 shrink-0 items-center justify-center rounded-card bg-white text-primary-700">
                  <Icon name={costIcons[index] ?? "clipboard"} />
                </span>
                <div>
                  <h3 className="type-h6">{item.title}</h3>
                  <p className="mt-2">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </BlurFade>
      </div>
      {partners.length > 0 && (
        <BlurFade className="mt-14">
          <h3 className="type-h6">Convenios institucionales y bancarios</h3>
          <Partners partners={partners} />
        </BlurFade>
      )}
    </Section>
  );
}

export function Partners({ partners }: { partners: Partner[] }) {
  return (
    <ul className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
      {partners.map((partner) => {
        const logo = partner.logo ? (
          <span className="relative block h-14 w-full">
            <Image src={partner.logo.src} alt={partner.name} fill sizes="240px" className="object-contain" />
          </span>
        ) : (
          partner.name
        );
        return (
          <li
            key={partner.id}
            className={cx(
              "flex h-24 items-center justify-center rounded-card border p-5 text-center text-sm",
              partner.logo ? "border-line" : "border-dashed border-primary-200",
            )}
          >
            {partner.url ? (
              <SmartLink href={partner.url} className="block w-full">
                {logo}
              </SmartLink>
            ) : (
              logo
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function Testimonials({ items }: { items: Testimonial[] }) {
  if (!items.length) return null;
  return (
    <section id="testimonios" className="py-14 lg:py-24">
      <Slider
        wide
        label="Testimonios"
        heading={
          <Heading
            className="lg:max-w-[600px]"
            title="Historias que inspiran."
            text="Conoce las experiencias de quienes confiaron en nosotros para acompañarlos en una de las etapas más importantes de sus vidas."
          />
        }
      >
        {items.map((item) => (
          <li key={item.id} className="w-[86%] shrink-0 snap-start rounded-card bg-surface p-7 sm:w-[420px] lg:w-[calc((100%-24px)/2)] lg:px-14 lg:py-12">
            <figure>
              <Quote size={44} strokeWidth={1} className="rotate-180 text-primary-300" aria-hidden />
              <blockquote className="mt-6 text-lg font-medium leading-7 text-title">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-10 flex items-center gap-4">
                {item.photo && (
                  <span className="relative size-14 overflow-hidden rounded-full">
                    <Photo image={item.photo} sizes="56px" />
                  </span>
                )}
                <span>
                  <span className="block text-lg font-medium text-primary-800">{item.author}</span>
                  <span className="text-lg">{item.detail}</span>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </Slider>
      {isPreview && items.some((item) => !item.authorized) && (
        <p className="gutter mt-6 text-sm">
          Muestra del diseño. En la web publicada solo aparecerán testimonios reales y con autorización.
        </p>
      )}
    </section>
  );
}

export function ClosingBanner({ text, url }: { text: string; url: string }) {
  return (
    <Section>
      <BlurFade className="relative flex min-h-[600px] items-end overflow-hidden rounded-card bg-[#4c3036] p-6 sm:p-9 lg:min-h-[420px] lg:items-center">
        <Image
          src="/images/inicio/cierre.webp"
          alt=""
          fill
          sizes="(min-width: 1200px) 1200px, 100vw"
          className="object-cover object-[80%_0%] max-lg:bottom-auto max-lg:h-[420px]! lg:object-center"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#4c3036] from-45% to-transparent to-80% lg:hidden" />
        <div className="relative max-w-[631px] text-white">
          <SlideUpText delay={0.3} className="type-h3 text-white">
            ¿Tienes dudas o no sabes por dónde empezar?
          </SlideUpText>
          <p className="mt-4 max-w-[520px]">{text}</p>
          <Button href={url} variant="light" icon={<BrandIcon name="whatsapp" size={24} className="text-[#25d366]" />} className="mt-7">
            Escríbenos por WhatsApp
          </Button>
        </div>
      </BlurFade>
    </Section>
  );
}
