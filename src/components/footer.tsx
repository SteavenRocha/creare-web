import { MapPin } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import type { Area, Settings } from "@/content/types";
import { isPreview } from "@/lib/env";
import { formatPhone, messages, whatsappUrl } from "@/lib/whatsapp";
import { BrandIcon } from "./icons";
import { Socials } from "./socials";
import { SmartLink } from "./ui";

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="font-sans text-base font-semibold">{title}</h2>
      <ul className="mt-4 space-y-3 text-sm">{children}</ul>
    </div>
  );
}

export function Footer({ settings, areas }: { settings: Settings; areas: Area[] }) {
  const { facebook, instagram, tiktok, youtube } = settings;
  const hasSocials = isPreview || facebook || instagram || tiktok || youtube;
  const link = (href: string, children: ReactNode) => (
    <SmartLink href={href} className="hover:text-primary-700 hover:underline">
      {children}
    </SmartLink>
  );
  return (
    <footer className="px-3 pb-3 lg:px-10 lg:pb-10">
      <div className="mx-auto max-w-[1360px] rounded-panel bg-primary-50 px-5 py-10 sm:px-10 lg:px-20 lg:pt-20">
        {hasSocials && (
          <div className="flex flex-wrap items-center justify-end gap-4 border-b border-line pb-6 text-sm">
            <p>Síguenos en nuestras redes:</p>
            <Socials settings={settings} />
          </div>
        )}
        <div className="grid grid-cols-2 gap-10 py-8 lg:grid-cols-4">
          <Column title="Enlaces">
            <li>{link("/", "Inicio")}</li>
            <li>{link("/nosotros", "Nosotros")}</li>
            <li>{link("/#areas", "Servicios")}</li>
            <li>{link("/nosotros#equipo", "Médicos")}</li>
            <li>{link("/#contacto", "Contacto")}</li>
          </Column>
          <Column title="Servicios">
            {areas.map((area) => (
              <li key={area.slug}>{link(`/servicios/${area.slug}`, area.name)}</li>
            ))}
          </Column>
          {/* Se convierten en enlaces cuando existan los textos legales. */}
          {isPreview && (
            <Column title="Legal">
              <li>Política de privacidad</li>
              <li>Política de cookies</li>
              <li>Documentos legales</li>
            </Column>
          )}
          <Column title="Contacto">
            <li className="flex gap-2">
              <BrandIcon name="whatsapp" size={18} className="mt-px shrink-0" />
              {link(whatsappUrl(settings.whatsapp, messages.info), formatPhone(settings.whatsapp))}
            </li>
            <li className="flex gap-2">
              <MapPin size={18} className="mt-px shrink-0" aria-hidden />
              {link(settings.mapsUrl, settings.address)}
            </li>
          </Column>
        </div>
        <Image src="/images/logo.webp" alt="CREARE" width={900} height={225} className="mx-auto mt-6 h-auto w-full" />
        <p className="mt-8 text-center text-sm">
          © {new Date().getFullYear()} CREARE. Creado con amor por Orcronics
        </p>
      </div>
    </footer>
  );
}
