import type { Trip } from "../../model/trip.types";

export const cracovia2025: Trip = {
  slug: "cracovia-2025",
  city: "Cracovia",
  country: "Polonia",
  dateRange: "Set 2025",
  intro: "4 giorni tra il centro storico, Kazimierz e qualche uscita fuori porta. Niente tour organizzati.",
  map: {
    myMapsEmbedUrl: "https://www.google.com/maps/d/embed?mid=YYYYY",
  },
  cover: { image: "/images/cracovia-2025/cover.webp", alt: "Rynek Główny al tramonto" },
  photos: [
    { src: "/images/cracovia-2025/01.webp", alt: "Kazimierz" },
    { src: "/images/cracovia-2025/02.webp", alt: "Wawel visto dal fiume" },
  ],
  days: [
    {
      id: "d1",
      label: "Giorno 1",
      summary: "Arrivo, sistemazione, prima passeggiata serale in centro.",
      pois: [
        {
          id: "p1",
          name: "Rynek Główny",
          category: "walk",
          note: "La piazza principale. Di sera si svuota un po' dai turisti, vale la pena tornarci.",
        },
        {
          id: "p2",
          name: "Milk Bar Tomasza",
          category: "food",
          note: "Bar mleczny classico, prezzi assurdi, cibo polacco autentico. Coda breve ma si smaltisce.",
        },
        {
          id: "p3",
          name: "Piwnica Pod Złotą Pipą",
          category: "bar",
          note: "Birra artigianale locale in cantina. Poco turistico.",
        },
      ],
      notes: [
        {
          id: "n1",
          title: "Trasporti",
          tip: "Tram e bus coprono bene tutto il centro. Biglietto da 20 min vale per gli spostamenti brevi.",
        },
      ],
    },
    {
      id: "d2",
      label: "Giorno 2",
      summary: "Kazimierz tutto il giorno.",
      pois: [
        {
          id: "p4",
          name: "Kazimierz",
          category: "neighborhood",
          note: "Ex quartiere ebraico, ora pieno di caffè e gallerie. Meglio esplorarlo a piedi senza meta.",
        },
        {
          id: "p5",
          name: "Synagoga Remuh",
          category: "museum",
          note: "Piccola e raccolta. Il cimitero annesso è particolarmente toccante.",
        },
        {
          id: "p6",
          name: "Café Mleczarnia",
          category: "coffee",
          note: "Caffè storico di Kazimierz. Arredamento d'epoca, ottima torta di papavero.",
        },
        {
          id: "p7",
          name: "Mercato di Plac Nowy",
          category: "food",
          note: "Zapiekanka la mattina. Coda, ma ne vale la pena. Arrivare prima delle 11.",
        },
      ],
      notes: [
        {
          id: "n2",
          title: "Orari musei",
          tip: "Molti musei di Kazimierz chiudono il lunedì. Controllare prima.",
          when: "Tutta la giornata",
        },
      ],
    },
    {
      id: "d3",
      label: "Giorno 3",
      summary: "Wawel al mattino, pomeriggio libero.",
      pois: [
        {
          id: "p8",
          name: "Castello di Wawel",
          category: "museum",
          note: "Arrivare entro le 9 per evitare code. I biglietti per la cattedrale si prendono separati.",
        },
        {
          id: "p9",
          name: "Sentiero lungo la Vistola",
          category: "walk",
          note: "Dal castello verso est, lungo il fiume. Tranquillo e fuori dai circuiti turistici.",
        },
        {
          id: "p10",
          name: "Bar Vis-à-vis",
          category: "food",
          note: "Pierogi fatti bene, porzioni generose, ambiente informale.",
        },
      ],
      notes: [],
    },
    {
      id: "d4",
      label: "Giorno 4",
      summary: "Mattina libera, rientro nel pomeriggio.",
      pois: [
        {
          id: "p11",
          name: "Stary Kleparz",
          category: "food",
          note: "Mercato coperto storico. Ottimo per comprare qualcosa da portare a casa.",
        },
        {
          id: "p12",
          name: "Passeggiata alle Planty",
          category: "walk",
          note: "Parco ad anello intorno al centro storico. Rilassante, buono per l'ultima ora prima del taxi.",
        },
      ],
      notes: [
        {
          id: "n3",
          title: "Aeroporto",
          tip: "Bus 208 dalla stazione centrale, circa 40 min. Evitare i taxi davanti all'aeroporto, meglio app Bolt.",
          when: "Prima della partenza",
        },
      ],
    },
  ],
};
