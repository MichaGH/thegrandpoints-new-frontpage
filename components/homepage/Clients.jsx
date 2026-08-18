const clients = [
  "Klient 01",
  "Klient 02",
  "Klient 03",
  "Klient 04",
  "Klient 05",
  "Klient 06",
  "Klient 07",
  "Klient 08",
];

// Textové placeholdery — v produkcii ich nahradia logá klientov.
function ClientRow() {
  return (
    <div className="flex items-center gap-[92px] pr-[92px] text-[19px] font-medium uppercase tracking-[0.1em] text-fg/30">
      {clients.map((name, i) => (
        <span key={i}>{name}</span>
      ))}
    </div>
  );
}

export default function Clients() {
  return (
    <section className="group relative overflow-hidden border-y border-fg/7 py-10">
      <div
        className="flex w-max group-hover:[animation-play-state:paused]"
        style={{
          animation: "tgp-marquee 46s linear infinite",
          maskImage:
            "linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent)",
        }}
      >
        <ClientRow />
        <ClientRow />
      </div>
    </section>
  );
}
