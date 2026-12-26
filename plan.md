# Implementation plan — P. Dinesh portfolio

## Product approach
Build a complete, single-page, statically served portfolio in the initialized empty web project. It will use React, Vite and TypeScript with Tailwind CSS plus focused custom CSS; Three.js / React Three Fiber / Drei for the neural sphere; GSAP and Framer Motion for restrained motion; and Lucide icons. No server, database, external AI key, or real MCP connection is needed. AI and tool interactions will run locally on clearly identified educational sample data. The supplied ELECTRONS GitHub URL returns 404; the publicly accessible `final_project` repository on the same account describes a role-based e-commerce/ticket-support project and contains an `electrons/` app directory, so the site and résumé use that verified alternative. No additional project, employer, client, testimonial or LinkedIn URL will be invented.

Use semantic HTML and progressive enhancement. Provide meaningful HTML content and metadata at initial load with build-time prerendering; hydrate it to enable interactions. The WebGL sphere and other browser-only effects will load lazily after hydration, honor reduced-motion preferences, and fall back to a lightweight CSS/Canvas visual when WebGL is unavailable or unsuitable. Mobile layouts will prioritize fast, readable content over large 3D scenes. The only route is `/`; its route manifest, title/description, robots behavior and static build output will match the project.

The “View Resume”/resume-download actions will point to a concise PDF assembled only from facts in the supplied brief; no dates, skills, employer, measurable results, or credentials beyond those facts will be added. A PDF will not claim to reproduce an unavailable original resume. Since no public canonical domain was supplied, no guessed canonical URL or absolute social-preview URL will be emitted. No live AI API will be implied or called.

## Page and component architecture
- `src/data/portfolio.ts`: authoritative supplied biography, career timeline, experience, education, skills, contact data, and project records.
- `src/components/`: floating navigation/mobile menu, hero and lazy WebGL neural scene with a lightweight SVG fallback, career timeline, AI technology universe and detail panels, experience workflow, project cards, skill/education groups, contact footer, and educational demonstrations.
- `src/App.tsx`, `src/main.tsx`, `src/entry-server.tsx`: application, hydration and server-render entry.
- `scripts/prerender.mjs`: generate the meaningful initial HTML from the same React content at build time.
- `public/manus-routes.json`, `public/robots.txt`, `public/favicon.svg`, `public/resume.pdf`: route discovery, crawler policy, custom site mark and fact-based downloadable résumé.
- `resume/main.typ`: source for the one-page ATS résumé; compile its output to `public/resume.pdf`.
- `src/styles/`: global tokens, responsive layout, custom visual language and reduced-motion rules.

## Design direction
**Design movement:** restrained sci-fi interface design informed by cinematic mission-control dashboards, not a generic neon cyberpunk template.

**Core principles:** technical clarity before spectacle; one luminous focal point per view; interactions teach the system being represented; honest, accessible motion that degrades gracefully.

**Color philosophy:** near-black navy grounds the experience in a research environment; blue and cyan carry the signal/data language; violet is reserved for secondary AI accents; white and slate maintain legibility. Neon is a highlight, not a background texture.

**Layout paradigm:** an editorial, vertically unfolding intelligence system: offset hero composition; broad timeline and workflow bands; focused split-pane technology explorations; project cards that alternate emphasis; a compact contact close. A floating glass navigation keeps the sections connected without enclosing the page in repetitive centered grids.

**Signature elements:** a connected neural sphere; thin, precise data-flow lines and node states; small monospaced “system readout” labels paired with glass panels.

**Interaction philosophy:** each motion reinforces hierarchy or explains an operation. Node selection reveals real supplied technical summaries; demos use deterministic local examples and state their simulated status; all controls are keyboard reachable and labeled.

**Animation:** short opacity/position transitions with small distances; slow ambient sphere rotation and pointer parallax on capable desktop; no scroll-jacking or essential content gated by animation; stop/soften movement for reduced-motion and small screens; reserve heavier WebGL code for lazy loading.

**Typography system:** Space Grotesk for editorial headings and UI; Inter for body text; JetBrains Mono for code and system labels. Large compressed-feeling display headlines, moderate line lengths, subdued labels and a clear mobile scale.

**Brand essence:** a practical Python engineer's portfolio showing how business software connects to modern AI systems; precise, curious, grounded.

**Brand voice:** direct, technically literate, credible. Example lines: “Engineering Software. Exploring Intelligence.” “From requirements to retrieval, every system begins with a clear flow.”

**Wordmark & logo:** custom compact “PD” monogram formed by two connected signal nodes and a stepped path, used in navigation/favicon; name set in the chosen heading face.

**Signature brand color:** electric signal cyan `#00D9FF`.

## Visual content and implementation decisions
Use procedural 3D geometry and CSS, not stock photography or a generated person. The hero and closing reuse the same neural-graph motif while keeping content readable. Keep project visual treatments abstract and tied to their technologies; do not suggest that rendered mock UIs are screenshots of real products. All statistics/claims match the submitted text. The PDF, if approved as part of this plan, will be typeset from the same canonical portfolio data and linked for download.

## Build and serving
Use the React/Vite TypeScript starter appropriate to the empty project, add Tailwind and the selected 3D/animation/icon dependencies, pin pnpm in project metadata and configure reviewed lifecycle-script permissions before installation. Serve one static route and a static `manus-routes.json`. Configure managed TypeScript diagnostics before the first application-code edit. Develop on the initialized port 3000 with Vite, build a prerendered static `dist` for delivery, and keep all demos frontend-only. No external AI secrets, server capability, or database are required. Do not publish publicly unless explicitly requested; the Preview will be the review surface.

## Scope notes
The brief does not include an original resume file, a public website URL, a LinkedIn URL, or live AI/MCP credentials. The plan therefore creates a truthful resume PDF from supplied facts, omits fabricated canonical/social URLs and LinkedIn, and uses clearly labeled deterministic simulations rather than pretending to perform real API or tool actions.
