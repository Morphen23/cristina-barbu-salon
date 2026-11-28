export const salon = {
  name: "Color & Balayage",
  byline: "by Cristina Barbu",
  tagline: "Color · Balayage · București",
  description:
    "Atelier editorial de colorimetrie, balayage și styling pentru femei care caută lumină naturală, eleganță și rezultate impecabile.",
  email: "contact@cristinabarbu.ro",
  phone: "+40 7XX XXX XXX",
  phoneHref: "tel:+40700000000",
  address: "Color & Balayage · București",
  addressDetail: "Programare la adresă exactă după confirmare",
  instagram: "@cristinabarbu.color",
  /** Link către Google Maps (actualizează cu pin-ul real al salonului). */
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Color+Balayage+Cristina+Barbu+Bucuresti",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28504.43152235329!2d26.1025!3d44.4268!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b1ff4770ade5d1%3A0x6a0b1b4b4b4b4b4b!2sBucure%C8%99ti!5e0!3m2!1sro!2sro!4v1700000000000!5m2!1sro!2sro",
} as const;

/** Alias folosit în header, footer și metadata. */
export const business = salon;

export type ServiceCategory = "color" | "cut" | "treatment";

export type Service = {
  id: string;
  name: string;
  description: string;
  price: number;
  priceLabel?: string;
  durationMinutes: number;
  durationLabel?: string;
  category: ServiceCategory;
};

export const services: Service[] = [
  {
    id: "consultatie",
    name: "Consultație",
    description: "Analiză personalizată, alegerea nuanței și plan de transformare.",
    price: 0,
    priceLabel: "Gratuit la programare",
    durationMinutes: 30,
    durationLabel: "~30 min",
    category: "color",
  },
  {
    id: "balayage-partial",
    name: "Balayage partial (contur)",
    description: "Montaj, nuanțare + coafat.",
    price: 600,
    priceLabel: "600–1000 lei",
    durationMinutes: 210,
    durationLabel: "~3–4 ore",
    category: "color",
  },
  {
    id: "balayage-50",
    name: "Balayage 50%",
    description: "Montaj, nuanțare, tratament, coafat.",
    price: 800,
    priceLabel: "800–1400 lei",
    durationMinutes: 300,
    durationLabel: "de la 5 ore",
    category: "color",
  },
  {
    id: "reversed-balayage",
    name: "Reversed Balayage",
    description: "Tehnica reversed balayage — contrast și profunzime, finisaj premium.",
    price: 900,
    priceLabel: "900–1500 lei",
    durationMinutes: 330,
    durationLabel: "~5–6 ore",
    category: "color",
  },
  {
    id: "balayage-total",
    name: "Balayage Total",
    description: "Transformare completă — montaj, nuanțare, tratament, coafat.",
    price: 1000,
    priceLabel: "1000–1800 lei",
    durationMinutes: 420,
    durationLabel: "~7 ore",
    category: "color",
  },
  {
    id: "colorare-completa",
    name: "Culoare completă",
    description:
      "Vopsit rădăcină + lungime.\n• Păr scurt — 200 lei\n• Păr mediu — 300 lei\n• Păr lung — 400 lei\n• Păr foarte lung și des — 450–600 lei",
    price: 200,
    priceLabel: "200–600 lei",
    durationMinutes: 120,
    durationLabel: "~2 ore",
    category: "color",
  },
  {
    id: "tuns",
    name: "Tuns",
    description:
      "• Păr scurt — 60 lei\n• Păr mediu — 70 lei\n• Păr lung — 80 lei",
    price: 60,
    priceLabel: "60–80 lei",
    durationMinutes: 45,
    durationLabel: "~45 min",
    category: "cut",
  },
  {
    id: "tuns-pachet-complet",
    name: "Tuns pachet complet",
    description:
      "Tuns + spălat + styling.\n• Păr scurt — 130 lei\n• Păr mediu — 160 lei\n• Păr lung — 180 lei",
    price: 130,
    priceLabel: "130–180 lei",
    durationMinutes: 90,
    durationLabel: "~1h30",
    category: "cut",
  },
  {
    id: "tuns-personalizat",
    name: "Tuns personalizat",
    description: "Schimbare de formă — tuns adaptat siluetei și stilului tău.",
    price: 100,
    priceLabel: "100 lei",
    durationMinutes: 60,
    durationLabel: "~1 oră",
    category: "cut",
  },
  {
    id: "tratament",
    name: "Tratament reconstrucție",
    description: "Tratament intensiv pentru păr deteriorat sau uscat.",
    price: 150,
    priceLabel: "de la 150 lei",
    durationMinutes: 45,
    durationLabel: "~45 min",
    category: "treatment",
  },
];

export const categoryLabels: Record<ServiceCategory, string> = {
  color: "Colorimetrie & balayage",
  cut: "Tunsoare & styling",
  treatment: "Tratamente",
};

export const categoryOrder: ServiceCategory[] = ["color", "cut", "treatment"];

export type SignaturePillar = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  editorial: string;
  priceHint: string;
  durationHint: string;
  defaultServiceId: string;
  serviceIds: string[];
  desktopRotate: number;
  ambient: string;
  ambientSoft: string;
  beforeImage: string;
  afterImage: string;
  ritual: string[];
};

export const signaturePillars: SignaturePillar[] = [
  {
    id: "airtouch",
    title: "AirTouch & Balayage",
    tagline: "Lumină trasă prin păr",
    description:
      "Tehnici de montaj și nuanțare pe măsură — de la contur delicat la transformare totală.",
    editorial:
      "Aer, pensulă și nuanțare precisă. Construim lumină care se mișcă natural pe lungime, fără linii dure — doar treceri moi, ca un film pe lumină caldă.",
    priceHint: "de la 600 lei",
    durationHint: "3–7 ore",
    defaultServiceId: "balayage-50",
    serviceIds: [
      "balayage-partial",
      "balayage-50",
      "reversed-balayage",
      "balayage-total",
    ],
    desktopRotate: -8,
    ambient: "rgba(212, 175, 55, 0.28)",
    ambientSoft: "rgba(232, 196, 120, 0.18)",
    beforeImage: "/images/refresh.jpg?v=hair2",
    afterImage: "/images/balayage.jpg?v=hair2",
    ritual: [
      "Consultație & hartă de lumină",
      "Montaj AirTouch / balayage",
      "Nuanțare & gloss de finisaj",
      "Styling editorial",
    ],
  },
  {
    id: "color",
    title: "Colorimetrie & Gloss",
    tagline: "Nuanță cu strălucire salon",
    description:
      "Culoare completă, gloss de finisaj și reconstrucție de ton după consultație.",
    editorial:
      "Pigment, reflex și control pe rădăcină. O culoare curată, cu gloss care ține — pentru un look perlat, dens, de salon.",
    priceHint: "200–600 lei",
    durationHint: "~2 ore",
    defaultServiceId: "colorare-completa",
    serviceIds: ["colorare-completa", "consultatie"],
    desktopRotate: -3,
    ambient: "rgba(230, 220, 210, 0.35)",
    ambientSoft: "rgba(200, 190, 180, 0.2)",
    beforeImage: "/images/portrait.jpg?v=hair2",
    afterImage: "/images/color.jpg?v=hair2",
    ritual: [
      "Analiză de ton & porozitate",
      "Aplicare pe rădăcină + lungime",
      "Gloss de reflex",
      "Finisaj oglindă",
    ],
  },
  {
    id: "cut",
    title: "Tunsoare & Styling",
    tagline: "Siluetă & mișcare",
    description:
      "Tuns personalizat, pachet complet cu styling sau refresh de formă între colorări.",
    editorial:
      "Formă care urmează oasele feței și textura părului. Tunsoare cu intenție — apoi styling care ține mișcarea, nu doar poza.",
    priceHint: "60–180 lei",
    durationHint: "45–90 min",
    defaultServiceId: "tuns-pachet-complet",
    serviceIds: ["tuns", "tuns-pachet-complet", "tuns-personalizat"],
    desktopRotate: 3,
    ambient: "rgba(212, 160, 150, 0.3)",
    ambientSoft: "rgba(232, 190, 175, 0.18)",
    beforeImage: "/images/stylist.jpg?v=hair2",
    afterImage: "/images/cut.jpg?v=hair2",
    ritual: [
      "Consultare de siluetă",
      "Tuns pe uscat / umed",
      "Spălat & tratament ușor",
      "Styling de mișcare",
    ],
  },
  {
    id: "treatment",
    title: "Tratamente & Reconstrucție",
    tagline: "Îngrijire profundă",
    description:
      "Tratamente intensive pentru porozitate, uscare și păr sensibilizat de decolorare.",
    editorial:
      "Fibre odihnite, strălucire revenită. Ritual de reconstrucție pentru părul care a trecut prin lumină intensă — elasticitate, touch și reflex.",
    priceHint: "de la 150 lei",
    durationHint: "~45 min",
    defaultServiceId: "tratament",
    serviceIds: ["tratament"],
    desktopRotate: 8,
    ambient: "rgba(200, 169, 126, 0.32)",
    ambientSoft: "rgba(212, 175, 55, 0.16)",
    beforeImage: "/images/salon-detail.jpg?v=hair2",
    afterImage: "/images/treatment.jpg?v=hair2",
    ritual: [
      "Diagnostic de fibră",
      "Aplicare tratament intensiv",
      "Sigilare & gloss",
      "Brushing delicat",
    ],
  },
];

export const schedule = {
  slotIntervalMinutes: 30,
  days: {
    0: null,
    1: { open: "10:00", close: "19:00" },
    2: { open: "10:00", close: "19:00" },
    3: { open: "10:00", close: "19:00" },
    4: { open: "10:00", close: "19:00" },
    5: { open: "10:00", close: "19:00" },
    6: { open: "10:00", close: "16:00" },
  } as Record<number, { open: string; close: string } | null>,
  maxDaysAhead: 60,
};

export function getServiceById(id: string): Service | undefined {
  return services.find((s) => s.id === id);
}

export function formatServiceDuration(service: Service): string {
  return service.durationLabel ?? `~${service.durationMinutes} min`;
}

export function formatServicePrice(service: Service): string {
  return (
    service.priceLabel ??
    (service.price === 0 ? "Gratuit" : `${service.price} lei`)
  );
}