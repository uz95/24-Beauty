# HomeSalon24 website

Next.js App Router website for HomeSalon24, a 24/7 home salon and beauty services brand across the UAE.

## Installation

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build

```bash
npm run lint
npm run typecheck
npm run build
```

## Deploy on Vercel

1. Push this project to a Git repository.
2. Import the repository in Vercel.
3. Use the default Next.js settings.
4. Run `npm run build` as the production build command.
5. Update `siteConfig.url` in `lib/metadata.ts` if the production domain is not `https://www.24beauty.ae`.

## City pages

`/home-salon` lists the cities and `/home-salon/<city>` is written from `data/cities.ts`. Write new cities from scratch instead of copying one and changing the name.

## Design

The home page is built around the hour of the day in Dubai.

- `lib/day.ts` holds the sky colours, the sun and moon path, and the five "looks" (photo, line, price, service) shown at each time of day. Edit `moments` to change them.
- `components/sky/Skyline.tsx` draws the city. Windows light up as it gets dark.
- `components/home/VideoExperience.tsx` plays the bridal footage as you scroll, from the frames in `public/images/story`.
- Colours are the variables at the top of `app/globals.css`. Fonts are Ysabeau and Hanken Grotesk, stored in `app/fonts`.
- Reviews appear on the home page as soon as an entry in `data/testimonials.ts` has `approved: true`.
- All animation stops for visitors who ask their device for reduced motion.

## Content Sources

Content was audited from:

- `https://www.24beauty.ae/`
- `https://www.24beauty.ae/price-list`
- `https://www.24beauty.ae/about-us`
- `https://www.24beauty.ae/hair-salon`
- `https://www.24beauty.ae/makeup-services`
- `https://www.24beauty.ae/nails-salon`
- `https://www.24beauty.ae/lashes-salon`
- `https://www.24beauty.ae/massage-service`
- `https://www.24beauty.ae/natural`
- `https://beautysalon24.ae/`

The second site was fetchable mainly as an index/page listing, so the richer confirmed service and pricing content came from the main 24Beauty website.

## Images

Approved source-site images were downloaded into `public/images` and renamed by purpose. Do not hotlink production images from Wix or any old site.

Before publishing, confirm the business has permission to reuse each local image. Replace any unapproved image with approved photography using the same file path or update the image paths in `data/services.ts` and the relevant components.

The bridal appointment video is at:

```text
public/videos/24beauty-experience.mp4
```

## Claims Requiring Business Approval

Confirm these before launch:

- `150+ Verified Experts`
- `10,000+ Happy Clients`
- `4.9 Average Rating`
- `30 Min Average Arrival`
- Package prices and inclusions
- Partner or hotel logo usage
- Customer testimonials and video reviews
- App Store / Google Play availability
- Live tracking, real-time chat and in-app secure payments
- Licensing language for beauty professionals

The app currently labels unverified app features as `Coming Soon`, partner logos as pending approval, and testimonials as placeholders.

## Updating Services and Packages

Update services in:

```text
data/services.ts
```

Update packages in:

```text
data/packages.ts
```

Use `Ask for price` when pricing is not confirmed. All service and package booking CTAs generate WhatsApp messages from these data files.

## WhatsApp Messages

All booking links use:

```text
lib/whatsapp.ts
```

The helper:

```ts
createWhatsAppLink(message: string)
```

encodes the message and uses:

```text
https://wa.me/971522031830
```

Do not hardcode WhatsApp URLs in components. Update the number only in `lib/whatsapp.ts`.

## SEO

The project includes:

- Unique page metadata
- Canonical URLs
- Open Graph and Twitter metadata
- `app/sitemap.ts`
- `app/robots.ts`
- Organization, LocalBusiness, BeautySalon, Service, FAQPage and BreadcrumbList schema
- Semantic page structure with one visible H1 per route

No fake review or aggregate rating schema is included.
