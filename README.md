# Vow: A wedding planner and photographer website whose albums turn like real pages

[![Vow demo: Home](media/vow.jpg)](https://motionmart.store/p/vow/vow-home)

A complete five-page website for a wedding planner, wedding photographer or both, light ivory paper with serif headings and one mauve accent, on real wedding photography. The home page opens on a small stack of prints that fans toward your pointer and reshuffles itself every few seconds, then a slow line of place names, recent weddings in arched frames, three services, a couple’s words and the season’s Saturdays as dots where the free ones bloom open. Weddings turns each couple’s day into an album: grab the page corner and it lifts and follows your finger around the spine, shading as it turns, landing past halfway or falling back; arrows, keys and couple chips too, with the day’s details underneath. Services shows three packages, then the year before the wedding as a line you scrub from twelve months out to the day, each stage saying what we do and what you do, and an FAQ that folds open. The journal unveils photos as they scroll in, filters by topic and raises a reader with a progress line. Enquire is a 2027 calendar where free weekend dates open like small flowers and booked Saturdays are struck through; pick one, set guests and services, send, and the note slides into an envelope that a wax seal presses shut. Same nav and footer on every page, links move between pages. Light and dark, phones to wide screens, keyboard ready, reduced motion, zero dependencies.

Live demos of every component, with a colour picker: **[motionmart.store/p/vow](https://motionmart.store/p/vow)**

Comes in React, Next.js, TypeScript, Vue 3, HTML/CSS/JS, Tailwind CSS, Motion. Zero dependencies. MIT licensed.

## Pages

| Page | What it does |
|---|---|
| [Home](https://motionmart.store/p/vow/vow-home) | A stack of real prints fans toward your pointer and reshuffles; free Saturdays bloom open on the season strip. |
| [Weddings](https://motionmart.store/p/vow/vow-weddings) | Each wedding is an album: grab the corner and the page follows your finger around the spine. |
| [Services](https://motionmart.store/p/vow/vow-services) | Scrub the year before the wedding and each stage lights up with what we do and what you do. |
| [Journal](https://motionmart.store/p/vow/vow-journal) | Photos unveil as they scroll in; a story rises in a reader with a progress line. |
| [Enquire](https://motionmart.store/p/vow/vow-enquire) | Free dates bloom like small flowers; send and the note slides into an envelope sealed with wax. |

Each one has its own live demo on the store; click its name.

## Use it

Every component is one framework-free core file plus a thin wrapper, so all versions look and move the same.
Pick your framework folder, then the component folder, and copy its files into your project.

| Folder | Setup |
|---|---|
| `react/` React (TypeScript) | Copy both files into your components folder. No packages to install. |
| `next/` Next.js (App Router) | Put both component files in components/. The page imports it from a Server Component. |
| `vue/` Vue 3 | Copy both files into your components folder. No packages to install. |
| `html/` HTML/CSS/JS | Save both files side by side and open index.html. No build step. |
| `tailwind/` Tailwind CSS v4 | Copy the files, and import the .css file once after tailwindcss in your global CSS. |
| `motion/` Motion | Copy the files into one folder, then npm i motion. |

With the shadcn CLI:

```bash
npx shadcn@latest add https://motionmart.store/r/vow-home.json
```

## Colour

The default accent is `#9c6b8f`. Set `--vow-accent` (and `--vow-ink` for text on the accent) on any parent element to recolour it:

```css
.my-app {
  --vow-accent: #7d9278;
}
```

## License

MIT. Use, change and share it in personal and commercial projects, including client work. Keep the copyright notice.

## More

Vow is one of the packs on **[Motionmart](https://motionmart.store)**: animated component packs, 3D landing pages, website templates and app UI kits in React, Next.js, Vue, HTML, Tailwind and Motion.
