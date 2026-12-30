import { SlideUpText } from "@/components/slide-up-text";
import { Button, Section } from "@/components/ui";

export default function NotFound() {
  return (
    <Section className="text-center">
      <SlideUpText as="h1" className="type-display">
        No encontramos esta página.
      </SlideUpText>
      <p className="mx-auto mt-5 max-w-[480px] text-lg leading-7">Es posible que el enlace haya cambiado o ya no exista.</p>
      <Button href="/" className="mt-8">
        Volver al inicio
      </Button>
    </Section>
  );
}
