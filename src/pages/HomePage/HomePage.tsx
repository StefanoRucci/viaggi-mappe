import { Link } from "react-router-dom";
import { getAllTrips } from "../../features/trips/api/tripsRepo";
import { Container } from "../../shared/ui/Container";

export function HomePage() {
  const trips = getAllTrips();

  return (
    <Container>
      <h1 style={{ margin: "0 0 6px" }}>Itinerari vissuti</h1>
      <p style={{ marginTop: 0, opacity: 0.75 }}>
        Mappe + micro-note: niente hype, niente sponsorizzate.
      </p>

      <div style={{ display: "grid", gap: 12, marginTop: 18 }}>
        {trips.map((t) => (
          <Link
            key={t.slug}
            to={`/trip/${t.slug}`}
            style={{
              textDecoration: "none",
              border: "1px solid #eee",
              borderRadius: 12,
              padding: 14,
              display: "block",
            }}
          >
            <div style={{ fontSize: 18, fontWeight: 650 }}>{t.city}</div>
            <div style={{ opacity: 0.7, marginTop: 4 }}>
              {(t.country ? `${t.country} · ` : "") + (t.dateRange ?? "")}
            </div>
            <div style={{ opacity: 0.85, marginTop: 8 }}>{t.intro}</div>
          </Link>
        ))}
      </div>
    </Container>
  );
}
