# Midnight Molt

A mobile-first Christmas gift reveal designed to be opened from a QR code on a physical trading card. The site uses Vite, TypeScript, CSS, and original SVG artwork. There is no backend, account, or runtime dependency.

## Personalize the gift

Edit `src/gift.ts` before building. It contains the recipient name, Christmas greeting, and reward. The current text is sample copy. The greeting supports line breaks (`\n` in a quoted string).

The sealed pack is a visual surprise, not access control. The recipient details and reward text are public in the built JavaScript. Keep private information and redeemable codes off the site. The `noindex` directive is not a privacy feature.

## Run locally

Use Node.js 20.19+ or 22.12+ on a supported release line.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

`npm run build` runs TypeScript checks and writes the production site to `dist/`. `npm run preview` is a local check, not a production server.

## Publish and print the QR code

1. Upload the **contents** of `dist/` to a static host, or configure the host to run `npm ci && npm run build` and publish `dist/`.
2. Open the production HTTPS URL. Relative asset paths support hosting at the domain root or under a directory. For a directory URL, use the canonical address ending in `/` (for example, `https://example.com/gift/`).
3. Generate a QR code for that exact public URL. Scan a test print with a phone camera, open the pack, and check the final name and reward before attaching the QR code to the card.

## Verification

The production build was checked in Chromium (Edge) under a nested URL at narrow mobile, mobile landscape, and desktop sizes. The checks covered pointer, touch and keyboard opening, focus handoff, reduced motion, repeat activation, refresh, long text, and asset loading.

Before gifting, also check real iOS Safari and Android Chrome. With VoiceOver or TalkBack, confirm the Christmas heading is announced after opening and the reward follows in reading order. Test one scan on mobile data to catch hosting or access issues a local preview won’t show.
