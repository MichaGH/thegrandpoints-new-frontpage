# Handoff: The Grand Points — homepage (SK)

## Overview
Homepage pre **thegrandpoints.com/sk** — web/marketingová agentúra. Cieľ stránky: predať tvorbu webstránok ako hlavnú službu, dostať návštevníka k „návrh zadarmo do 48 hodín" a až potom ukázať ostatné služby (SEO, marketing, sociálne siete, grafika, rebranding, správa).

Jazyk stránky je **slovenčina** — všetky texty v mockupe sú finálne kandidátne texty, nie lorem ipsum.

## About the design files
Súbory v tomto balíku sú **dizajnová referencia vytvorená v HTML** — prototyp, ktorý ukazuje zamýšľaný vzhľad a správanie. **Nie je to produkčný kód na skopírovanie.**

Úlohou je **znovu postaviť tento dizajn v cieľovom prostredí** — tu konkrétne **Next.js (App Router) + React**, s Tailwind alebo CSS modulmi podľa zvyklostí projektu, animácie GSAP + ScrollTrigger, 3D cez react-three-fiber. Mockup používa inline štýly, pretože to vyžadoval nástroj, v ktorom vznikol — v Next.js ich preveď na komponenty a triedy/tokeny, neprenášaj inline styly jeden k jednému.

## Fidelity
**High-fidelity.** Farby, typografia, rozostupy a rozloženie sú finálne a majú sa zopakovať verne. Výnimky, ktoré sú v mockupe len zástupné:
- 3D modely (MacBook v sekcii Rýchlosť, telefón v sekcii Mobil) sú nahradené CSS mockupmi — prídu skutočné 3D modely.
- Fotky/textúry (`moss`, `terrain`, `stones_noir`) sú placeholdery.
- Logá klientov v marquee sú textové placeholdery.
- Video pozadie v hero je nahradené statickou textúrou.

## Files
- `homepage.html` — kompletný dizajn, jeden samostatný súbor, otvorí sa v prehliadači (obrázky sú inlinované). **Toto je hlavná referencia.**
- `ANIMATIONS.md` — animačný scenár pre každú sekciu (GSAP, ScrollTrigger, timing, easing).
- `assets/` — pôvodné obrázky použité v mockupe.

## Design tokens

### Farby
| Token | Hex | Použitie |
|---|---|---|
| `bg` | `#000000` | pozadie stránky |
| `bg-elevated` | `#050505` | tmavé sekcie, pätka |
| `surface` | `#0A0A0B` → `#131316` | karty (lineárny gradient 180°) |
| `surface-card` | `#08080A` → `#15151A` | veľké karty webstránok (gradient 180°, 58 %) |
| `text` | `#F2F2F2` | primárny text |
| `text-muted` | `rgba(242,242,242,0.55)` | odstavce |
| `text-dim` | `rgba(242,242,242,0.42)` | popisky, eyebrow |
| `hairline` | `rgba(242,242,242,0.08–0.12)` | linky a okraje |
| **`primary`** | **`#00d3f2`** | akcent — CTA hover, aktívne stavy, čísla, ikony |

V exportovanom HTML je primary **napevno `#00d3f2`**. V Next.js z toho sprav jednu CSS premennú (`--primary`).

### Typografia
Jediné písmo: **Poppins** (Google Fonts), váhy 200 / 300 / 400 / 500.
| Rola | Veľkosť | Váha | Letter-spacing | Line-height |
|---|---|---|---|---|
| H1 hero | `clamp(44px, 7vw, 118px)` | 300 | -0.045em | 1.0 |
| H2 sekcia | `clamp(30px, 4vw, 62px)` | 300 | -0.04em | 1.06–1.14 |
| H3 veľké tvrdenie | `clamp(24px, 2.6vw, 40px)` | 300 | -0.035em | 1.1 |
| H3 karta | `clamp(26px, 2.4vw, 38px)` | 400 | -0.035em | 1.05 |
| Veľké číslo | `clamp(30px, 3.4vw, 52px)` | 200 | -0.05em | 1 |
| Body | 15–17px | 300 | — | 1.6–1.7 |
| Eyebrow | 11px, uppercase | 300–500 | 0.2–0.24em | — |

### Rozostupy a tvary
- Šírka obsahu: `max-width: 1440px`, horizontálny padding `56px`.
- Vertikálny rytmus sekcií: `padding-bottom: 170px`, medzi blokmi 90–110px.
- Radius: karty služieb `30px`, ikonové karty `24px`, mockup obrazovky `12–13px`, pill/CTA `100px`, telefón `46px` (rám) / `36px` (displej).
- Tiene: karty `0 -26px 70px rgba(0,0,0,0.7)` (mockup zdola), telefón `0 40px 100px rgba(0,0,0,0.8)`.
- Hover kariet: `translateY(-8px)`, border `rgba(242,242,242,0.2)`, prechod `0.6s cubic-bezier(0.2,0.7,0.2,1)`.

## Screens / sekcie (v poradí)

1. **Hero** — celoobrazovkový, textúra na pozadí (v produkcii video), H1 „Pozdvihnite svoje podnikanie", dve CTA (plné svetlé + outline), nav hore.
2. **Klienti** — nekonečný marquee s logami.
3. **Statement** — centrovaný nadpis „Prečo sa uspokojiť s dobrým…" + štyri čísla (counter).
4. **Tvorba webstránok** — dvojstĺpcový intro blok (nadpis vľavo, odstavec + odkaz vpravo), pod ním **tri karty**: Firemný web / E-shop / Systém na mieru. Každá karta: veľký názov, jedna veta, pill „Viac →" a mockup UI, ktorý presvitá zdola a je odrezaný spodnou hranou karty (zámerne). Pod kartami horizontálny **rail ikonových kariet** „A vieme do neho zapojiť čokoľvek" (11 položiek: rezervačný systém, online platby, cenníky a katalógy, fakturácia, CRM, individuálne integrácie, analytika, AI chatbot, SEO a GEO, prémiové animácie, pixel integrácie). Pod tým riadok „V každej cene — dizajn na mieru · Mobilná verzia · Technické SEO · Rok záruky".
5. **Maska GRAND** — pinnutá scroll-reveal maska.
6. **Návrh zadarmo** — hlavná konverzná sekcia, mockup prehliadača s animovaným kurzorom, tri kroky procesu, CTA.
7. **Rýchlosť** — nadpis „Každá sekunda čakania vás stojí zákazníka", **MacBook s rozdelenou obrazovkou**: vľavo „Náš web / Next.js" 0,4 s, vpravo „Konkurencia / zastaraná technológia" 4,8 s. Obe polovice ukazujú tú istú fotku — naša sa načíta hneď farebne, ich zostane šedá a rozmazaná so spinnerom. Pod laptopom trojpás: Technické SEO / Viditeľní v AI / Cloudflare Protected.
8. **Mobil** — telefón vľavo, vpravo tri veľké tvrdenia (mobil kreslíme ako prvý / palcom sa dá stlačiť všetko / rovnako rýchle ako na počítači).
9. **Ostatné služby** — šesť kariet s chipmi a odkazom na detail služby.
10. **Proces** — päť krokov na časovej osi.
11. **Nová firma** — blok pre klientov, čo začínajú od nuly.
12. **Záruka** — pás s garanciami.
13. **FAQ** — accordion, jedna otvorená naraz.
14. **Kontakt** — záverečné CTA.
15. **Pätka**.

## Interactions & behavior
Celý animačný scenár je v `ANIMATIONS.md` — je to hlavný podklad pre implementáciu pohybu. Zhrnutie:
- Vstupy sekcií: fade + `y` posun, stagger, spúšťané ScrollTriggerom pri ~75 % viewportu.
- Tri pinnuté sekcie: **Maska GRAND**, **Rýchlosť (MacBook)**, **Mobil (telefón)**.
- Rýchlostná animácia sa prehráva **raz** pri vstupe do sekcie + tlačidlo na opakovanie.
- FAQ accordion: výška `auto` cez GSAP, 0.45 s.
- Hover stavy: karty sa dvíhajú o 8 px, bordery zosvetlejú, šípky sa posúvajú o 6 px.
- `prefers-reduced-motion`: vypnúť piny aj posuny, ponechať fade.

## State management
Stránka je prevažne statická. Skutočný stav potrebujú len:
- **FAQ** — index otvorenej otázky (`open: number`, `-1` = zavreté).
- **Rýchlostná sekcia** — fáza prehrávania (`idle | running | done`) + čas pre countery.
- **Mobil** — index aktívneho tvrdenia (0–2), riadený ScrollTriggerom.
- **Rail** — pozícia scrollu (natívny `overflow-x`, plus drag-to-scroll).

## Assets
V `assets/` sú tri textúry použité v mockupe (`moss.webp`, `terrain.webp`, `stones_noir.png`) — sú to **placeholdery**, v produkcii ich nahradia reálne fotky/rendery. 3D modely (MacBook, telefón) dodá klient samostatne. Ikony v raile sú inline SVG (stroke 1.2, `currentColor`) — pokojne ich nahraď ikonovou sadou, ktorú projekt už používa.

## Poznámky k obsahu
- V textoch **nebojujeme len proti šablónam** — protivník je „konkurencia, ktorá používa zastarané technológie a šablóny".
- Texty sú kandidátne a ešte sa budú ladiť; štruktúru a hierarchiu však dodrž.
- Ceny sa na homepage neuvádzajú okrem FAQ.
