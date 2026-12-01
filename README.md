# AWEN DIGITALS — Website v2

A responsive, static multi-page website rebuilt using the supplied `AWEN_DIGITALS_Enhanced_Navigation_WhatsApp.zip` as the main source reference, plus the updated commercial details confirmed by the owner.

## Confirmed business information used

- The ₹299 starter offer is a **basic one-page website with hosting included**.
- A custom domain is **not included**; domain registration and renewal are extra and depend on the selected domain.
- AWEN DIGITALS has **20+ full-time team members**.
- Founder section: **Swayam Mishra**, Founder, AWEN DIGITALS.
- Website policy carried forward from the source ZIP: up to three revision rounds within the agreed scope.
- Reel editing starts at ₹199; graphic design remains quote-based.
- Demo portfolio items are labelled as concepts, not client projects.

## Project structure

```text
AWEN_DIGITALS_Website_v2/
├── index.html
├── services.html
├── websites.html
├── reel-editing.html
├── graphic-design.html
├── portfolio.html
├── packages.html
├── about.html
├── faqs.html
├── contact.html
├── style.css                 # Root-level stylesheet used by every page
├── README.md
└── assets/
    ├── config.js             # Business contact configuration
    ├── main.js               # Menu, WhatsApp links, form and active navigation
    ├── favicon.svg
    ├── logo-primary.svg
    ├── logo-primary-dark.svg
    ├── logo-symbol.svg
    ├── logo-text.svg
    ├── logo-monochrome.svg
    └── logo-variants-reference.png
```

## Fonts and visual identity

The supplied website uses **Manrope** for headings and **DM Sans** for body/UI text. This rebuild retains that font pairing and the original AWEN purple-to-blue/cyan logo direction. Fonts load from Google Fonts, with sans-serif fallbacks.

The original SVG logo variants are preserved. The site uses `assets/logo-primary.svg` on light backgrounds and `assets/logo-primary-dark.svg` in the dark footer.

## Navigation and page architecture

- Every page includes the same fixed five-item bottom navigation: Home, Services, Work, Pricing and Contact.
- The bottom navigation stays at the viewport bottom, including while scrolling, and includes safe-area padding for supported mobile devices.
- Additional pages (About, FAQs, Website Development, Reel Editing and Graphic Design) are available through the header's Explore menu and footer.
- Every HTML page references `style.css` at the project root — not `assets/style.css`.
- The homepage has five primary content sections: Hero, Why AWEN, Services, Selected Concepts and Final CTA.

## Contact setup

The supplied ZIP's WhatsApp number has been retained in `assets/config.js`. Check that it is the correct public business number before publishing. The website has no backend: the contact form prepares an enquiry message and opens WhatsApp; the visitor reviews and sends it themselves.

To update the number, edit `whatsappNumber` in `assets/config.js` using country code + number, digits only. Add a real business email to `email` only when one is ready.

## Commercial details to verify before launch

The owner confirmed hosting is included in the ₹299 offer and that customers pay extra for a custom domain. The exact included hosting period, renewal terms, hosting provider/limits and any future hosting charge were not supplied. The public copy therefore states that these terms must be recorded in the written project quote before work begins. Confirm the details and update the FAQ/pricing copy if the actual policy is more specific.

Also confirm in writing:
- What exact sections are included in the one page.
- Whether basic text arrangement is included and what source material the customer supplies.
- The delivery timeline and payment milestones.
- What is included in post-launch support, if anything.
- How the customer receives ownership/access to the site and hosting.

## Local preview

1. Extract the ZIP.
2. Open `index.html`, or run a static server from this folder (for example `python -m http.server 8000`).
3. Visit the local address shown by the server.
4. Test the site at 320px, 375px, 768px, 1024px and desktop widths.
5. Test the bottom nav, Explore menu, contact form and WhatsApp links on a real device.

## Deployment safety

This package is a separate replacement build. It does **not** change the current GitHub repository or Vercel deployment. Test and approve this folder first. Keep a backup of the current live source before replacing any deployed files.

## Honest-claims policy

No unverified client logos, testimonials, portfolio case studies, awards, years of experience, traffic figures or conversion results have been added. All portfolio visuals remain clearly labelled concept demonstrations. No sales, rankings, views or virality are guaranteed.
