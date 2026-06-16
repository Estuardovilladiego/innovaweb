import { WHATSAPP_URL, SITE } from "@/lib/constants";
import { Button, WhatsAppIcon, ArrowIcon } from "@/components/ui/Button";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen overflow-hidden pt-16"
    >
      <div className="gradient-radial absolute inset-0" />
      <div className="grid-pattern absolute inset-0 opacity-50" />

      <div className="absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-accent/5 blur-3xl animate-pulse-glow" />

      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6 lg:px-8">
        <div className="animate-fade-in mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated/80 px-4 py-1.5 text-sm text-muted backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          Disponible para nuevos proyectos
        </div>

        <h1 className="animate-fade-in-up max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
          Desarrollamos páginas web y sistemas a medida para{" "}
          <span className="bg-gradient-to-r from-accent-soft to-accent bg-clip-text text-transparent">
            impulsar tu negocio
          </span>
        </h1>

        <p className="animate-fade-in-up mt-4 text-sm font-medium text-accent-soft sm:text-base">
          {SITE.brandTagline}
        </p>

        <p className="animate-fade-in-up animation-delay-200 mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg md:text-xl">
          Desarrollamos sitios web modernos, tiendas online y sistemas administrativos
          rápidos, seguros y optimizados para convertir visitantes en clientes.
        </p>

        <div className="animate-fade-in-up animation-delay-300 mt-10 flex w-full flex-col items-center gap-4 sm:w-auto sm:flex-row">
          <Button href={WHATSAPP_URL} variant="primary" external size="lg">
            Solicitar Cotización
            <ArrowIcon className="h-4 w-4" />
          </Button>
          <Button href={WHATSAPP_URL} variant="whatsapp" external size="lg">
            <WhatsAppIcon className="h-5 w-5" />
            Hablar por WhatsApp
          </Button>
        </div>

        <div className="animate-fade-in animation-delay-400 mt-16 grid w-full max-w-3xl grid-cols-3 gap-4 border-t border-border pt-10 sm:gap-8">
          {[
            { value: "100%", label: "Responsive" },
            { value: "SEO", label: "Optimizado" },
            { value: "24/7", label: "Soporte" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-xl font-semibold text-foreground sm:text-2xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-muted sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
