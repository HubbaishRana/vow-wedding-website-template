# Vow: free wedding planner and photographer website template for React, Next.js, Vue and HTML

[![Vow demo: Home](media/vow.jpg)](https://motionmart.store/p/vow/vow-home)

Vow is a free wedding planner and photographer website template, MIT licensed. Five complete pages: Home, Weddings, Services, Journal and Enquire. It comes in React, Next.js, TypeScript, Vue 3, HTML/CSS/JS, Tailwind CSS and Motion, with no dependencies.

**[Open the live demo](https://motionmart.store/p/vow)**

A complete five-page website for a wedding planner, wedding photographer or both, light ivory paper with serif headings and one mauve accent, on real wedding photography. The home page opens on a small stack of prints that fans toward your pointer and reshuffles itself every few seconds, then a slow line of place names, recent weddings in arched frames, three services, a couple’s words and the season’s Saturdays as dots where the free ones bloom open. Weddings turns each couple’s day into an album: grab the page corner and it lifts and follows your finger around the spine, shading as it turns, landing past halfway or falling back; arrows, keys and couple chips too, with the day’s details underneath. Services shows three packages, then the year before the wedding as a line you scrub from twelve months out to the day, each stage saying what we do and what you do, and an FAQ that folds open. The journal unveils photos as they scroll in, filters by topic and raises a reader with a progress line. Enquire is a 2027 calendar where free weekend dates open like small flowers and booked Saturdays are struck through; pick one, set guests and services, send, and the note slides into an envelope that a wax seal presses shut. Same nav and footer on every page, links move between pages. Light and dark, phones to wide screens, keyboard ready, reduced motion, zero dependencies.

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

Every page is one framework-free core file plus a thin wrapper, so all versions look and move the same.
Pick your framework folder, then the page folder, and copy its files into your project.

| Folder | Setup |
|---|---|
| `react/` React (TypeScript) | Copy both files into your components folder. No packages to install. |
| `next/` Next.js (App Router) | Put both component files in components/. The page imports it from a Server Component. |
| `vue/` Vue 3 | Copy both files into your components folder. No packages to install. |
| `html/` HTML/CSS/JS | Save both files side by side and serve the folder, for example with npx serve. No build step. |
| `tailwind/` Tailwind CSS v4 | Copy the files, and import the .css file once after tailwindcss in your global CSS. |
| `motion/` Motion | Copy the files into one folder, then npm i motion. |

Or let the shadcn CLI copy the React files for you, one page at a time or all 5 at once:

```bash
npx shadcn@latest add https://motionmart.store/r/vow-home.json
npx motionmart add vow
```

### With an AI coding agent

Claude Code can add Vow for you. Connect the Motionmart server once:

```bash
claude mcp add --transport http --scope user motionmart https://motionmart.store/mcp
```

Then ask: "Add the Motionmart Vow pages to this project." Cursor and other agents: [setup for each one](https://motionmart.store/connect).

## Colour

The default accent is `#9c6b8f`. Set `--vow-accent` (and `--vow-ink` for text on the accent) on any parent element to recolour it:

```css
.my-app {
  --vow-accent: #7d9278;
}
```

## Questions

### Is this for couples or for wedding businesses?

For wedding businesses: planners, photographers or both. It shows past weddings as albums, lists services and takes enquiries by date.

### Do the album pages turn on a phone?

Yes. Drag the page corner with a finger and the page follows it round the spine. Arrow buttons and the keyboard work too.

### Does Vow work with Next.js and Vue?

Yes. The same design is here for React, Next.js, TypeScript, Vue 3, HTML/CSS/JS, Tailwind CSS and Motion. The `next/` files already have `'use client'` at the top.

### Do I have to install a package?

No. You copy the files into your project and they are yours to edit. Only the Motion version uses a package, `motion`.

### Can I use Vow in commercial and client work?

Yes. The licence is MIT: use it, change it and ship it. Keep the copyright notice in the files.

## Other free website templates

- [Halo](https://github.com/HubbaishRana/halo-portfolio-website-template): portfolio website template
- [Mise](https://github.com/HubbaishRana/mise-restaurant-website-template): restaurant website template
- [Negative](https://github.com/HubbaishRana/negative-photography-portfolio-website): photography portfolio website template
- [Morrow](https://github.com/HubbaishRana/morrow-design-studio-website-template): design studio website template
- [Studio](https://github.com/HubbaishRana/studio-website-template): agency and freelancer website template
- [Feedline](https://github.com/HubbaishRana/feedline-social-media-agency-website): social media agency website template
- [Signpost](https://github.com/HubbaishRana/signpost-link-in-bio-template): link-in-bio page template
- [Prism](https://github.com/HubbaishRana/prism-3d-landing-page): 3D landing page template

All of them in one place: [motionmart-free](https://github.com/HubbaishRana/motionmart-free).

## License

MIT. Use, change and share it in personal and commercial projects, including client work. Keep the copyright notice.

## More

Vow is one of the packs on **[Motionmart](https://motionmart.store)**: animated component packs, 3D landing pages, website templates and app UI kits in React, Next.js, Vue, HTML, Tailwind and Motion.
