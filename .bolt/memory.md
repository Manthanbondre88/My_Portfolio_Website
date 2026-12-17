# Project memory

## Product intent & audience

- Single-page personal portfolio for Manthan Bondre, targeting recruiters/clients; sections in fixed order: hero, about, skills, experience, projects, education, contact, footer.
- Owner is an aspiring Data Analyst / Website Developer / AI Enthusiast; most project/social content remains placeholder to be filled later.

## Brand personality & voice

- Professional, minimal, editorial-premium; inspired by Linear.app and landonorris.com.
- Voice: confident but approachable ("Aspiring Data Analyst" framing).

## Visual design & UX direction

- Dark mode base with indigo/violet accent (#6366F1); hero uses editorial light grey/off-white, monochrome black-and-white treatment with oversized extra-bold condensed type.
- Hero pattern: overlapping typography lines (solid heading + thin black-outline transparent heading), centered portrait overlapping text, circular outlined arrow button, floating gradient orbs, developer avatar with laptop.
- Section headings use a solid + outlined italic word pattern; outline text must be styled so stroke color differs from the (transparent) fill, otherwise words render invisible — fixed for all section headings.
- Typography: Google Font 'Inter'; generous spacing, precise alignment, minimal UI chrome.
- Animations: typing cycle (3 roles), IntersectionObserver fade-ins, skill bar width animation, card hover scale+shadow, floating orbs — gated behind `prefers-reduced-motion`.
- UX: sticky header with blur backdrop, hamburger mobile nav, smooth scroll anchors; responsive at 375/768/1280px.
- Projects: 3-column card grids; cards fully clickable via click or keyboard, opening a modal popup with project name/number, longer description, and a "Tech stack" list. Modal closes via X, backdrop click, or Escape.
- Project cards include GitHub and "Live demo" links; these must not trigger the card's modal when clicked.
- Contact section: no email/form — a "Let's chat on WhatsApp" card with a prefilled first message; owner's WhatsApp number is stored in the code (do not restate it in memory).
- Patterns: two-column about + stat cards, animated progress bars vs. tag cloud for skills, vertical timeline.

## Decisions, constraints & rationale

- Stack: Vite + React (JSX, Tailwind, lucide-react icons, `@/` path alias per `.bolt/prompt`); user originally said pure HTML/CSS/JS but site was implemented in the framework template.
- Contact preference (explicit): all connection requests route via WhatsApp; no email contact path. Number is embedded in a WhatsApp deep link and shown publicly — user was warned about scraper/spam risk; may be hidden later if it becomes a problem.
- Former contact form and its styles removed; Formspree plan is now obsolete.
- Real GitHub profile URL provided by user (github.com/Manthanbondre88); wired into both the contact social links and each project card's GitHub link.
- Live demo links remain placeholders pending real URLs; LinkedIn real, Twitter/X still placeholder.
- Starter project descriptions and tech stacks written for all three projects; user may want rewording.
- Production build and type/lint checks pass after GitHub link changes.

## Open questions & assumptions

- Remaining content (bio, experience entries, education, stats, other social links, demo URLs, photo/logo assets) is placeholder; project descriptions/tech stacks are starter drafts awaiting confirmation.
- Whether the visible WhatsApp number should be hidden (button-only) if spam occurs — pending user feedback.
- Clarify whether "pure HTML/CSS/JS" constraint still applies given the Vite-React implementation.
- Awaiting real live demo URLs for the three project cards.