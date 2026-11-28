export type ServiceVisual = {
  caption: string;
  mood: string;
};

export const serviceVisuals: Record<string, ServiceVisual> = {
  "balayage-partial": {
    caption: "Contur luminos, finisaj natural",
    mood: "Balayage · lumină discretă",
  },
  "balayage-50": {
    caption: "Montaj & nuanțare pe 50%",
    mood: "Balayage editorial",
  },
  "reversed-balayage": {
    caption: "Contrast și profunzime",
    mood: "Reversed balayage",
  },
  "balayage-total": {
    caption: "Transformare completă",
    mood: "Balayage total",
  },
  "colorare-completa": {
    caption: "Culoare uniformă, gloss",
    mood: "Colorimetrie",
  },
  consultatie: {
    caption: "Plan personalizat de nuanță",
    mood: "Consultație",
  },
  tuns: { caption: "Tuns clasic", mood: "Siluetă precisă" },
  "tuns-pachet-complet": {
    caption: "Tuns, spălat, styling",
    mood: "Pachet complet",
  },
  "tuns-personalizat": {
    caption: "Schimbare de formă",
    mood: "Tuns creativ",
  },
  tratament: {
    caption: "Reconstrucție intensivă",
    mood: "Îngrijire profundă",
  },
};

export type Stylist = {
  id: string;
  name: string;
  role: string;
  bio: string;
  initials: string;
};

export const stylists: Stylist[] = [
  {
    id: "cristina",
    name: "Cristina Barbu",
    role: "Colorist & fondatoare Color & Balayage",
    bio: "Specialistă color & balayage — rezultate naturale, luminoase, gândite pe măsură.",
    initials: "CB",
  },
];

export function getServiceVisual(serviceId: string): ServiceVisual {
  return (
    serviceVisuals[serviceId] ?? {
      caption: "Experiență Color & Balayage",
      mood: "by Cristina Barbu",
    }
  );
}

export function getStylistById(id: string): Stylist | undefined {
  return stylists.find((s) => s.id === id);
}