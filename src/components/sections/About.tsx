import { SITE, SPECIALTIES, TEACHING } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";

const icons: Record<string, React.ReactNode> = {
  web: (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
    </svg>
  ),
  database: (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
    </svg>
  ),
  api: (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
    </svg>
  ),
  enterprise: (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
    </svg>
  ),
};

const specialtyIcons = ["web", "database", "api", "enterprise"];

export function About() {
  return (
    <section id="nosotros" className="relative border-t border-border bg-surface py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Nosotros"
            title={`Conoce ${SITE.brandName}`}
            description={`${SITE.brandTagline} con respaldo de ${SITE.degree.toLowerCase()}. También impartimos ${TEACHING.title.toLowerCase()} abiertas a cualquier persona.`}
          />
        </FadeIn>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn delay={100}>
            <div className="relative">
              <div className="absolute -inset-4 rounded-2xl bg-accent/5 blur-2xl" />
              <div className="relative rounded-2xl border border-border bg-surface-elevated p-8 md:p-10">
                <p className="text-base leading-relaxed text-muted md:text-lg">
                  En {SITE.brandName} somos especialistas en desarrollo web con
                  experiencia en la creación de sitios corporativos, tiendas
                  online y sistemas administrativos a medida. Trabajamos con
                  tecnologías modernas como{" "}
                  <span className="text-foreground">Next.js</span>,{" "}
                  <span className="text-foreground">JavaScript</span> y bases de
                  datos SQL para entregar proyectos rápidos, seguros y
                  escalables.
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
                  {TEACHING.description}
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
                  Nuestro enfoque combina diseño limpio, código de calidad y
                  comunicación clara en cada etapa del proyecto. Desde{" "}
                  <span className="text-foreground">{SITE.location}</span>,
                  acompañamos a clientes que buscan transformar sus ideas en
                  productos digitales que impulsen su negocio.
                </p>

                <div className="mt-8 flex flex-wrap gap-2">
                  {[
                    "Next.js",
                    "JavaScript",
                    "MySQL",
                    "SQL Server",
                    "Consultas SQL",
                    ...TEACHING.topics.slice(0, 3),
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-6 rounded-xl border border-accent/20 bg-accent/5 p-4">
                  <p className="text-sm font-medium text-accent-soft">
                    {TEACHING.title}
                  </p>
                  <p className="mt-1 text-sm text-muted">{TEACHING.summary}</p>
                </div>
              </div>
            </div>
          </FadeIn>

          <div className="grid gap-4 sm:grid-cols-2">
            {SPECIALTIES.map((item, index) => (
              <FadeIn key={item.title} delay={150 + index * 75}>
                <div className="group h-full rounded-xl border border-border bg-surface-elevated p-6 transition duration-300 hover:border-accent/30 hover:bg-white/[0.02]">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent-soft transition group-hover:bg-accent/20">
                    {icons[specialtyIcons[index]]}
                  </div>
                  <h3 className="text-base font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
