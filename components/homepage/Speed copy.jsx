import Reveal from "@/components/Reveal";
import SplitReveal from "@/components/SplitReveal";

const aiModels = ["ChatGPT", "Perplexity", "Gemini", "Grok", "Claude"];

/* Body vertikálnej timeline. `side` = "left" | "right" (platí na md+). */
const timeline = [
  {
    side: "left",
    heading: "SEO ready",
    sub: "Google vás nájde skôr než konkurenciu.",
  },
  {
    side: "right",
    heading: "Viditeľní v AI",
    sub: "Odporučí vás aj umelá inteligencia.",
    pills: aiModels,
  },
  {
    side: "left",
    heading: "Cloudflare Protected",
    sub: "Online aj vtedy, keď to inde padá.",
  },
];

/*
  Loading demo je CSS placeholder (keyframes tgp-*-ours/theirs) — GSAP ho neskôr
  spustí RAZ pri vstupe do sekcie a reálne dopočíta časy.
*/
function SpeedHalf({ variant, label, tech, time, timeColor, uiPill, bar }) {
  return (
    <div className="relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/textures/moss.webp')",
          animation: `tgp-load-${variant} 8s linear infinite`,
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.12) 42%, rgba(0,0,0,0.82) 100%)",
        }}
      />
      <div
        className="absolute inset-0 flex items-center justify-center bg-[rgba(4,4,5,0.74)]"
        style={{ animation: `tgp-veil-${variant} 8s linear infinite` }}
      >
        <em
          className="h-[30px] w-[30px] rounded-full border-2 border-fg/14"
          style={{ borderTopColor: "rgba(242,242,242,0.7)", animation: "tgp-rotate 0.85s linear infinite" }}
        />
      </div>

      <div className="relative flex h-full flex-col justify-between px-[30px] pt-[26px] pb-6">
        <div className="flex items-center justify-between gap-4">
          <span className={`text-[11px] font-medium uppercase tracking-[0.18em] ${label.color}`}>
            {label.text}
          </span>
          <span className="text-[10px] uppercase tracking-[0.14em] text-fg/30">{tech}</span>
        </div>
        <div
          className="flex flex-col gap-[9px]"
          style={{ animation: `tgp-ui-${variant} 8s linear infinite` }}
        >
          <span className="h-3.5 w-[74%] rounded-sm bg-fg/88" />
          <span className="h-3.5 w-[46%] rounded-sm bg-fg/42" />
          <span className={`mt-2.5 h-7 w-[104px] rounded-full ${uiPill}`} />
        </div>
        <div>
          <div className="flex items-baseline gap-[11px]">
            <span className={`text-[clamp(30px,3.4vw,52px)] font-extralight leading-none tracking-[-0.05em] ${timeColor}`}>
              {time}
            </span>
            <span className="text-xs text-fg/42">do zobrazenia obsahu</span>
          </div>
          <div className="mt-[18px] h-0.5 overflow-hidden bg-fg/12">
            <div
              className={`h-full ${bar}`}
              style={{ animation: `tgp-bar-${variant} 8s linear infinite` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function TimelineItem({ item }) {
  const isLeft = item.side === "left";
  return (
    <Reveal as="div" className="relative">
      {/* Uzol na čiare */}
      <span className="absolute left-[9px] top-[18px] z-2 h-3.5 w-3.5 -translate-x-1/2 rounded-full border border-fg/30 bg-black md:left-1/2">
        <span className="absolute inset-[3px] rounded-full bg-primary" />
      </span>

      <div
        className={`pl-10 md:w-1/2 ${
          isLeft ? "md:ml-0 md:pl-0 md:pr-16 md:text-right" : "md:ml-auto md:pl-16"
        }`}
      >
        <h3 className="text-[clamp(30px,4vw,60px)] font-light leading-[1.05] tracking-[-0.04em]">
          {item.heading}
        </h3>
        <p className="mt-4 text-[clamp(16px,1.6vw,20px)] leading-[1.6] text-fg/55">
          {item.sub}
        </p>
        {item.pills && (
          <div className={`mt-6 flex flex-wrap gap-2.5 ${isLeft ? "md:justify-end" : ""}`}>
            {item.pills.map((p) => (
              <span
                key={p}
                className="rounded-full border border-fg/15 bg-fg/5 px-3.5 py-2 text-[13px] text-fg/70"
              >
                {p}
              </span>
            ))}
          </div>
        )}
      </div>
    </Reveal>
  );
}

export default function Speed() {
  return (
    <section
      id="rychlost"
      className="relative border-t border-fg/7 px-6 pt-[120px] pb-[170px] md:px-14"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mx-auto mb-20 max-w-[900px] text-center">
          <span className="text-[11px] uppercase tracking-[0.24em] text-fg/45">Rýchlosť</span>
          <SplitReveal
            as="h2"
            className="mx-auto mt-7 max-w-[22ch] text-[clamp(30px,4vw,62px)] font-light leading-[1.1] tracking-[-0.04em]"
          >
            Každá sekunda čakania vás stojí zákazníka
          </SplitReveal>
        </div>

        {/* MacBook (placeholder za 3D model) */}
        <div className="flex flex-col items-center">
          <div className="w-[min(1120px,100%)] rounded-t-2xl rounded-b-[3px] border border-fg/20 bg-[linear-gradient(180deg,#0e0e0f,#050505)] px-3.5 pt-3.5 pb-6">
            <div className="flex h-5 items-center justify-center">
              <span className="h-[5px] w-[5px] rounded-full bg-fg/22" />
            </div>
            <div className="relative grid aspect-[16/9.4] grid-cols-[1fr_1px_1fr] overflow-hidden rounded-sm border border-fg/12 bg-black">
              <SpeedHalf
                variant="ours"
                label={{ text: "Náš web", color: "text-primary" }}
                tech="Next.js"
                time="0,4 s"
                timeColor="text-primary"
                uiPill="bg-primary/90"
                bar="bg-primary"
              />
              <div className="bg-fg/14" />
              <SpeedHalf
                variant="theirs"
                label={{ text: "Konkurencia", color: "text-fg/60" }}
                tech="Šablóna + pluginy"
                time="4,8 s"
                timeColor="text-fg/55"
                uiPill="bg-fg/50"
                bar="bg-fg/50"
              />
            </div>
          </div>
          {/* Spodok laptopu */}
          <div
            className="h-[13px] w-[min(1260px,110%)] rounded-b-[10px] border border-t-0 border-fg/14 bg-[linear-gradient(180deg,#151515,#0a0a0a)]"
            style={{ clipPath: "polygon(1.5% 0, 98.5% 0, 100% 100%, 0 100%)" }}
          />
        </div>

        {/*
          Vertikálna timeline (Apple-style). Stredová čiara sa vo fáze 2 (GSAP)
          "rozsvieti" so scrollom (šedá → biely glow) a body sa objavujú
          striedavo vľavo/vpravo.
        */}
        <div className="relative mx-auto mt-[130px] max-w-[1050px]">
          <div
            className="absolute inset-y-0 left-[9px] w-[2px] -translate-x-1/2 md:left-1/2"
            style={{
              background:
                "linear-gradient(180deg, transparent, rgba(242,242,242,0.22) 12%, rgba(242,242,242,0.22) 88%, transparent)",
            }}
            aria-hidden="true"
          />
          <div className="flex flex-col gap-28 md:gap-[180px]">
            {timeline.map((item) => (
              <TimelineItem key={item.heading} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
