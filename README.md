# Savoria — Café & Restaurant Template

A responsive, single-page café and restaurant website with an animated hero, story section, filterable menu, gallery, contact details, and embedded Google Map.

## Make it yours

Most content lives in **`app/siteContent.ts`**. Edit that one file to change:

- restaurant name, type, address, phone, and email
- Google Maps embed URL
- menu categories, dishes, descriptions, prices, and dietary tags
- gallery image URLs and alt text

Replace **`public/images/hero-cafe.png`** to change the hero image. Keep the same filename, or update the path near the top of `app/page.tsx`.

## Run locally

Requires Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

Create a production build with `npm run build`.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the detected build settings and deploy.

For a QR menu, point the QR code at the live site with `#menu`, for example:

`https://your-restaurant.vercel.app/#menu`

## Google Maps

In Google Maps, open your location and choose **Share → Embed a map → Copy HTML**. Copy only the URL inside the iframe's `src="..."` and paste it into `mapEmbedUrl` in `app/siteContent.ts`.
