export function MapEmbed({ embedUrl, title }: { embedUrl: string; title: string }) {
  return (
    <section style={{ margin: "24px 0" }}>
      <h2 style={{ fontSize: 18, margin: "0 0 10px" }}>Mappa</h2>
      <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid #eee" }}>
        <iframe
          title={title}
          src={embedUrl}
          width="100%"
          height="520"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
