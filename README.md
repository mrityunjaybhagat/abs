# Ampere Building Services — Corporate Website

React + Vite site for Ampere Building Services Private Limited, built from
the client-approved brochure (ABS_brochure_19022022) as the authoritative
content source.

## Structure

```
src/
  components/       Header, Footer, Reveal (scroll-in animation), TeamChart,
                     ServiceCard, SectorCard, PillarCard, HeroSchematic,
                     SchematicDivider, icons/ (hand-built line-art icon set)
  pages/            Home, About, Services, Sectors, Approach (Vision &
                     Solutions), Team, Contact, NotFound
  styles/           tokens.css (design tokens), global.css (base styles)
public/
  images/logo.png   Cropped, transparent ABS logo
  _redirects        Cloudflare Pages SPA fallback rule
```

## Design system

- **Type**: Space Grotesk (display), IBM Plex Sans (body), IBM Plex Mono
  (eyebrows, data labels) — loaded via Google Fonts in `index.html`.
- **Color**: ABS blue (`#2272B9`) as an accent against warm-neutral
  backgrounds and deep navy (`#0F2540`) dark sections — not an all-blue
  site. Full token list in `src/styles/tokens.css`.
- **Signature visual**: a hand-drawn line-art "engineering schematic" motif
  (building cross-section with HVAC/electrical/plumbing systems in the
  hero, reused as section dividers and the team org-chart connectors)
  instead of stock photography or generic gradients.

## Content notes for the client

- Team hierarchy (Managing Director -> CFO/VP -> Head AMC / O&M / Revamp /
  FM Services / Purchase) matches the brochure exactly -- roles only, no
  invented names.
- Contact details (address, email) are as supplied. No phone number was
  available, so none is shown.
- Two "planned capability" items (RMPU/Railway escorting, Data Centre
  solutions) are marked as future plans on the Services page, matching how
  the brochure describes them.
- **Photography**: no stock photos were embedded, to avoid using
  copyrighted images without a license. All visuals are original SVG
  icons/diagrams. If you'd like real site/team photography added (hero,
  about section, service cards), send approved images and they can be
  dropped in.
- The Contact page map uses a keyless Google Maps embed pointed at the
  supplied address -- verify it resolves to the correct building once
  deployed.

## Local development

```bash
npm install
npm run dev       # local dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build locally
```

## Deploying: GitHub -> Cloudflare Pages -> Custom Domain

1. Push this project to a GitHub repository.
2. In Cloudflare Pages, create a new project connected to that repo.
3. Build settings:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Deploy. `public/_redirects` is already included so client-side routes
   (`/about`, `/services`, etc.) resolve correctly instead of 404s.
5. Add `amperebuildingservices.com` as a custom domain in the Cloudflare
   Pages project settings and update DNS as instructed there.
