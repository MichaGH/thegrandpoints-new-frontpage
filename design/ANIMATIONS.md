# Animačný scenár — thegrandpoints.com/sk

GSAP + ScrollTrigger. Sekcie sú číslované podľa poradia v mockupe.
Predvolené easing: `expo.out` pre vstupy, `power2.out` pre stavy, `scrub: 1` pre pinnuté sekcie.
Rešpektuj `prefers-reduced-motion` — v tom prípade všetko len fade 0 → 1, žiadne posuny ani piny.

## 01 Hero
Pozadie = video / React-Bits vrstva (v mockupe ju zastupuje textúra). H1 SplitText po slovách, `y: 110% → 0`, stagger 0.08, expo.out, delay 0.3. Nav a CTA fade až po dobehnutí nadpisu. Pri scrolle hero parallaxne odchádza (`yPercent: 18`, textúra 30).

## 02 Klienti
Nekonečný marquee, 46 s lineárne, pauza pri hover. Maska po stranách rieši vstup a výstup log.

## 03 Statement
Nadpis SplitText po riadkoch s maskou (`clip-path: inset(0 0 100% 0) → inset(0)`), stagger 0.12. Slovo „najlepšie" prichádza o 0.4 s neskôr a rozsvieti sa do accentu. Čísla: counter 0 → hodnota, 1.6 s, power3.out, stagger 0.15.

## 04 Tvorba webstránok
Nadpis SplitText. Tri karty batch-in, `y: 40 → 0`, stagger 0.09. Hover: karta sa zdvihne o 8 px a mockup vnútri sa posunie o 6 px nahor (parallax vrstva).
Rail „A vieme do neho zapojiť čokoľvek" sa hýbe so scrollom (`x: -80 → 0`) a dá sa ťahať myšou aj prstom (drag-to-scroll, momentum).

## 05 Maska GRAND
ScrollTrigger `pin`, `scrub: 1`, `end: "+=140%"`. SVG maska: čierna vrstva s vyrezaným slovom GRAND, `scale: 26 → 1` — slovo padá na diváka a odkrýva sekciu za sebou. V mockupe simulované cez `background-clip: text`.

## 06 Návrh zadarmo
Najsilnejší moment stránky — zaslúži si pin. Prehliadač priletí (`y: 60 → 0`, `rotateX: 8 → 0`), URL riadok sa „dopíše" (SplitText po znakoch), potom sa obsah vnútra postaví po vrstvách: logo, nadpis, tlačidlo, karty (stagger 0.08). Kurzor je gsap MotionPath po ceste nav → tlačidlo → karta, pri kliku `scale: 0.85` + ripple. Cyklus 6 s, opakuje sa. Číslo 0 € counterom z 1 200 → 0.

## 07 Rýchlosť — pin (kľúčová sekcia)
Sem príde **3D MacBook**. Scroll: model priletí zdola, veko `0° → 105°`, kamera dolieha na obrazovku až do full-bleed, potom sa odzoomuje.
V momente dozoomovania sa test spustí **naraz na oboch poloviciach**:
- obe polovice sú šedé (`grayscale(1) brightness(0.42) blur(8px)`) + tmavý závoj + spinner,
- **naša** sa po **0,4 s** rozsvieti do plnej farby a obsah nabehne (`y: 12 → 0`),
- **konkurencia** zostáva zaseknutá do **4,8 s**, až potom sa načíta.
Čísla (0,4 s / 4,8 s) dopočítava counter v reálnom čase, progress bary rastú so skutočným časom.
Prehrá sa **RAZ** pri vstupe do sekcie, potom sa zjaví nenápadné „Prehrať znova ↻". Loop v HTML mockupe (8 s cyklus, CSS keyframes `tgp-load-*`, `tgp-veil-*`, `tgp-ui-*`, `tgp-bar-*`) je len na ukážku — v produkcii nie je loop.
Pod laptopom trojpás (Technické SEO / Viditeľní v AI / Cloudflare Protected) fade + `y: 24 → 0`, stagger 0.1.

## 08 Mobil — pin
Telefón je pinnutý vľavo (v produkcii 3D model). Tri tvrdenia vpravo sa odkrývajú po jednom: text `y: 28 → 0`, aktívne 100 % opacity, ostatné 35 %. Pri každom telefón prepne obsah na obrazovke a jemne sa dotočí (`rotateY: 10 → 0`).

## 09 Ostatné služby
Karty batch-in po troch, `y: 30 → 0`, stagger 0.06. Hover: border zosvetlí, „Detail služby →" posunie šípku o 6 px.

## 10 Proces
Linka rastie so scrollom (`scaleX: 0 → 1`, `transform-origin: left`, scrub). Bodky sa rozsvietia do accentu, keď ich linka dosiahne; text každého kroku fade + `y: 20 → 0`.

## 11 Nová firma
Textúra vnútri rámu parallax `yPercent: -10`. Šesť položiek zoznamu batch-in, stagger 0.06.

## 13 FAQ
Otvorenie: výška auto cez `gsap.to({height})`, 0.45 s, power2.out; znamienko `+` rotuje na `−`.

## 14 Kontakt
Textúra sa dvíha (`yPercent: -20`), takže sa vizuálne vraciame tam, kde hero začal. Nadpis SplitText po slovách, tlačidlá fade + `scale: 0.96 → 1`.
