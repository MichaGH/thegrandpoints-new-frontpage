"use client";

import { useRef } from "react";

const railStroke = "rgba(242,242,242,0.8)";
const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: railStroke,
  strokeWidth: 1.2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: "h-[26px] w-[26px]",
};

const railItems = [
  {
    label: "Rezervačný systém",
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M3 10h18M8 3v4M16 3v4" />
      </svg>
    ),
  },
  {
    label: "Online platby",
    icon: (
      <svg {...iconProps}>
        <rect x="2" y="6" width="20" height="12" rx="2" />
        <path d="M2 10h20M6 14h4" />
      </svg>
    ),
  },
  {
    label: "Cenníky a katalógy",
    icon: (
      <svg {...iconProps}>
        <path d="M4 6h16M4 12h16M4 18h10" />
      </svg>
    ),
  },
  {
    label: "Fakturácia",
    icon: (
      <svg {...iconProps}>
        <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z" />
        <path d="M9 8h6M9 12h6" />
      </svg>
    ),
  },
  {
    label: "CRM a klientská zóna",
    icon: (
      <svg {...iconProps}>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
        <path d="M16 5.5a3 3 0 010 5.8M18 20c0-2.4-1-4.5-2.5-5.6" />
      </svg>
    ),
  },
  {
    label: "Individuálne integrácie",
    icon: (
      <svg {...iconProps}>
        <path d="M9 7V4M15 7V4M8 7h8v5a4 4 0 01-8 0V7zM12 16v4" />
      </svg>
    ),
  },
  {
    label: "Analytika",
    icon: (
      <svg {...iconProps}>
        <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
      </svg>
    ),
  },
  {
    label: "AI chatbot",
    icon: (
      <svg {...iconProps}>
        <path d="M4 5h16v11H9l-5 4V5z" />
        <path d="M9 10h.01M13 10h.01" />
      </svg>
    ),
  },
  {
    label: "SEO a GEO",
    icon: (
      <svg {...iconProps}>
        <circle cx="11" cy="11" r="6" />
        <path d="M20 20l-4.5-4.5" />
      </svg>
    ),
  },
  {
    label: "Prémiové animácie",
    icon: (
      <svg {...iconProps}>
        <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />
        <path d="M19 17l.9 2.1L22 20l-2.1.9L19 23" />
      </svg>
    ),
  },
  {
    label: "Pixel integrácie",
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
      </svg>
    ),
  },
];

function ArrowButton({ dir, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "prev" ? "Predchádzajúce" : "Ďalšie"}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-fg/16 text-fg/70 transition-colors hover:border-fg hover:text-fg"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        {dir === "prev" ? <path d="M15 6l-6 6 6 6" /> : <path d="M9 6l6 6-6 6" />}
      </svg>
    </button>
  );
}

export default function ServicesRail() {
  const railRef = useRef(null);

  const scrollBy = (amount) => {
    railRef.current?.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <div className="mt-[110px]">
      <div className="mb-10 flex items-end justify-between gap-10">
        <h3 className="text-[clamp(24px,2.4vw,40px)] font-light tracking-[-0.035em]">
          A vieme do neho zapojiť čokoľvek
        </h3>
        <div className="flex shrink-0 gap-2.5">
          <ArrowButton dir="prev" onClick={() => scrollBy(-488)} />
          <ArrowButton dir="next" onClick={() => scrollBy(488)} />
        </div>
      </div>
      <div
        ref={railRef}
        className="no-scrollbar -mr-14 flex gap-3.5 overflow-x-auto py-0.5 pr-14"
        style={{
          maskImage: "linear-gradient(90deg, #000 88%, transparent)",
          WebkitMaskImage: "linear-gradient(90deg, #000 88%, transparent)",
        }}
      >
        {railItems.map((item) => (
          <div
            key={item.label}
            className="flex h-[230px] w-[230px] shrink-0 flex-col justify-between rounded-[24px] border border-fg/9 bg-[linear-gradient(180deg,#131316,#0A0A0B)] px-7 py-[30px] transition-[translate,border-color] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:-translate-y-[5px] hover:border-fg/24"
          >
            {item.icon}
            <span className="text-[19px] font-normal leading-[1.25] tracking-[-0.02em] text-fg/92">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
