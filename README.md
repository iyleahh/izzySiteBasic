# IPSY Productions Website

A responsive, animated React/Vite website for a professional production company offering audio engineering, audio equipment rentals, studio time, lighting production, LED wall rentals, and DJ/playback support.

## Start locally

```bash
npm install
npm run dev
```

Open the local URL Vite prints in the terminal.

## Build for production

```bash
npm run build
```

The deployable site is generated in `dist/`.

## Fastest way to edit the site

Most repeatable content lives in:

```text
src/data/siteData.js
```

Edit that file to change:

- Company name, tagline, and homepage messaging
- Booking email, phone number, social links, and service area
- Navigation tabs
- Event types and inquiry-form service options
- Production services and capability cards
- Pricing packages
- About text, testimonials, and FAQs

The logo is located at:

```text
public/assets/ipsy-logo.png
```

Replace it with another image using the same filename to update it throughout the site.

## Main layout files

- `src/App.jsx` — React sections, navigation, animation, icons, and inquiry form
- `src/styles.css` — full visual design, responsive behavior, and animations
- `src/data/siteData.js` — editable content/configuration

## Contact form

The included form creates a pre-filled email using `mailto:`. Before launch, set the real booking address in `src/data/siteData.js`.

For a hosted form, replace the `submit` handler in `Contact()` with Formspree, Netlify Forms, HubSpot, or a custom API route.

## Deployment

This Vite site can be deployed to Vercel, Netlify, Azure Static Web Apps, GitHub Pages, or any standard static host.
