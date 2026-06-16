import { TECHNOLOGIES } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";

export function Technologies() {
  return (
    <section className="border-t border-border bg-surface py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Tecnologías"
            title="Stack moderno y confiable"
            description="Utilizo herramientas probadas en producción para entregar proyectos de alto rendimiento."
          />
        </FadeIn>

        <FadeIn delay={100}>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {TECHNOLOGIES.map((tech) => (
              <div
                key={tech.name}
                className="group flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-5 py-2.5 transition duration-300 hover:border-accent/40 hover:bg-white/[0.03]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent opacity-60 transition group-hover:opacity-100" />
                <span className="text-sm font-medium text-foreground">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
