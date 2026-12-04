# Appointify360 Marketing Website

## Run locally

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Configuration

Copy `.env.example` to `.env.local` and set:

- `NEXT_PUBLIC_SITE_URL` — the canonical origin used by metadata, `sitemap.xml`, and `robots.txt`.
- `LEADS_WEBHOOK_URL` — required to deliver contact and demo submissions to your configured CRM or lead endpoint. The site does not send email or store submissions itself. Without this setting, the form API returns `503`; a rejected webhook returns `502`.

## Build

```bash
npm run build
```
