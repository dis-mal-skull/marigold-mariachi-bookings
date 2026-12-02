export const GROUP_INFO = {
  name: "Mariachi Monterrey",
  tagline: "El Rey de los Mariachis",
  city: "Manizales",
  since: "2001",
  phoneDisplay: "311 769 4066",
  phoneTel: "+573117694066",
  whatsappDigits: "573117694066",
  email: "contacto@mariachimonterreymanizales.com",
  address: "Carrera 19A #46B-03, Manizales",
  hours: "Atendemos las 24 horas, todos los días",
  googleRating: "4,9",
  googleReviewsCount: 351,
} as const;

export interface OccasionItem {
  id: string;
  title: string;
  subtitle: string;
  songCount: number;
  featuredSong: string;
  imageKey: "amor" | "fiesta" | "serenata" | "historia";
  wide?: boolean;
}

export const OCCASIONS: OccasionItem[] = [
  {
    id: "madre",
    title: "Día de la Madre",
    subtitle: "Para la reina de la casa",
    songCount: 29,
    featuredSong: "Regalo de un hijo",
    imageKey: "amor",
    wide: true,
  },
  {
    id: "amor",
    title: "Amor y Aniversarios",
    subtitle: "Pasión en cada nota",
    songCount: 61,
    featuredSong: "Contigo aprendí",
    imageKey: "serenata",
    wide: true,
  },
  {
    id: "cumpleanos",
    title: "Cumpleaños",
    subtitle: "Las mañanitas como se debe",
    songCount: 10,
    featuredSong: "En tu día",
    imageKey: "fiesta",
  },
  {
    id: "quince",
    title: "Quince años",
    subtitle: "De niña a mujer",
    songCount: 12,
    featuredSong: "Quince primaveras",
    imageKey: "amor",
  },
  {
    id: "padre",
    title: "Día del Padre",
    subtitle: "Para mi viejo, mi amigo",
    songCount: 10,
    featuredSong: "Mi viejo",
    imageKey: "serenata",
  },
  {
    id: "reconciliacion",
    title: "Reconciliación",
    subtitle: "Cuando las palabras no alcanzan",
    songCount: 14,
    featuredSong: "Perdón",
    imageKey: "historia",
  },
  {
    id: "bienvenidas",
    title: "Bienvenidas",
    subtitle: "Para los que vuelven a casa",
    songCount: 6,
    featuredSong: "El regreso",
    imageKey: "fiesta",
    wide: true,
  },
  {
    id: "show",
    title: "Show Mariachi",
    subtitle: "Para que nadie se quede sentado",
    songCount: 54,
    featuredSong: "El rey",
    imageKey: "historia",
    wide: true,
  },
];

export interface PackageItem {
  id: string;
  badge?: string;
  name: string;
  priceLabel: string;
  note: string;
  features: string[];
  ctaLabel: string;
  featured?: boolean;
}

export const PACKAGES: PackageItem[] = [
  {
    id: "Serenata en Manizales",
    badge: "La clásica",
    name: "Serenata en Manizales",
    priceLabel: "$300.000 COP",
    note: "Precio por serenata dentro de la ciudad",
    features: [
      "Son de entrada triunfal",
      "6 canciones a tu elección",
      "1 canción adicional de obsequio",
      "Video grabado de toda la serenata",
    ],
    ctaLabel: "Reservar serenata",
    featured: true,
  },
  {
    id: "Serenata fuera de la ciudad",
    name: "Serenata fuera de la ciudad",
    priceLabel: "Cotiza gratis",
    note: "El valor depende de la distancia al lugar",
    features: [
      "8 canciones a tu elección",
      "1 canción adicional de obsequio",
      "Video grabado de la serenata",
      "Viajamos hasta fincas y municipios cercanos",
    ],
    ctaLabel: "Cotizar distancia",
  },
  {
    id: "Show mariachi",
    name: "Show Mariachi",
    priceLabel: "Cotiza gratis",
    note: "Bodas, quince años, empresas y celebraciones",
    features: [
      "Show en vivo con vestuario de gala",
      "Repertorio a la medida del evento",
      "Voz masculina y femenina en tarima",
      "Video profesional de la presentación",
    ],
    ctaLabel: "Cotizar evento",
  },
];

export interface RepertoireCategory {
  id: string;
  label: string;
  songs: { title: string; style: string; duration: string }[];
}

export const REPERTOIRE_CATEGORIES: RepertoireCategory[] = [
  {
    id: "madre",
    label: "Día de la Madre",
    songs: [
      { title: "Regalo de un hijo", style: "Ranchera", duration: "3:20" },
      { title: "Amor eterno", style: "Balada ranchera", duration: "4:15" },
      { title: "Señora, señora", style: "Homenaje", duration: "3:40" },
      { title: "Madrecita querida", style: "Bolero", duration: "3:10" },
      { title: "Canto a la madre", style: "Vals ranchero", duration: "3:35" },
    ],
  },
  {
    id: "amor",
    label: "Amor",
    songs: [
      { title: "Contigo aprendí", style: "Bolero", duration: "3:25" },
      { title: "Si nos dejan", style: "Bolero ranchero", duration: "3:10" },
      { title: "Sabes una cosa", style: "Serenata", duration: "3:50" },
      { title: "Hermoso cariño", style: "Ranchera", duration: "3:05" },
      { title: "Gema", style: "Bolero clásico", duration: "3:15" },
    ],
  },
  {
    id: "cumpleanos",
    label: "Cumpleaños",
    songs: [
      { title: "Las mañanitas", style: "Tradicional", duration: "2:55" },
      { title: "En tu día", style: "Serenata", duration: "3:10" },
      { title: "Feliz cumpleaños", style: "Festiva", duration: "2:45" },
      { title: "Qué bonita esta vida", style: "Alegre", duration: "3:30" },
      { title: "Cielito lindo", style: "Folclor mexicano", duration: "3:00" },
    ],
  },
  {
    id: "quince",
    label: "Quince años",
    songs: [
      { title: "Quince primaveras", style: "Vals", duration: "3:45" },
      { title: "Mi niña bonita", style: "Serenata", duration: "3:20" },
      { title: "Tiempo de vals", style: "Vals", duration: "4:00" },
      { title: "De niña a mujer", style: "Balada ranchera", duration: "3:30" },
    ],
  },
  {
    id: "padre",
    label: "Día del Padre",
    songs: [
      { title: "Mi viejo", style: "Homenaje", duration: "3:35" },
      { title: "Mi querido cascarrabias", style: "Ranchera", duration: "3:15" },
      { title: "Mi querido, mi viejo, mi amigo", style: "Balada", duration: "3:50" },
      { title: "Cuando quería ser grande", style: "Ranchera", duration: "3:40" },
    ],
  },
  {
    id: "show",
    label: "Show Mariachi",
    songs: [
      { title: "El rey", style: "Ranchera brava", duration: "3:05" },
      { title: "El son de la negra", style: "Son jalisciense", duration: "3:15" },
      { title: "México lindo y querido", style: "Clásico", duration: "3:25" },
      { title: "El sinaloense", style: "Instrumental festivo", duration: "2:50" },
      { title: "La bikina", style: "Son huasteco", duration: "3:15" },
    ],
  },
];

export const MILESTONES = [
  { year: "Febrero 2001", text: "Nace el proyecto musical del Mariachi Monterrey en Manizales." },
  { year: "Marzo 2001", text: "Damos el gran salto con nuestra primera serenata nocturna." },
  {
    year: "Feria de Manizales",
    text: "Tarimas emblemáticas acompañando a artistas como Ana Gabriel y Gabriel Arriaga.",
  },
  {
    year: "Mayo 2024",
    text: "Gran Noche de Gala en homenaje a las madres en el Teatro Los Fundadores.",
  },
  { year: "Hoy", text: "Más de 351 reseñas en Google con calificación de 4,9 estrellas." },
];

export const REVIEWS = [
  {
    initial: "V",
    author: "Valentina Betancur Martínez",
    quote:
      "Servicio de 10. Desde el primer contacto fueron muy atentos. Llegaron puntuales, bien presentados y tocaron espectacular en el cumpleaños de mi mamá.",
  },
  {
    initial: "N",
    author: "Natalia Serna",
    quote:
      "Un grupo maravilloso, impecable y puntual, con un excelente repertorio. Quedamos felices con la serenata de 15 años para nuestra hija.",
  },
  {
    initial: "J",
    author: "Juan David Aguirre",
    quote:
      "Envié una serenata desde el exterior para alguien muy especial y superaron todas las expectativas. Recibir el video fue un tesoro.",
  },
  {
    initial: "D",
    author: "David Alejandro Duque",
    quote:
      "Me encantó la calidez humana del grupo: cantaron con tanta entrega que parecía como si la serenata fuera para la mamá de ellos.",
  },
];

export const FAQS = [
  {
    q: "¿Cuánto cuesta una serenata?",
    a: "La serenata dentro de Manizales cuesta $300.000 COP e incluye el son de entrada, 6 canciones a tu elección, 1 canción de obsequio y el video de la serenata.",
  },
  {
    q: "¿Hacen serenatas fuera de la ciudad?",
    a: "Sí, viajamos a fincas y municipios cercanos. La serenata fuera de la ciudad incluye 8 canciones, 1 canción de obsequio y el video; el valor depende de la distancia.",
  },
  {
    q: "¿Puedo escoger las canciones de mi serenata?",
    a: "Claro. Puedes elegir directamente desde nuestro repertorio de más de 200 canciones o escribirnos tus favoritas al reservar por WhatsApp.",
  },
  {
    q: "¿Entregan el video de la presentación?",
    a: "Sí. Todas nuestras serenatas y shows incluyen la grabación en video para que revivas y compartas ese recuerdo siempre.",
  },
  {
    q: "¿En qué horarios atienden?",
    a: "Atendemos las 24 horas, todos los días del año: serenatas al amanecer, en la tarde o a medianoche bajo la ventana.",
  },
];

export interface BookingFormValues {
  name: string;
  service: string;
  occasion: string;
  date: string;
  time: string;
  location: string;
  songs: string;
  message: string;
}

export function buildWhatsAppBookingUrl(values: BookingFormValues): string {
  const lines = [
    `Hola, ${GROUP_INFO.name}. Quiero reservar una serenata:`,
    `• Nombre: ${values.name.trim()}`,
    `• Paquete: ${values.service}`,
    values.occasion ? `• Ocasión: ${values.occasion}` : "",
    `• Fecha: ${values.date}`,
    values.time ? `• Hora aproximada: ${values.time}` : "",
    values.location.trim() ? `• Lugar: ${values.location.trim()}` : "",
    values.songs.trim() ? `• Canciones elegidas: ${values.songs.trim()}` : "",
    values.message.trim() ? `• Detalles: ${values.message.trim()}` : "",
  ].filter(Boolean);

  return `https://wa.me/${GROUP_INFO.whatsappDigits}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function buildQuickWhatsAppUrl(text: string): string {
  return `https://wa.me/${GROUP_INFO.whatsappDigits}?text=${encodeURIComponent(text)}`;
}