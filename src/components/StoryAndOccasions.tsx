import { ArrowRight, Crown, Music } from "lucide-react";
import historiaImg from "@/assets/historia-charros.jpg";
import amorImg from "@/assets/ocasion-amor.jpg";
import fiestaImg from "@/assets/ocasion-fiesta.jpg";
import serenataImg from "@/assets/ocasion-serenata.jpg";
import { FiligranaDivider } from "@/components/RetroOrnament";
import { GROUP_INFO, MILESTONES, OCCASIONS, type OccasionItem } from "@/lib/mariachi-data";

const IMAGE_MAP: Record<OccasionItem["imageKey"], string> = {
  amor: amorImg,
  fiesta: fiestaImg,
  serenata: serenataImg,
  historia: historiaImg,
};

interface StoryAndOccasionsProps {
  onSelectOccasion: (occasionTitle: string, occasionId: string) => void;
}

export function StoryAndOccasions({ onSelectOccasion }: StoryAndOccasionsProps) {
  return (
    <>
      <section id="historia" className="ambient-velvet py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <h2 className="font-display text-4xl leading-tight font-bold text-foreground sm:text-5xl">
              25 años llevando{" "}
              <em className="font-normal text-cempasuchil italic">serenatas</em> a {GROUP_INFO.city}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Somos una agrupación de gala dedicada a interpretar lo mejor del folclor mexicano en
              serenatas, cumpleaños, quince años y grandes escenarios. Pasión, puntualidad y
              tradición nocturna en cada trompeta.
            </p>

            <ol className="mt-8 space-y-4 border-l border-cempasuchil/35 pl-5">
              {MILESTONES.map((item) => (
                <li key={item.year} className="relative">
                  <span className="absolute -left-[25px] top-1.5 size-2.5 rounded-full bg-rosa-mexicano ring-4 ring-background" />
                  <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-cempasuchil">
                    {item.year}
                  </span>
                  <p className="mt-0.5 text-sm text-foreground/90">{item.text}</p>
                </li>
              ))}
            </ol>

            <figure className="mt-10 text-center sm:text-left">
              <FiligranaDivider className="mx-auto w-52 text-cempasuchil sm:mx-0" />
              <blockquote className="mt-3 font-display text-xl italic text-cempasuchil-light sm:text-2xl">
                «El alma y el amor hablan a través de la música»
              </blockquote>
            </figure>
          </div>

          <div className="relative lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-cempasuchil/25 shadow-nocturna">
              <img
                src={historiaImg}
                alt="Integrantes del mariachi con trajes charros negros y bordado dorado entre velas y flores de cempasúchil"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-2xl border border-border shadow-nocturna">
                <img
                  src={serenataImg}
                  alt="Guitarrón, violín y sombrero charro con pétalos de cempasúchil"
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-col justify-center rounded-2xl border border-cempasuchil/30 bg-noche-surface p-5 shadow-nocturna">
                <Crown className="size-7 text-cempasuchil" />
                <strong className="mt-3 font-display text-3xl text-foreground">
                  {GROUP_INFO.since}
                </strong>
                <span className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  Primera serenata
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="ocasiones" className="border-t border-border/60 bg-noche-deep/55 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-4xl font-bold text-foreground sm:text-5xl">
              ¿Qué quieres <em className="font-normal text-cempasuchil italic">decir</em> con música?
            </h2>
            <p className="mt-4 text-base text-muted-foreground">
              Escoge la ocasión y arma tu serenata. Nosotros llevamos los trajes de gala, el alma
              mexicana y el video de recuerdo.
            </p>
          </div>

          <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {OCCASIONS.map((item) => (
              <li
                key={item.id}
                className={`group relative min-h-80 overflow-hidden rounded-3xl border border-border/80 bg-noche-surface shadow-nocturna transition-transform duration-300 hover:-translate-y-1 hover:border-cempasuchil/50 ${
                  item.wide ? "sm:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <img
                  src={IMAGE_MAP[item.imageKey]}
                  alt={`${item.title} — ${item.subtitle}`}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="card-scrim absolute inset-0" />

                <div className="relative z-10 flex h-full flex-col justify-end p-6">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cempasuchil">
                    {item.songCount} canciones
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-foreground sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{item.subtitle}</p>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-border/60 pt-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-cempasuchil-light">
                      <Music className="size-3.5 text-rosa-mexicano" />
                      {item.featuredSong}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectOccasion(item.title, item.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:text-cempasuchil"
                    >
                      Elegir
                      <ArrowRight className="size-3.5" />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}