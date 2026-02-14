export type TripSlug = string;

export type POICategory =
  | "food"
  | "coffee"
  | "view"
  | "museum"
  | "walk"
  | "neighborhood"
  | "bar"
  | "other";

export type POI = {
  id: string;
  name: string;
  category: POICategory;
  googleMapsUrl?: string;
  note?: string;
  tags?: string[];
};

export type MicroNote = {
  id: string;
  title: string;
  why?: string;
  when?: string;
  tip?: string;
};

export type DayPlan = {
  id: string;
  label: string;
  summary?: string;
  pois: POI[];
  notes?: MicroNote[];
};

export type Trip = {
  slug: TripSlug;
  city: string;
  country?: string;
  dateRange?: string;
  intro: string;
  map: {
    myMapsEmbedUrl: string; // embed URL (d/embed?mid=...)
  };
  cover?: { image: string; alt: string };
  photos?: { src: string; alt?: string }[];
  days: DayPlan[];
};
