# Copilot Instructions

## Project Snapshot

- Name: Renourish (Naturopathic Nutrition consultancy)
- Stack: Next.js (App Router) with Tailwind + CSS modules, exported as a static site (`next export`) for GitHub Pages hosting.
- Tone: Calm, confident, and welcoming; emphasize renewal, vitality, and trustworthy guidance.

## Visual Direction

- Palette: muted botanicals (sage, olive, moss), warm earth tones (terracotta, bark), and creams/off-whites for backgrounds.
- Backgrounds: default to light/cream; avoid pure white or true black.
- Imagery: organic shapes, subtle textures, botanical accents; no harsh gradients or neon.
- Motion: considered micro-animations (gentle fades/slide-ups), prefer CSS transitions over heavy JS.

## Typography

- Primary font: humanist sans or soft serif with good readability (e.g., Geist, Source Sans, Lora); ensure fallback stacks.
- Headings: slightly larger tracking, sentence case.
- Body copy: at least 16px, high contrast on light backgrounds, line height 1.6+.

## Layout & Content Priorities

1. Hero with clear value proposition and “Book Consultation” CTA.
2. Brief explainer of naturopathic nutrition philosophy (3 pillars max).
3. Services/consultation overview with session structure.
4. Credentials/testimonials for trust.
5. Contact details + booking CTA repeated in footer.

## Tips Content & Navigation

- Add a `Tips` item to the primary nav; desktop shows a dropdown, mobile presents a stacked list within the menu.
- Each dropdown entry links to a statically generated `/tips/[slug]` page; use descriptive slugs (`hydration-ritual`, `seasonal-eating`).
- Implement a shared `TipLayout` component (hero, key takeaway list, actionable steps, share CTA) fed by a typed content object so every page stays uniform.
- Display metadata per tip: title, 1-sentence promise, estimated read time, CTA button (“Book a consultation”) plus optional downloadable checklist link.
- Close every tip with a share-friendly block (copy link button + social icons) to encourage reposting on Instagram, Pinterest, and LinkedIn.
- Keep copy educational and lifestyle-focused; avoid prescriptive medical claims and emphasize personalization through professional guidance.

## Interaction Notes

- Buttons: pill or softly rounded corners, solid fills using primary green; hover = lighter tint + subtle shadow.
- Links: underline on hover; use accessible contrast.
- Forms: minimal fields, labels always visible, success/error copy in friendly tone.

## Code & Content Guidelines

- Use semantic HTML (`header`, `section`, `nav`, `main`, `footer`).
- Keep components small and server-friendly; prefer static data objects for export compatibility.
- Centralize palette & typography tokens in `app/globals.css` or Tailwind config.
- Include alt text for every image illustration.
- Copy voice: reassuring, knowledgeable, avoids medical claims; highlight “personalized plans” and “holistic vitality.”

## Non-Goals / Avoid

- No dark mode for launch.
- No heavy frameworks beyond Next/Tailwind.
- Avoid generic stock phrases (“Lorem ipsum”, “dietician website”); write bespoke content.
- Do not add scheduling integrations or backend APIs yet; link to email or simple form instead.

## Deployment Cues

- Ensure routes and assets are static-export safe (no server-only APIs).
- Use relative URLs for navigation and assets so GitHub Pages paths resolve correctly.
