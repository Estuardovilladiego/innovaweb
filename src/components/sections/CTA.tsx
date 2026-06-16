import { WHATSAPP_URL } from "@/lib/constants";
import { Button, WhatsAppIcon } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";

export function CTA() {
  return (
    <section id="contacto" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-surface-elevated">
            <div className="gradient-radial absolute inset-0" />
            <div className="grid-pattern absolute inset-0 opacity-30" />

            <div className="relative px-6 py-16 text-center sm:px-12 sm:py-20 md:py-24">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl lg:text-5xl">
                ¿Tienes una idea o proyecto?{" "}
                <span className="bg-gradient-to-r from-accent-soft to-accent bg-clip-text text-transparent">
                  Hablemos.
                </span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base text-muted md:text-lg">
                Cuéntame sobre tu proyecto y recibe una cotización personalizada
                sin compromiso. Respondo en menos de 24 horas.
              </p>

              <div className="mt-10">
                <Button
                  href={WHATSAPP_URL}
                  variant="whatsapp"
                  external
                  size="lg"
                  className="min-w-[280px] text-lg"
                >
                  <WhatsAppIcon className="h-6 w-6" />
                  Escríbeme por WhatsApp
                </Button>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
