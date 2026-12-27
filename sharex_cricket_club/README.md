# Crease Ledger · Sharex Cricket Club

[Open the live concept](https://ayamilcodersdev.github.io/sports_websites/sharex_cricket_club/) · [Sports gallery](https://ayamilcodersdev.github.io/sports_websites/)

An independent static Ayamil Coders portfolio concept, not the club's or PCB's official website. Its scope is documentary identity, general cricket education and a local-only notebook. There are no actual fixtures, admissions, roster, training claims, current venue, official logo, prices or club contact details.

## Chapters

| Page | Seven-section journey |
| --- | --- |
| index.html | Overview, paper trail, glossary teaser, fictional score, evidence boundary, visitor questions, notebook |
| record.html | Documentary identity, regional list, historical scrutiny schedule and result, district context, temporal limits, sources |
| glossary.html | General reading guide to runs, wickets, legal deliveries, boundaries, extras and format |
| scorecard.html | Fictional sample, arithmetic, calculator, context, chase interpretation and practice |
| watching.html | Event confirmation, location, preparation, etiquette, reading and contingency |
| notebook.html | Local checklist, reminders, provenance, interpretation, limitations and privacy |
| sources.html | Provenance, three PCB documents, original illustrations and scope limits |

## Source record

- [PCB regional list, page 3](https://www.pcb.com.pk/downloads/List%20of%20Clubs%20-%20Bahawalpur%20Region.pdf#page=3) — names Sharex Cricket Club, Sadiq Abad, under DCA Rahim Yar Khan.
- [PCB December 2025 scrutiny schedule, page 2](https://www.pcb.com.pk/downloads/Scrutiny%20Schedule%20-%20DCA%20Rahim%20Yar%20Khan.pdf#page=2) — historical scheduled administrative review at Jinnah Sports Complex in Sadiqabad, not a permanent venue or current fixture.
- [PCB January 2026 scrutiny result, page 2](https://www.pcb.com.pk/downloads/Scrutiny%20Result%20-%20DCA%20Rahim%20Yar%20Khan.pdf#page=2) — dated Active classification, not a current operational assertion.

Reviewed 27 December 2026. No attributable official standalone site surfaced. Personal names in source documents are intentionally omitted. Cricket notation examples are fictional general education; original SVGs are not real venue diagrams.

## Running and testing

Serve the folder from a local static server, e.g. `python -m http.server 8000`; open index.html. Relative routes suit GitHub Pages project hosting. All HTML is readable without JavaScript. The mobile details menu remains functional; JavaScript adds keyboard focus management, reading progress, graceful movement, private notebook persistence and the practice run-rate calculator. The calculator computes runs × 6 ÷ legal deliveries, and does not take a target, interact with a live scoreboard or transmit data. The notebook uses localStorage if available; clear it on shared devices.

`tailwind.css` is the local Tailwind 4 utility stylesheet from the gallery's compiled static workflow; `style.css` holds the bespoke visual system. No remote runtime dependency, analytics, tracking or forms sending information. Reduced motion respects the system preference. `site.js` provides progressive enhancements.

Developed by [Ayamil](https://ayamilcoders.com/) [Coders](https://wa.me/923127592672).
