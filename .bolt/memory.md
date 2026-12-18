# Project memory

## Product intent & audience

- Single-page personal portfolio for Manthan Bondre, targeting recruiters/clients; sections in fixed order: hero, about, skills, experience, projects, education, contact, footer.
- Owner is an aspiring Data Analyst / Website Developer / AI Enthusiast; most project/social content remains placeholder to be filled later.

## Brand personality & voice

- Professional, minimal, editorial-premium; inspired by Linear.app and landonorris.com.
- Voice: confident but approachable ("Aspiring Data Analyst" framing).

## Visual design & UX direction

- Default theme is dark mode (indigo/violet accent #6366F1); hero uses editorial light grey/off-white, monochrome black-and-white treatment with oversized extra-bold condensed type.
- Theme toggle: sun/moon button in the sticky header flips the entire site between dark and light; defaults to dark for first-time visitors, choice persisted across visits (browser storage).
- Light mode: dark sections (Skills, Projects, Contact) become soft off-white with dark text; indigo accents remain; buttons/borders adjust for contrast. Transitions are smooth, not abrupt. All components (cards, modals, footer) must theme correctly — new components need both theme variants.
- Hero pattern: overlapping typography lines (solid heading + thin outline transparent heading), centered portrait overlapping text, circular outlined arrow button, floating gradient orbs, developer avatar with laptop.
- Section headings use a solid + outlined italic word pattern. Outline stroke color must always contrast with the background: light outline in dark mode, dark (black) outline in light mode — user explicitly required every outlined text to switch stroke color with theme; verified fixed for hero "BONDRE", "visible." in Selected work, "Builder by choice." in About, and all other text.
- Typography: Google Font 'Inter'; generous spacing, precise alignment, minimal UI chrome.
- Animations: typing cycle (3 roles), IntersectionObserver fade-ins, skill bar width animation, card hover scale+shadow, floating orbs — gated behind `prefers-reduced-motion`.
- UX: sticky header with blur backdrop, hamburger mobile nav, smooth scroll anchors; responsive at 375/768/1280px.
- Projects: 3-column card grids; fully clickable cards open a modal with name/number, longer description, and "Tech stack" list; modal closes via X, backdrop, or Escape. Cards include GitHub and "Live demo" links that must not trigger the modal.
- Contact: no email/form — a "Let's chat on WhatsApp" card with a prefilled first message; owner's WhatsApp number is embedded in a deep link in code (do not restate it).
- Patterns: two-column about + stat cards, animated progress bars for skills, vertical timeline.

## Decisions, constraints & rationale

- Stack: Vite + React (JSX, Tailwind, lucide-react icons, `@/` path alias per `.bolt/prompt`); user originally said pure HTML/CSS/JS but site was implemented in the framework template.
- Theme switching implemented via light-theme style overrides plus a persisted toggle in the header (user-requested feature); build passes after changes.
- Text visibility in light mode is a standing requirement: outlined/stroked text must flip to a black outline in light theme so nothing is invisible (explicitly requested and verified; user may report further faint text).
- Contact preference (explicit): all connection requests route via WhatsApp; no email contact path. Number is publicly visible in the deep link — user warned about scraper/spam risk; may be hidden later.
- Former contact form removed; Formspree plan obsolete.
- Real GitHub profile URL (github.com/Manthanbondre88) wired into contact social links and each project card's GitHub link.
- Live demo links remain placeholders; LinkedIn real, Twitter/X still placeholder.
- Project descriptions and tech stacks are starter drafts for all three projects; user may want rewording.

## Open questions & assumptions

- Remaining content (bio, experience, education, stats, other social links, demo URLs, photo/logo assets) is placeholder.
- Whether the visible WhatsApp number should be hidden (button-only) if spam occurs — pending feedback.
- Clarify whether "pure HTML/CSS/JS" constraint still applies given the Vite-React implementation.
- Awaiting real live demo URLs for the three project cards.
- Possible further light-mode visibility reports from user — watch for section-specific tuning requests.