import Link from "next/link";
import { SITE, WHATSAPP_URL } from "@/lib/constants";
import { WhatsAppIcon } from "@/components/ui/Button";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <p className="text-lg font-semibold text-foreground">{SITE.brandName}</p>
            <p className="mt-1 text-sm text-muted">{SITE.brandTagline}</p>
            <p className="mt-2 text-sm text-muted">{SITE.location}</p>
          </div>

          <div className="flex flex-col gap-3 text-sm">
            <a
              href={`mailto:${SITE.email}`}
              className="text-muted transition hover:text-accent-soft"
            >
              {SITE.email}
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-muted transition hover:text-whatsapp md:justify-start"
            >
              <WhatsAppIcon className="h-4 w-4" />
              {SITE.phoneFormatted}
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-xs text-muted">
            © {currentYear} {SITE.brandName}. Todos los derechos reservados.
          </p>
          <div className="flex gap-6 text-xs text-muted">
            <Link href="#inicio" className="transition hover:text-foreground">
              Inicio
            </Link>
            <Link href="#servicios" className="transition hover:text-foreground">
              Servicios
            </Link>
            <Link href="#contacto" className="transition hover:text-foreground">
              Contacto
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
