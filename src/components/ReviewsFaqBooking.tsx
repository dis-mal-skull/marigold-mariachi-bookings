import { useEffect, useState, type FormEvent } from "react";
import { Clock, Mail, MapPin, MessageCircle, Phone, Star } from "lucide-react";
import { toast } from "sonner";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CalaveraCharraMark, PapelPicadoDivider } from "@/components/RetroOrnament";
import {
  FAQS,
  GROUP_INFO,
  OCCASIONS,
  PACKAGES,
  REVIEWS,
  buildQuickWhatsAppUrl,
  buildWhatsAppBookingUrl,
  type BookingFormValues,
} from "@/lib/mariachi-data";

interface ReviewsFaqBookingProps {
  selectedService: string;
  selectedOccasion: string;
  selectedSongs: string[];
}

export function ReviewsFaqBooking({
  selectedService,
  selectedOccasion,
  selectedSongs,
}: ReviewsFaqBookingProps) {
  const [form, setForm] = useState<BookingFormValues>({
    name: "",
    service: selectedService,
    occasion: selectedOccasion,
    date: "",
    time: "",
    location: "",
    songs: selectedSongs.join(", "),
    message: "",
  });
  const [errors, setErrors] = useState<{ name?: string; date?: string }>({});
  const [readyUrl, setReadyUrl] = useState<string | null>(null);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      service: selectedService,
      occasion: selectedOccasion,
      songs: selectedSongs.length > 0 ? selectedSongs.join(", ") : prev.songs,
    }));
  }, [selectedService, selectedOccasion, selectedSongs]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors: { name?: string; date?: string } = {};

    if (form.name.trim().length < 2) {
      nextErrors.name = "Escribe tu nombre para poder saludarte.";
    }
    if (!form.date) {
      nextErrors.date = "Selecciona la fecha de la serenata.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const url = buildWhatsAppBookingUrl(form);
    setReadyUrl(url);
    toast.success("Tu mensaje de reserva está listo para WhatsApp.");
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const quickWaUrl = buildQuickWhatsAppUrl(
    `Hola, ${GROUP_INFO.name}. Quisiera reservar una serenata.`,
  );

  return (
    <>
      <section id="opiniones" className="border-t border-border/60 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-4xl font-bold text-foreground sm:text-5xl">
                Noches que se <em className="font-normal text-cempasuchil italic">recuerdan</em>
              </h2>
              <p className="mt-3 text-base text-muted-foreground">
                Familias y celebraciones que ya vivieron su serenata con {GROUP_INFO.name}.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-cempasuchil/40 bg-noche-surface px-5 py-3.5">
              <span className="font-display text-3xl font-bold text-cempasuchil">
                {GROUP_INFO.googleRating}
              </span>
              <div>
                <div className="flex gap-0.5 text-cempasuchil" aria-label="5 estrellas">
                  {[0, 1, 2, 3, 4].map((n) => (
                    <Star key={n} className="size-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Excelente · {GROUP_INFO.googleReviewsCount} reseñas en Google
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {REVIEWS.map((rev) => (
              <article
                key={rev.author}
                className="flex flex-col justify-between rounded-3xl border border-border bg-noche-surface/80 p-6 shadow-nocturna"
              >
                <p className="text-sm leading-relaxed text-foreground/90 sm:text-base">
                  «{rev.quote}»
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <span className="inline-flex size-9 items-center justify-center rounded-full bg-rosa-mexicano/25 font-display text-sm font-bold text-cempasuchil-light ring-1 ring-rosa-mexicano/50">
                    {rev.initial}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{rev.author}</p>
                    <p className="text-xs text-muted-foreground">Reseña verificada en Google</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mx-auto mt-20 max-w-3xl">
            <h3 className="text-center font-display text-3xl font-bold text-foreground sm:text-4xl">
              Antes de <em className="font-normal text-cempasuchil italic">reservar</em>
            </h3>
            <Accordion type="single" collapsible className="mt-8 space-y-3">
              {FAQS.map((item, idx) => (
                <AccordionItem
                  key={item.q}
                  value={`faq-${idx}`}
                  className="rounded-2xl border border-border bg-noche-surface/75 px-5"
                >
                  <AccordionTrigger className="py-4 text-left text-base font-medium text-foreground hover:text-cempasuchil hover:no-underline">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <PapelPicadoDivider />

      <section id="reservar" className="ambient-velvet py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <h2 className="font-display text-4xl leading-tight font-bold text-foreground sm:text-5xl">
              Deja que la <em className="font-normal text-cempasuchil italic">música</em> hable por
              ti
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Cuéntanos fecha, hora y lugar. Te respondemos rápido por WhatsApp para confirmar
              disponibilidad y afinar tu repertorio.
            </p>

            <ul className="mt-8 space-y-4 text-sm">
              <li>
                <a
                  href={quickWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-foreground transition-colors hover:text-cempasuchil"
                >
                  <MessageCircle className="size-5 shrink-0 text-whatsapp" />
                  <span>WhatsApp: {GROUP_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${GROUP_INFO.phoneTel}`}
                  className="flex items-center gap-3 text-foreground transition-colors hover:text-cempasuchil"
                >
                  <Phone className="size-5 shrink-0 text-cempasuchil" />
                  <span>Llámanos: {GROUP_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Mail className="size-5 shrink-0 text-cempasuchil" />
                <span>{GROUP_INFO.email}</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <MapPin className="size-5 shrink-0 text-rosa-mexicano" />
                <span>{GROUP_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Clock className="size-5 shrink-0 text-cempasuchil" />
                <span>{GROUP_INFO.hours}</span>
              </li>
            </ul>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-3xl border border-cempasuchil/35 bg-noche-surface/90 p-6 shadow-nocturna sm:p-8 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Label htmlFor="booking-name">Tu nombre *</Label>
                <Input
                  id="booking-name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Ej. Carolina Gómez"
                  className="mt-1.5 bg-noche-deep/80"
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-rosa-mexicano">{errors.name}</p>
                )}
              </div>

              <div>
                <Label htmlFor="booking-service">Paquete *</Label>
                <select
                  id="booking-service"
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="mt-1.5 flex h-9 w-full rounded-md border border-input bg-noche-deep/80 px-3 text-sm text-foreground focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring"
                >
                  {PACKAGES.map((pkg) => (
                    <option key={pkg.id} value={pkg.id}>
                      {pkg.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <Label htmlFor="booking-occasion">Ocasión</Label>
                <select
                  id="booking-occasion"
                  value={form.occasion}
                  onChange={(e) => setForm({ ...form, occasion: e.target.value })}
                  className="mt-1.5 flex h-9 w-full rounded-md border border-input bg-noche-deep/80 px-3 text-sm text-foreground focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring"
                >
                  <option value="">Escoge una ocasión</option>
                  {OCCASIONS.map((occ) => (
                    <option key={occ.id} value={occ.title}>
                      {occ.title}
                    </option>
                  ))}
                  <option value="Boda o Aniversario">Boda o Aniversario</option>
                  <option value="Evento empresarial">Evento empresarial</option>
                </select>
              </div>

              <div>
                <Label htmlFor="booking-date">Fecha *</Label>
                <Input
                  id="booking-date"
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="mt-1.5 bg-noche-deep/80"
                  aria-invalid={Boolean(errors.date)}
                />
                {errors.date && (
                  <p className="mt-1 text-xs text-rosa-mexicano">{errors.date}</p>
                )}
              </div>

              <div>
                <Label htmlFor="booking-time">Hora aproximada</Label>
                <Input
                  id="booking-time"
                  type="time"
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                  className="mt-1.5 bg-noche-deep/80"
                />
              </div>

              <div className="sm:col-span-2">
                <Label htmlFor="booking-location">Lugar (barrio o municipio)</Label>
                <Input
                  id="booking-location"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  placeholder="Ej. Barrio Palermo, Manizales"
                  className="mt-1.5 bg-noche-deep/80"
                />
              </div>

              <div className="sm:col-span-2">
                <Label htmlFor="booking-songs">Canciones elegidas</Label>
                <Input
                  id="booking-songs"
                  value={form.songs}
                  onChange={(e) => setForm({ ...form, songs: e.target.value })}
                  placeholder="Ej. Las mañanitas, Amor eterno, Contigo aprendí"
                  className="mt-1.5 bg-noche-deep/80"
                />
              </div>

              <div className="sm:col-span-2">
                <Label htmlFor="booking-message">Mensaje o dedicatoria</Label>
                <Textarea
                  id="booking-message"
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Cuéntanos a quién sorprendemos o cualquier detalle especial"
                  className="mt-1.5 bg-noche-deep/80"
                />
              </div>
            </div>

            <Button type="submit" variant="gold" size="lg" className="mt-6 w-full">
              <MessageCircle className="size-4" />
              Enviar reserva por WhatsApp
            </Button>

            <p className="mt-3 text-center text-xs text-muted-foreground">
              Se abrirá WhatsApp con tu reserva redactada y lista para enviar.
            </p>

            {readyUrl && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-whatsapp/45 bg-noche-deep/80 px-4 py-3">
                <span className="text-xs text-foreground">
                  ¿No se abrió WhatsApp automáticamente?
                </span>
                <Button asChild variant="whatsapp" size="sm">
                  <a href={readyUrl} target="_blank" rel="noopener noreferrer">
                    Abrir WhatsApp ahora
                  </a>
                </Button>
              </div>
            )}
          </form>
        </div>
      </section>

      <footer className="border-t border-border/70 bg-noche-deep py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex items-center gap-3 text-cempasuchil">
            <CalaveraCharraMark className="size-9" />
            <div>
              <p className="font-display text-base font-bold text-foreground">{GROUP_INFO.name}</p>
              <p className="text-xs text-muted-foreground">
                {GROUP_INFO.tagline} · {GROUP_INFO.city} desde {GROUP_INFO.since}
              </p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {GROUP_INFO.name}. Serenatas y shows de mariachi 24 horas.
          </p>
        </div>
      </footer>

      <a
        href={quickWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Reservar serenata por WhatsApp"
        className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full bg-whatsapp px-4 py-3 text-sm font-semibold text-whatsapp-foreground shadow-nocturna transition-transform hover:scale-105"
      >
        <MessageCircle className="size-5" />
        <span className="hidden sm:inline">¿Necesitas una serenata?</span>
      </a>
    </>
  );
}