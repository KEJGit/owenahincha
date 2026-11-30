# Todo

Open development tasks for Owenahincha.ie. When a task is finished, move it to
[completed.md](./completed.md) with the date. Keep tasks small and actionable.

## Launch blockers

- [ ] **Point DNS for owenahincha.ie** at the production host.
- [ ] **Configure HTTPS reverse proxy** on the host forwarding to
  `127.0.0.1:18090` (or the configured `PORT`) and obtain a TLS certificate
  (e.g. Let's Encrypt).
- [ ] **AdSense account approval & domain verification** for owenahincha.ie.
- [ ] **Add `ads.txt`** with the real publisher account details once approved.
- [ ] **Set up a Google-certified CMP** for EEA/UK/Switzerland visitors — the
  built-in opt-in control is not a certified CMP (required by Google policy
  before enabling ads).
- [ ] **Publish privacy & cookie policy pages** and link them from the footer.

## Content

- [ ] **Decide on the advertising contact address** — currently the Killian
  Jackson Photography email; switch to a dedicated address if preferred
  (update the mailto link in `index.html`).
- [ ] **First local business listings** — replace the ad placeholder with real
  sponsored content when agreed; clearly label paid placements.
- [ ] **More "Explore nearby" destinations** — e.g. Warren Beach, Drombeg Stone
  Circle, Castlefreke, Glandore.
- [ ] **Practical visitor info** — tides, lifeguard season/times, accessibility
  of the beach, dog rules.
- [ ] **Gallery section** — a small curated gallery of Killian Jackson photos
  of the area.

## Technical improvements

- [ ] **Favicon & app icons** — add favicon, `apple-touch-icon`, and a web
  manifest.
- [ ] **Social sharing metadata** — Open Graph and Twitter card tags with a
  share image.
- [ ] **Structured data** — JSON-LD (`TouristAttraction` / `Beach`) for rich
  search results.
- [ ] **Self-host or cache hero/card images** — currently hotlinked from
  killianjacksonphotography.com; consider local copies with srcset for
  performance and resilience.
- [ ] **404 page** — add a custom `404.html` and configure nginx to use it.
- [ ] **Sitemap & robots.txt** — add `sitemap.xml` and `robots.txt`.

## Quality & maintenance

- [ ] **Run Lighthouse audit** (performance, accessibility, SEO) and fix
  findings.
- [ ] **Cross-browser/device check** — mobile menu, hero layout, ad consent
  control on small screens.
- [ ] **HTML/CSS validation** — run the W3C validators on `index.html` and
  `styles.css`.
- [ ] **CI pipeline** — GitHub Actions to lint/validate and optionally build &
  push the Docker image on push to main.
- [ ] **Automated deploy** — redeploy the container on the production host when
  main changes.
