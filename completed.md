# Completed

A log of finished development work on Owenahincha.ie. Move items here from
[todo.md](./todo.md) when they are done, newest first, with the date and a short note.

## Site build

- [x] **Initial site structure** — Dependency-free static site: `index.html`,
  `styles.css`, `script.js`, no build step required.
- [x] **Hero section** — Full-bleed coastline photo, headline, coordinates and
  photographer credit linking to Killian Jackson Photography.
- [x] **"The beach" intro section** (`#beach`) — Welcome copy and decorative stamp.
- [x] **"Explore nearby" cards** (`#explore`) — Long Strand, Rosscarbery and
  Galley Head cards with photos and Google Maps links.
- [x] **"Plan your visit" section** (`#visit`) — Directions button, three local
  tips (getting here, water safety, leave no trace), Discover Ireland source link.
- [x] **Local businesses section** (`#local`) — Advertising enquiry callout with
  mailto link.
- [x] **Print banner** — Promotion for Killian Jackson photo prints.
- [x] **Header & footer** — Responsive nav with mobile menu toggle, brand SVG mark,
  footer links and auto-updating copyright year.
- [x] **Accessibility basics** — Landmarks, `aria-label`/`aria-expanded` on the
  menu toggle, alt text on images, lazy loading for below-the-fold images.
- [x] **SEO basics** — Meta description, canonical URL, theme color.

## Infrastructure

- [x] **Docker setup** — `Dockerfile` (nginx static serve), `compose.yaml` with
  health check every 30s, `.dockerignore`; only site files included in the image.
- [x] **Local dev port** — Compose binds to localhost on port 18090, overridable
  via `PORT` env var.
- [x] **README** — Local preview, Docker usage, production reverse-proxy notes,
  and advertising setup documentation.

## Advertising

- [x] **Google AdSense integration** — Publisher ID configured in `config.js`
  (optional manual slot ID), Auto ads supported, script only loads with a valid
  publisher ID.
- [x] **Ad consent opt-in control** — Visitors must opt in before the Google
  script loads and can withdraw consent; placeholder shown otherwise.
- [x] **Local sponsor placeholder** — Labelled advertisement slot with an
  "Advertise with us" enquiry link.
