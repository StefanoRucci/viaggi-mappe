import type { DayPlan } from "../model/trip.types";

export function DaySection({ day }: { day: DayPlan }) {
  return (
    <section style={{ margin: "28px 0" }}>
      <h2 style={{ fontSize: 18, margin: "0 0 6px" }}>{day.label}</h2>
      {day.summary ? <p style={{ margin: "0 0 12px", opacity: 0.75 }}>{day.summary}</p> : null}

      <ul style={{ paddingLeft: 18, margin: 0 }}>
        {day.pois.map((p) => (
          <li key={p.id} style={{ marginBottom: 10 }}>
            <div>
              <strong>{p.name}</strong> <span style={{ opacity: 0.55 }}>({p.category})</span>
            </div>
            {p.note ? <div style={{ opacity: 0.85 }}>{p.note}</div> : null}
          </li>
        ))}
      </ul>

      {day.notes?.length ? (
        <div style={{ marginTop: 14 }}>
          {day.notes.map((n) => (
            <div
              key={n.id}
              style={{
                border: "1px solid #eee",
                borderRadius: 12,
                padding: 12,
                marginTop: 10,
              }}
            >
              <strong>{n.title}</strong>
              {n.why ? <div>Perché: {n.why}</div> : null}
              {n.when ? <div>Quando: {n.when}</div> : null}
              {n.tip ? <div>Tip: {n.tip}</div> : null}
            </div>
          ))}
        </div>
      ) : null}
    </section>
  );
}
