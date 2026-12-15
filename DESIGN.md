# EA Soft Lab design system

An original system for EA Soft Lab, informed by the restraint and precise grids in the Vercel analysis from Awesome DESIGN.md. Use the reference for principles, not for Vercel branding or copied page content.

## Direction

Make the site feel like a capable software partner: clear, calm, specific, and built for people who make decisions. Keep the existing page information and journeys, but remove visual noise. Use generous white space, editorial headlines, quiet borders, and one blue accent for links and key details.

## Foundations

- Canvas: `#fafafa`; raised surfaces: `#ffffff`; soft surface: `#f3f5f7`.
- Ink: `#17191d`; body: `#555b65`; muted text: `#818792`; border: `#e5e7eb`.
- Accent: `#2864dc`; accent wash: `#eaf0ff`. Reserve accent color for links, focus, and small highlights.
- Use Manrope for interface and display text, with system sans-serif fallbacks. Use DM Mono sparingly for technical labels and metadata.
- Headings use tight tracking and short line lengths. Body text stays readable at 16–18px with relaxed line height.
- Use a centered content width near 1180px and responsive 24px page gutters (18–20px on small screens).
- Cards use white surfaces, a 1px hairline border, 14px corners, and little or no shadow. Avoid glass, neon gradients, and oversized rounded cards.

## Components and page rhythm

- Header: sticky, translucent near-white, 72px tall on desktop. Keep navigation compact; dropdowns are white, bordered, keyboard reachable. Collapse to a simple expandable mobile menu.
- Primary CTA: near-black pill with white text. Secondary actions are quiet text links or white bordered buttons. Keep one primary action per section.
- Hero: one clear headline, one short supporting paragraph, and one or two actions. Leave room around the content. If a gradient or image is used, keep it confined to the hero and subordinate to the message.
- Content sections: use consistent left alignment, clear section headings, and a deliberate rhythm between copy, examples, and proof. Use hairline dividers instead of decorative effects.
- Feature, service, industry, product, portfolio, and article cards share the same border, surface, type scale, and hover treatment. Images and diagrams should explain the offer, not act as decoration.
- Footer: soft neutral surface, grouped links, direct contact, and a restrained copyright line.
- Small screens: stack grids, preserve readable line lengths, keep controls touch friendly, and avoid horizontal overflow.
- Respect `prefers-reduced-motion`; use movement only to explain state or provide feedback.

## Implementation

Use the existing Astro pages, components, and Tailwind setup. Prefer shared CSS tokens and existing components over new dependencies or wrappers. Keep content, routes, accessibility, and SEO metadata intact when changing presentation. Check each page family—home, service, product, industry, company, portfolio, contact, article, and legal—at desktop and mobile widths.
