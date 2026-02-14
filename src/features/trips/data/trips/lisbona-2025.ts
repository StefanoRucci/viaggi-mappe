import type { Trip } from "../../model/trip.types";

export const lisbona2025: Trip = {
  slug: "lisbona-2025",
  city: "Lisbona",
  country: "Portogallo",
  dateRange: "Apr 2025",
  intro: "3 giorni camminando e mangiando bene, evitando la roba da hype.",
  map: {
    myMapsEmbedUrl: "https://www.google.com/maps/d/embed?mid=XXXXX",
  },
  cover: { image: "/images/lisbona-2025/cover.webp", alt: "Tramonto su Lisbona" },
  photos: [{ src: "/images/lisbona-2025/01.webp", alt: "Vicoli" }],
  days: [
    {
      id: "d1",
      label: "Giorno 1",
      summary: "Arrivo, giro a piedi, cena easy.",
      pois: [
        { id: "p1", name: "Passeggiata ad Alfama", category: "walk", note: "Meglio mattina presto." },
        { id: "p2", name: "Tasquinha locale", category: "food", note: "Semplice e piena di gente del posto." },
      ],
      notes: [{ id: "n1", title: "Mood", tip: "Zero rincorsa ai viewpoint virali." }],
    },
  ],
};
