import { PROCESS_STEPS } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";

export function Process() {
  return (
    <section id="proceso" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Proceso"
            title="Cómo trabajamos juntos"
            description="Un flujo claro y transparente desde la primera conversación hasta el soporte continuo."
          />
        </FadeIn>

        <div className="relative">
          <div className="absolute left-8 top-0 hidden h-full w-px bg-gradient-to-b from-accent/50 via-border to-transparent md:left-1/2 md:block md:-translate-x-px" />

          <div className="flex flex-col gap-8 md:gap-12">
            {PROCESS_STEPS.map((step, index) => (
              <FadeIn key={step.step} delay={index * 100}>
                <div
                  className={`relative flex flex-col gap-4 md:flex-row md:items-center ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className="hidden md:block md:w-1/2" />

                  <div className="absolute left-8 hidden h-3 w-3 -translate-x-1/2 rounded-full border-2 border-accent bg-background md:left-1/2 md:block" />

                  <div
                    className={`md:w-1/2 ${
                      index % 2 === 0
                        ? "md:pr-16 md:text-right"
                        : "md:pl-16 md:text-left"
                    }`}
                  >
                    <div className="rounded-xl border border-border bg-surface-elevated p-6 transition duration-300 hover:border-accent/30">
                      <span className="text-xs font-medium uppercase tracking-widest text-accent-soft">
                        Paso {step.step}
                      </span>
                      <h3 className="mt-2 text-lg font-semibold text-foreground">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
