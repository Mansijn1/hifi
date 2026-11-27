# Hi Flo Plumbing Pty Ltd

A static multi-page frontend for Hi Flo Plumbing, serving the Blue Mountains, Penrith, Hawkesbury, Lithgow and Greater Western Sydney.

## Build and run locally

Install the build dependency and compile the Tailwind utilities and static site:

```sh
npm install
npm run build
```

Serve the generated `dist/` directory from the site root. For example:

```sh
python -m http.server 8000 --directory dist
```

Open http://localhost:8000. For local Tailwind development, run `npm run dev:css` in one terminal and serve the project root in another. Serve over HTTP so the browser can load the JavaScript modules.

## Routes and hosting

The site has directory index files for `/`, `/services/`, `/areas/`, `/about/`, `/careers/` and `/contact/`. Deploy the contents of `dist/` at the web root on a static host with directory-index support. Navigation uses regular links, so each page opens directly and works with browser history.

`business.js` holds shared business information, suburb coverage and email formatting. `home.js` and `pages.js` provide page content. The Hi Flo Help Desk is in `chat.js` and `chat.css`.

## Branding

The navigation displays a geometric SVG and wordmark while it loads the [official Hi Flo logo](https://hifloplumbing.com.au/wp-content/uploads/2022/01/hi-flo-plumbing-logo.png). The SVG stays visible if the remote image fails to load.

## Background effects

Sections opt into the reusable background artwork with `data-plumbing-effects="routing"`, `"pressure"`, `"grid"` or `"network"`. A grid with `data-plumbing-reveal` can stagger items marked `data-reveal-card`. Reduced-motion preferences keep the artwork static.

## Enquiries

The quote, callback and careers forms and the Hi Flo Help Desk validate entries and prepare drafts to `info@hifloplumbing.com.au`. Visitors can open the draft in their email app or copy the email details into webmail. The Help Desk remembers its open state for the current browser tab. Visitor messages and contact details are kept out of session storage.

## Sources

- The [Hi Flo Plumbing homepage](https://hifloplumbing.com.au/) and [About page](https://hifloplumbing.com.au/about/) provide the business photos and published client feedback.
- The team and fleet photographs in `assets/team-*.png` were supplied for this project and are used on the Home, About and Careers pages.
- The service photos in `assets/services/` come from Hi Flo Plumbing’s [service pages](https://hifloplumbing.com.au/gas-fitting/) and [commercial projects](https://hifloplumbing.com.au/commercial-plumbing/).
- The logo strip uses the 19 marks from Hi Flo Plumbing’s [published client list](https://hifloplumbing.com.au/#:~:text=Our%20Clients).
- The regional photographs in `assets/regions/` were resized and re-encoded as WebP. Each is credited in the region explorer. The original files and Creative Commons licences are recorded in `region-landmarks.js`. The displayed framing crops photos to fit the layout.
- Edit `feedback` in `business.js` to update the shared Home and About review cards. The Google rating comes from the [Blue Mountains listing on Birdeye](https://reviews.birdeye.com/hi-flo-plumbing-blue-mountains-166989487252767). Review cards link to their published sources where available, including the [former Penrith Google listing](https://www.google.com/maps?cid=9605255074136226286) and [Blaxland Word of Mouth listing](https://www.wordofmouth.com.au/reviews/hi-flo-plumbing).
- The [Penrith business listing](https://getbirdeye.com.au/hi-flo-plumbing-165958805501952) provides the listed branch hours.
- The [NSW Government gas safety guide](https://www.nsw.gov.au/legal-and-justice/consumer-rights-and-protection/safety/gas-safety-requirements-and-consumer-rights) informs the assistant's suspected gas leak response.
