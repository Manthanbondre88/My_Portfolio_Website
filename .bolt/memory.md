# Project memory

## Product intent & audience

- Single-page personal portfolio for Manthan Bondre, targeting recruiters/clients; sections in fixed order: hero, about, skills, experience, projects, education, contact, footer.
- Owner is an aspiring Data Analyst / Website Developer / AI Enthusiast; most project/social content remains placeholder to be filled later.
- Deployment target: free GitHub Pages hosting for repo `my-portfolio` (site URL pattern `https://<username>.github.io/my-portfolio/`).

## Brand personality & voice

- Professional, minimal, editorial-premium; inspired by Linear.app and landonorris.com.
- Voice: confident but approachable ("Aspiring Data Analyst" framing).

## Visual design & UX direction

- Default theme is dark mode (indigo/violet accent #6366F1); hero uses editorial light grey/off-white, monochrome black-and-white treatment with oversized extra-bold condensed type.
- Theme toggle (sun/moon in sticky header) flips entire site; defaults to dark for first-time visitors, persisted in browser storage.
- Light mode: dark sections become soft off-white with dark text; indigo accents remain; all components need both theme variants; smooth transitions.
- Hero pattern: overlapping typography (solid + thin outline heading), centered portrait overlapping text, circular outlined arrow button, floating gradient orbs, developer avatar with laptop.
- Section headings use solid + outlined italic word pattern. Outline stroke must always contrast with background (light outline in dark mode, black outline in light mode) — explicit user requirement; design must not be altered by deployment/build changes.
- Typography: Google Font 'Inter'; generous spacing, precise alignment, minimal UI chrome.
- Animations: typing cycle (3 roles), IntersectionObserver fade-ins, skill bar width animation, card hover scale+shadow, floating orbs — gated behind `prefers-reduced-motion`.
- UX: sticky blurred header, hamburger mobile nav, smooth scroll anchors; responsive at 375/768/1280px.
- Projects: 3-column clickable card grids opening modals (name/number, description, tech stack; close via X, backdrop, Escape); GitHub/"Live demo" links must not trigger modal.
- Contact: no email/form — "Let's chat on WhatsApp" card with prefilled message; WhatsApp number embedded in deep link in code (do not restate it).
- Patterns: two-column about + stat cards, animated skill progress bars, vertical timeline.

## Decisions, constraints & rationale

- Stack: Vite + React (JSX, Tailwind, lucide-react, `@/` alias per `.bolt/prompt`); user originally said pure HTML/CSS/JS but site was implemented in the framework template.
- Deployment setup (recent): Vite `base` configured for the `/my-portfolio/` GitHub Pages subpath, reading the repo name automatically at build time so renames stay correct. GitHub Actions workflow at `.github/workflows/deploy.yml` deploys on push to `main` (also manual dispatch). Design, functionality, and animations untouched.
- Required manual GitHub settings: repo Settings → Pages → Source set to "GitHub Actions"; site goes live after first push or manual workflow run.
- Theme switching via light-theme style overrides plus persisted header toggle; build passes after changes.
- Text visibility in light mode is a standing requirement: outlined/stroked text must flip to black outline in light theme (explicitly requested and verified; user may report further faint text).
- Contact preference (explicit): all connection requests route via WhatsApp; no email contact path. Number is publicly visible in the deep link — user warned about scraper/spam risk; may be hidden later.
- Former contact form removed; Formspree plan obsolete.
- Real GitHub profile URL (github.com/Manthanbondre88) wired into contact social links and each project card's GitHub link.
- Live demo links remain placeholders; LinkedIn real, Twitter/X still placeholder.
- Project descriptions/tech stacks are starter drafts; user may want rewording.

## Open questions & assumptions

- Remaining content (bio, experience, education, stats, other social links, demo URLs, photo/logo assets) is placeholder.
- Whether the visible WhatsApp number should be hidden (button-only) if spam occurs — pending feedback.
- Clarify whether "pure HTML/CSS/JS" constraint still applies given the Vite-React implementation.
- Awaiting real live demo URLs for the three project cards.
- Possible further light-mode visibility reports — watch for section-specific tuning requests.
- Assumed repo name stays `my-portfolio`; base path auto-derives from repo name, but confirm the actual GitHub username once known for the final site URL.