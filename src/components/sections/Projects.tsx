import { PROJECTS } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";
import { ArrowIcon } from "@/components/ui/Button";

export function Projects() {
  return (
    <section id="proyectos" className="relative py-24 md:py-32">
      <div className="gradient-radial absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Proyectos"
            title="Trabajo reciente en producción"
            description="Proyectos reales desplegados en la nube, listos para que conozcas la calidad de mi trabajo."
          />
        </FadeIn>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-1">
          {PROJECTS.map((project, index) => (
            <FadeIn key={project.title} delay={index * 100}>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block overflow-hidden rounded-2xl border border-border bg-surface-elevated transition duration-300 hover:border-accent/40"
              >
                <div className="grid lg:grid-cols-5">
                  <div className="relative flex items-center justify-center bg-gradient-to-br from-accent/10 via-surface to-surface p-8 lg:col-span-2">
                    <div className="text-center">
                      <span className="inline-block rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent-soft">
                        {project.type}
                      </span>
                      <div className="mt-6 flex items-center justify-center">
                        <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-border bg-background/80 shadow-xl">
                          <svg
                            className="h-10 w-10 text-accent-soft"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={1.5}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col justify-center p-8 lg:col-span-3">
                    <h3 className="text-xl font-semibold text-foreground transition group-hover:text-accent-soft">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {project.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border px-3 py-1 text-xs text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent-soft transition group-hover:gap-3">
                      Ver proyecto en vivo
                      <ArrowIcon className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </a>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
