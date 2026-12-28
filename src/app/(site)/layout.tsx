import "@fontsource-variable/montserrat";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "../globals.css";
import type { Metadata } from "next";
import { connection } from "next/server";
import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { getSite } from "@/content";
import { isPreview, siteUrl } from "@/lib/env";
import { formatPhone, messages, whatsappUrl } from "@/lib/whatsapp";

export async function generateMetadata(): Promise<Metadata> {
  await connection();
  return {
    metadataBase: new URL(siteUrl),
    title: { default: "CREARE | Centro de reproducción asistida en Trujillo", template: "%s | CREARE" },
    description:
      "Centro de reproducción asistida en Trujillo, Perú. Orientación y atención en fertilidad, ginecología y obstetricia.",
    robots: isPreview ? { index: false, follow: false } : undefined,
    openGraph: {
      type: "website",
      locale: "es_PE",
      siteName: "CREARE",
      images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "Consulta en CREARE" }],
    },
  };
}

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const { settings, areas } = await getSite();
  const clinic = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: "CREARE",
    url: siteUrl,
    telephone: `+51 ${formatPhone(settings.whatsapp)}`,
    address: { "@type": "PostalAddress", streetAddress: settings.address, addressCountry: "PE" },
  };
  return (
    <html lang="es-PE" data-scroll-behavior="smooth">
      <body>
        <a
          href="#contenido"
          className="fixed top-2 left-2 z-50 -translate-y-20 rounded-full bg-primary-700 px-5 py-3 text-white focus:translate-y-0"
        >
          Ir al contenido
        </a>
        {isPreview && (
          <p className="bg-primary-900 px-4 py-2 text-center text-sm text-white">
            Vista previa: textos, fotos y datos por confirmar.
          </p>
        )}
        <Header
          appointmentUrl={whatsappUrl(settings.whatsapp, messages.appointment)}
          areas={areas.map((area) => ({
            href: `/servicios/${area.slug}`,
            name: area.name,
            text: area.menuText,
            image: area.cardImage,
          }))}
        />
        <main id="contenido">{children}</main>
        <Footer settings={settings} areas={areas} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(clinic).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
