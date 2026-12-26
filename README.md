# Piyush Kori — Personal Developer Portfolio

Cinematic, brutalist-editorial personal portfolio built with **React**, **TypeScript**, **Vite**, **GSAP + ScrollTrigger**, **Lenis**, and **Framer Motion**.

## Highlights

- **Opening Sequence**: Full-screen cursor-tracking animated eyes with organic blinking, controlled glitch/distortion transitions (`"NOT ORDINARY"` → `"HEY, I'M PIYUSH."`), skip-intro control (`Esc` / click), and replay trigger.
- **Monumental Typography**: Paired `Big Shoulders Display`, `Instrument Serif`, `Space Grotesk`, and `JetBrains Mono` across alternating `#050505` obsidian and `#F2EFE9` editorial paper canvases.
- **Selective Brand Palette**: `#F04400` (Orange), `#FFD91A` (Yellow), `#D0F030` (Lime), `#000000` (Black).
- **Interactive Sections**:
  - **About**: 4-chapter interactive timeline (`Curiosity`, `Foundations`, `Building & Hackathons`, `Semester 01 & Ahead`).
  - **Skills**: Filterable matrix with sticky reactive geometric specimen viewport (no fake percentages or progress bars).
  - **Projects**: Pinned horizontal showcase on desktop (stacked on mobile) with bespoke interactive visual studies:
    1. *AI Multi-Camera Surveillance* — interactive concept simulation & dynamic risk meter.
    2. *Personal Developer Portfolio* — interactive typography & accent specimen.
    3. *Scratch Game* — playable mini logic bounce canvas.
    4. *AWS Winter Hacks* — interactive 4-layer cloud concept map.
  - **Achievements**: Editorial awards ledger featuring verified milestones (including Buildathon Winner vs. 30–35 teams).
  - **Beyond Code**: High-contrast personality mosaic.
  - **Contact**: Client-side validated form with honest backend-free email handoff (`mailto:` + copy-draft) and one-click email copy.
- **Accessibility & Motion**: Full `prefers-reduced-motion` support, keyboard navigation, semantic landmarks, and focus outlines.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

`vite.config.ts` uses `base: './'` so the built `dist/` bundle works cleanly on GitHub Pages, Vercel, or Netlify without path rewrites.
