# Independent Tattoo Studio Demo

A single-page, mobile-first tattoo studio sales demo built with React, TypeScript, and Vite. The identity remains a placeholder, while the supplied demo uses the WhatsApp number 8262939584, Chikhli location, and Mayuresh Mahimane's Instagram profile. Supplied local tattoo images are used as visual references and are not presented as work by a named artist. The interface includes a sticky glass navigation, a scroll progress indicator, section-based background atmosphere, restrained butterfly decoration, floating social controls, reduced-motion-aware reveals, and an accessible gallery dialog.

## Commands

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm test
npm run build
npm run preview
```

## Content and assets

- Edit the studio name and artist name in `src/config/studio.ts`. The demo WhatsApp number is `918262939584`, the demo phone number is `+918262939584`, the demo location is Chikhli, Buldhana - 443201, and Instagram uses `https://www.instagram.com/mayuresh_mahimane/?hl=en`. Update styles, process steps, FAQs, and image descriptions there before client publication.
- Replace the four images in `public/images/` with client-authorized tattoo photography before using this as a real studio site.
- `public/logo/images.jpeg` is the supplied tattoo logo artwork. `public/logo/images.png` is the transparent-ink copy used on a warm, glass-effect tile; its separate blurred-glass name label stays transparent and adapts its text color to light or dark sections. The original JPEG remains unchanged.
- `public/images/landscape studio.jpg` is a beauty salon stock image with a visible stock watermark, so it is not used.

## Demo limits

The enquiry form validates fields in the browser, constructs an encoded WhatsApp message, and opens WhatsApp for the visitor to review and send manually. It does not transmit or store data in the app and is not a booking system. The page is noindex by default. Replace placeholder identity and verify the supplied location/social details before publication.
