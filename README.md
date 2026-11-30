# Owenahincha.ie

A dependency-free static guide to Owenahincha and the surrounding West Cork coast. Serve the directory with any static web host. For a local preview, run `python3 -m http.server 8000` and visit `http://localhost:8000`.

## Docker

With Docker Engine and the Docker Compose plugin installed, run:

```sh
docker compose up --build -d
```

Visit `http://localhost:18090`. Nginx serves the site and Docker checks its health every 30 seconds. Use `docker compose ps` to check status, `docker compose logs web` to view logs, and `docker compose down` to stop and remove the container.

To use a different host port, run `PORT=18091 docker compose up --build -d`, choosing a port not used by another service. Only the website files are included in the image. After changing site content or AdSense configuration, rerun `docker compose up --build -d` to rebuild and deploy the changes.

The published port is bound to localhost. For production on `owenahincha.ie`, configure your host's HTTPS reverse proxy to forward to `127.0.0.1:18090` (or the configured `PORT`), obtain a TLS certificate, and point the domain's DNS records at that host. This Docker setup does not configure DNS or certificates.

The photographs are served from Killian Jackson Photography and link to the original photo or gallery. Advertising enquiries go to the publicly listed photography contact address; update the email link in `index.html` if you prefer a dedicated address.

## Google advertising

The supplied publisher ID is configured in `config.js`. Enable Auto ads for the site in your approved AdSense account to let Google choose placements. For the labelled, responsive manual placement as well, enter an ad unit's numeric slot ID in `config.js`; leave it blank for Auto ads only. Visitors must opt in using the control below the advertising placeholder before the Google script loads. They can withdraw that choice there too.

Before enabling ads, set up and verify a Google-certified consent management platform for visitors in the EEA, UK and Switzerland, as required by Google's policies, and publish appropriate privacy and cookie information. The simple opt-in control on this site is not a certified CMP. Complete Google's domain verification and any required `ads.txt` setup with your actual account details. Test with Google's guidance and do not click your own live ads. Without a valid publisher ID, no Google ad script is loaded.

Local business advertising can be arranged using the enquiry link; replace the labelled placeholder with actual sponsored content when agreed, and clearly identify paid placements.
# owenahincha
