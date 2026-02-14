import type { Trip } from "../model/trip.types";

export function TripHeader({ trip }: { trip: Trip }) {
  return (
    <header style={{ marginBottom: 18 }}>
      <h1 style={{ margin: 0, fontSize: 30 }}>{trip.city}</h1>
      <div style={{ opacity: 0.7, marginTop: 6 }}>
        {trip.country ? `${trip.country} · ` : ""}
        {trip.dateRange ?? ""}
      </div>
      <p style={{ marginTop: 12, fontSize: 16, lineHeight: 1.5 }}>{trip.intro}</p>
    </header>
  );
}
