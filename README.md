# Centre for Inclusive Practice (CIP) website

Complete static website (HTML, CSS and JavaScript) for the Centre for Inclusive Practice. Open `index.html` in any browser to view it. No build step or server is needed.

## Files

| File | Page |
| --- | --- |
| `index.html` | Home: worries and solutions, journey to mainstream, approach, services, centres, family learning, team, contact |
| `admissions.html` | How to join, virtual tour, booking (free visit or paid assessment and consultation), new-family checklist, Evidence for Learning |
| `home-foundations.html` | 3-month online parent programme: who it's for, 12-week programme, packages, FAQs, waiting list |
| `cpd.html` | CPD course catalogue with filters, whole-school training |
| `directory.html` | Practitioner search, verification, vetting process, apply |
| `quality-mark.html` | Inclusive Schools Quality Mark: standards, levels, free self-check, registration |
| `community.html` | Free membership: benefits, free resource library, events, guidelines, join |
| `staff-admissions-tracker.html` | Staff-only mock-up of the admissions pipeline (not linked from the public site, `noindex`) |
| `assets/css/style.css` | All styles, with brand colours as CSS variables at the top |
| `assets/js/main.js` | All interactions (menus, tabs, filters, checklists, booking, forms) |
| `assets/img/` | CIP logo and placeholder illustrations |

## Brand

- Green `#576A4C` (primary), logo orange `#CC723D` (decoration only), button orange `#A9542A` (passes contrast with white text)
- Tints: green `#E9EDE4`, orange `#F8E6DA`; background `#FBF8F3`; text `#1E2B24`
- Fonts: Nunito (headings) and Inter (body), from Google Fonts

## Building on Wix

The site will be built on Wix. Use these files as the design, copy and behaviour reference:

- **Forms** (`data-form`) only show a thank-you message. Connect them to Wix Forms.
- **Booking** (`data-booking`) shows the flow. Build it with Wix Bookings: centre visit (free) and assessment and consultation (paid at booking via the Kenyan payment provider).
- **Home Foundations and CPD**: Wix Online Programs and Pricing Plans.
- **Directory**: Wix CMS dynamic pages with search and filters; applications via Wix Forms.
- **Evidence for Learning**: link out only.

## Before launch: replace placeholders

Search for `[` to find them all. Main ones:

- Prices: `KES [PRICE]`, `KES [FEE]`, deposit, listing and registration fees
- Centre addresses, opening hours and school day times
- Cohort months, durations, response times, renewal periods
- Links: EFL log in, prospectus, fee guide, social media, Privacy Policy, Safeguarding, Terms
- Photos: replace every `assets/img/*.svg` placeholder with real, consent-cleared photos
- Testimonials (real, with written consent) and team bios

## Accessibility

Semantic HTML, keyboard-accessible controls, visible focus styles, skip link, `aria` states on tabs and toggles, and colour contrast that meets WCAG AA. Captions are required on all videos.

© Centre for Inclusive Practice · Breaking Barriers By Building Bridges
