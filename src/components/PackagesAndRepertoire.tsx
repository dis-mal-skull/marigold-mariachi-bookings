import { Check, MessageCircle, Minus, Music2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PACKAGES, REPERTOIRE_CATEGORIES } from "@/lib/mariachi-data";

interface PackagesAndRepertoireProps {
  activeCategory: string;
  onCategoryChange: (categoryId: string) => void;
  selectedSongs: string[];
  onToggleSong: (songTitle: string) => void;
  onSelectPackage: (packageId: string) => void;
}

export function PackagesAndRepertoire({
  activeCategory,
  onCategoryChange,
  selectedSongs,
  onToggleSong,
  onSelectPackage,
}: PackagesAndRepertoireProps) {
  const currentCategory =
    REPERTOIRE_CATEGORIES.find((cat) => cat.id === activeCategory) ?? REPERTOIRE_CATEGORIES[0];

  return (
    <>
      <section id="paquetes" className="ambient-velvet border-t border-border/60 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-4xl font-bold text-foreground sm:text-5xl">
              Todo listo para <em className="font-normal text-cempasuchil italic">sorprender</em>
            </h2>
            <p className="mt-4 text-base text-muted-foreground">
              Todas nuestras presentaciones incluyen video para que la emoción no se quede solo en
              el recuerdo.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PACKAGES.map((pkg) => (
              <article
                key={pkg.id}
                className={`relative flex flex-col rounded-3xl border p-7 shadow-nocturna transition-transform duration-300 hover:-translate-y-1 ${
                  pkg.featured
                    ? "border-cempasuchil/70 bg-noche-surface shadow-gold-glow"
                    : "border-border bg-noche-surface/75"
                }`}
              >
                {pkg.badge && (
                  <span className="mb-3 inline-flex w-fit rounded-full bg-rosa-mexicano/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cempasuchil-light ring-1 ring-rosa-mexicano/50">
                    {pkg.badge}
                  </span>
                )}

                <h3 className="font-display text-2xl font-bold text-foreground">{pkg.name}</h3>
                <p className="mt-4 text-3xl font-semibold tracking-tight text-cempasuchil sm:text-4xl">
                  {pkg.priceLabel}
                </p>
                <p className="mt-1.5 text-sm text-muted-foreground">{pkg.note}</p>

                <ul className="mt-6 flex-1 space-y-3 border-t border-border/70 pt-6">
                  {pkg.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-foreground/90">
                      <Check className="mt-0.5 size-4 shrink-0 text-cempasuchil" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  type="button"
                  variant={pkg.featured ? "gold" : "outlineGold"}
                  size="lg"
                  className="mt-8 w-full"
                  onClick={() => onSelectPackage(pkg.id)}
                >
                  <MessageCircle className="size-4" />
                  {pkg.ctaLabel}
                </Button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="repertorio" className="border-t border-border/60 bg-noche-deep/65 py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-4xl font-bold text-foreground sm:text-5xl">
              Siente el alma de <em className="font-normal text-cempasuchil italic">México</em> en
              cada nota
            </h2>
            <p className="mt-4 text-base text-muted-foreground">
              Selecciona tus canciones favoritas por ocasión y agrégalas directo a tu solicitud de
              serenata.
            </p>
          </div>

          <div
            className="mt-10 flex flex-wrap justify-center gap-2"
            role="tablist"
            aria-label="Categorías del repertorio"
          >
            {REPERTOIRE_CATEGORIES.map((cat) => {
              const isActive = currentCategory?.id === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(cat.id)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-gold-gradient text-primary-foreground shadow-gold-glow"
                      : "border border-border bg-noche-surface/70 text-muted-foreground hover:border-cempasuchil/50 hover:text-foreground"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="mt-8 overflow-hidden rounded-3xl border border-border bg-noche-surface/85 shadow-nocturna">
            <ol className="divide-y divide-border/70">
              {currentCategory?.songs.map((song, idx) => {
                const picked = selectedSongs.includes(song.title);
                return (
                  <li
                    key={song.title}
                    className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-noche-elevated/60 sm:px-7"
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-display text-lg font-semibold text-cempasuchil/80">
                        0{idx + 1}
                      </span>
                      <div>
                        <p className="font-medium text-foreground">{song.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {song.style} · {song.duration}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleSong(song.title)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                        picked
                          ? "bg-rosa-mexicano text-accent-foreground"
                          : "border border-cempasuchil/45 text-cempasuchil-light hover:bg-cempasuchil hover:text-primary-foreground"
                      }`}
                    >
                      {picked ? <Minus className="size-3.5" /> : <Plus className="size-3.5" />}
                      {picked ? "En tu lista" : "Agregar"}
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {selectedSongs.length > 0 && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-cempasuchil/40 bg-noche-surface px-5 py-3.5">
              <p className="inline-flex items-center gap-2 text-sm text-foreground">
                <Music2 className="size-4 text-cempasuchil" />
                <span>
                  Has seleccionado <strong>{selectedSongs.length}</strong>{" "}
                  {selectedSongs.length === 1 ? "canción" : "canciones"} para tu serenata.
                </span>
              </p>
              <Button asChild variant="gold" size="sm" className="px-4">
                <a href="#reservar">Continuar a reserva</a>
              </Button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}