import { trips } from "../data/trips.index";
import type { Trip, TripSlug } from "../model/trip.types";

export function getAllTrips(): Trip[] {
  return trips.slice();
}

export function getTripBySlug(slug: TripSlug): Trip | undefined {
  return trips.find((t) => t.slug === slug);
}
