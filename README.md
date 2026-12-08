# White Rock Housing – Christmas intro loader

The intro is a premium animation of about 5 seconds in red, gold and ivory:

1. On a deep red background with light snow, a house draws itself in fine gold line, with red and gold lights under the roof.
2. Its red front door, with a wreath, swings open in 3D onto warm light.
3. The view steps inside onto an ivory screen with a gold and red frame.
4. A flat, minimal Santa walks up to a red and gold gift beside a small tree and lifts the lid. The **White Rock Housing logo** rises out with red and gold dust.
5. "Season's Greetings · Merry Christmas & a Happy New Year" appears, then the screen wipes away to reveal the site.

Built with **GSAP** (timeline, DrawSVG, SplitText), **tsParticles** (snow) and **Vite**.

## Commands

```bash
npm install
npm run dev      # live demo at http://localhost:5173
npm run build    # outputs dist/wrh-xmas-loader.js (single file, ~116 kB gzipped)
```

## Add to the website

1. Copy `dist/wrh-xmas-loader.js` to the site, for example `/public/xmas/wrh-xmas-loader.js`.
2. Add it as **high in `<head>`** as you can, so it covers the page while the page loads:

```html
<script src="/xmas/wrh-xmas-loader.js" data-logo="/Logo/Logo_Full.webp"></script>
```

**Next.js (App Router)**, in `app/layout.tsx`:

```tsx
import Script from 'next/script';
// inside <body>:
<Script src="/xmas/wrh-xmas-loader.js" strategy="beforeInteractive" data-logo="/Logo/Logo_Full.webp" />
```

## Options

Set the options in a `window.WRHXmasConfig` object placed **before** the script tag, or with `data-*` attributes on the script tag.

```html
<script>
  window.WRHXmasConfig = {
    logoUrl: '/Logo/Logo_Full.webp',
    eyebrow: "Season's Greetings",
    message: 'Merry Christmas & a Happy New Year',
    speed: 1,              // 1.2 = 20% faster
    oncePerSession: true,  // show only on the first page of a visit
    startDate: '',         // e.g. '2026-12-01'
    endDate: '2027-01-06', // switches itself off after this date
    maxWait: 10000         // never block the site for longer than this (ms)
  };
</script>
```

## Behaviour

- The loader waits for **both** the animation and the page's `load` event before it fades out.
- Visitors can close it with the **Skip** button or the Esc key.
- With *prefers-reduced-motion* turned on, visitors see only the final logo frame for 2 seconds.
- If the logo fails to load, the text "WHITE ROCK HOUSING" is shown instead.
- The layout adapts to any screen size, including mobile.
- When the loader finishes it fires `window` event `wrh-xmas:done`.

## Testing

- `?wrhxmas` in the URL forces the loader to show, ignoring the date and once-per-visit settings.
- `?wrhxmas&wrhxmas-t=3` freezes the animation at second 3.
- `WRHXmasLoader.start({ oncePerSession:false, endDate:'' })` in the browser console replays it.
