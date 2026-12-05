# Luthfi Rafananda Naufal | Engineering Portfolio

Next.js App Router + TypeScript + Tailwind CSS v4 monochrome portfolio focused on shipped systems, industrial engineering experience, credentials, and visual documentation.

## Stack

- **Framework:** Next.js App Router + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 (Monochrome `#050505` Obsidian, Silver Chrome `#e4e4e7` / `#a1a1aa`, Dark Liquid Glass)
- **Motion & Interactive UI:** GSAP, Motion (`motion/react`), React Icons (`react-icons/si`), Lucide Icons, and custom monochrome React Bits components (`LiquidChrome`, `GooeyNav`, `MagicBento`, `LogoLoop`, `RotatingText`, `AnimatedContent`, `AccordionGallery`)

## Replacing Local Placeholders

All structured content lives in `src/data/portfolio.ts`.

- **Gallery Documentation Panels:** Replace the 5 files inside `public/gallery/` (`01-cv-qa-pipeline.svg` through `05-qc-traceability.svg`) with your `.jpg`, `.png`, or `.webp` photos and update `galleryItems` in `src/data/portfolio.ts`.
- **Certificate Previews:** Drop scanned certificate images inside `public/certificates/` and update `certificates` in `src/data/portfolio.ts` (including populating the two ready-to-fill slots).

## Development

```bash
npm install
npm run dev
npm run build
```
