import { useEffect } from "react";
import { useParams } from "react-router-dom";

import { getTripBySlug } from "../../features/trips/api/tripsRepo";
import { Container } from "../../shared/ui/Container";
import { DaySection, MapEmbed, TripHeader } from "../../features/trips/ui";

export function TripPage() {
  const { slug } = useParams();
  const trip = slug ? getTripBySlug(slug) : undefined;

  useEffect(() => {
    document.title = trip
      ? `${trip.city} · Itinerari vissuti`
      : "Trip non trovato · Itinerari vissuti";
  }, [trip]);

  if (!trip) {
    return (
      <Container>
        <h1>Trip non trovato</h1>
        <p style={{ opacity: 0.7 }}>slug: {String(slug)}</p>
        <p style={{ opacity: 0.7 }}>
          Debug: controlla in console se vedi <code>{">>> TripPage render"}</code>.
        </p>
      </Container>
    );
  }

  return (
    <Container>
      <TripHeader trip={trip} />
      <MapEmbed embedUrl={trip.map.myMapsEmbedUrl} title={`Mappa ${trip.city}`} />

      {trip.days.map((day) => (
        <DaySection key={day.id} day={day} />
      ))}
    </Container>
  );
}
