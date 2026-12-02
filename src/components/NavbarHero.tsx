import { useState } from "react";
import { Menu, MessageCircle, Music2, Phone, Sparkles, Star, X } from "lucide-react";
import heroImage from "@/assets/hero-mariachi-muertos.jpg";
import { Button } from "@/components/ui/button";
import { CalaveraCharraMark } from "@/components/RetroOrnament";
import { GROUP_INFO, buildQuickWhatsAppUrl } from "@/lib/mariachi-data";

const NAV_LINKS = [
  { href: "#historia", label: "Quiénes somos" },
  { href: "#ocasiones", label: "Ocasiones" },
  { href: "#paquetes", label: "Paquetes" },
  { href: "#repertorio", label: "Repertorio" },
  { href: "#opiniones", label: "Opiniones" },
  { href: "#reservar", label: "Reservar" },
];

export function NavbarHero() {
  const [menuOpen, setMenuOpen] = useState(false);
  const quickWaUrl = buildQuickWhatsAppUrl(
    `Hola, ${GROUP_INFO.name}. Quisiera reservar una serenata.`,
  );

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border/70 bg-noche-deep/85 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#inicio" className="flex items-center gap-3 text-cempasuchil">
            <CalaveraCharraMark className="size-10 shrink-0" />
            <span className="flex flex-col leading-none">
              <span className="font-display text-lg font-bold tracking-wide text-foreground">
                {GROUP_INFO.name}
              </span>
              <span className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.2em] text-cempasuchil">
                {GROUP_INFO.tagline}
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-6 md:flex" aria-label="Navegación principal">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-cempasuchil"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href={`tel:${GROUP_INFO.phoneTel}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <Phone className="size-4 text-cempasuchil" />
              {GROUP_INFO.phoneDisplay}
            </a>
            <Button asChild variant="gold" size="sm" className="px-5">
              <a href={quickWaUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="size-4" />
                Reservar
              </a>
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex size-10 items-center justify-center rounded-full border border-border text-foreground md:hidden"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-border/70 bg-noche-deep px-4 py-5 md:hidden">
            <nav className="flex flex-col gap-3" aria-label="Menú móvil">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-1.5 text-base font-medium text-foreground transition-colors hover:text-cempasuchil"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-5 flex flex-col gap-2.5">
              <Button asChild variant="gold" size="lg" className="w-full">
                <a href={quickWaUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="size-4" />
                  Reservar por WhatsApp
                </a>
              </Button>
              <Button asChild variant="outlineGold" size="lg" className="w-full">
                <a href={`tel:${GROUP_INFO.phoneTel}`}>
                  <Phone className="size-4" />
                  Llamar al {GROUP_INFO.phoneDisplay}
                </a>
              </Button>
            </div>
          </div>
        )}
      </header>

      <section id="inicio" className="relative flex min-h-[88vh] items-center overflow-hidden">
        <img
          src={heroImage}
          alt="Mariachi Monterrey tocando serenata nocturna entre flores de cempasúchil y velas en estilo retro-mexicano"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="hero-scrim absolute inset-0" />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.26em] text-cempasuchil-light">
              <Sparkles className="size-3.5 text-rosa-mexicano" />
              Mariachi en {GROUP_INFO.city} · desde {GROUP_INFO.since}
            </p>

            <h1 className="mt-5 font-display text-5xl leading-[1.05] font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Hay cosas que{" "}
              <em className="font-normal text-cempasuchil italic">no se dicen…</em>{" "}
              se cantan.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Serenatas bajo el balcón, cumpleaños, quince años y shows de gala con{" "}
              <strong className="font-semibold text-foreground">{GROUP_INFO.name}</strong>. Alma
              retro-mexicana, trajes bordados y video incluido en cada presentación.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button asChild variant="gold" size="lg">
                <a href="#reservar">
                  <MessageCircle className="size-4" />
                  Reservar serenata
                </a>
              </Button>
              <Button asChild variant="outlineGold" size="lg">
                <a href="#repertorio">
                  <Music2 className="size-4 text-cempasuchil" />
                  Explorar repertorio
                </a>
              </Button>
            </div>

            <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-border/70 pt-7">
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">Trayectoria</dt>
                <dd className="mt-1 text-2xl font-semibold tracking-tight text-cempasuchil sm:text-3xl">
                  25+ años
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">Repertorio</dt>
                <dd className="mt-1 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  +200
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">
                  {GROUP_INFO.googleReviewsCount} reseñas
                </dt>
                <dd className="mt-1 inline-flex items-center gap-1.5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {GROUP_INFO.googleRating}
                  <Star className="size-5 fill-cempasuchil text-cempasuchil" />
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}