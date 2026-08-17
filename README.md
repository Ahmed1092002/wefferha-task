# Mothmer / مثمر — Ad details

A production-oriented, responsive recreation of the supplied Figma ad-details page using Next.js App Router, strict TypeScript, Tailwind CSS, and the live Mothmer API.

**Live production deployment:** https://mothmer-ad-details-task.vercel.app

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. The API URL defaults to `https://mock-api-plum.vercel.app`, so `.env.local` is optional.

## Features

- Responsive ad-details layout based on Figma node `1:377`.
- Live ad, advertiser, offers, similar ads, CTA, navigation, and footer data.
- Debounced influencer search with independent loading, error, retry, and empty states.
- Optimistic like/save interactions with clear success and failure feedback.
- Share-link feedback and accessible answer-support toggles.
- API-backed video with poster/error fallback and functional playback controls.
- Keyboard-accessible responsive carousel and mobile navigation.
- Arabic RTL and English LTR localization, plus persistent light/dark themes.

## Language and theme

Use the language and theme controls in the header. The selected values are stored in `localStorage` and applied to the root `<html>` element:

- Arabic sets `lang="ar"` and `dir="rtl"`.
- English sets `lang="en"` and `dir="ltr"`.
- Theme follows the system preference on the first visit, then persists the user selection.

## Environment

```text
NEXT_PUBLIC_API_BASE_URL=https://mock-api-plum.vercel.app
```

## Architecture

- `src/app`: App Router entry, metadata, global tokens, and no-flash theme bootstrap.
- `src/features`: ad, offer, and category feature components.
- `src/components`: layout, shared states, and preference provider.
- `src/lib/api`: a typed fetch client and endpoint functions.
- `src/lib/i18n`: localized-value helper and all UI translations.
- `src/types`: strict API and domain models.

Important sections fail independently. Language and theme preferences persist in `localStorage`; the root `<html>` language, direction, and theme are updated together.

## API endpoints used

- `GET /api/config`
- `GET /api/ads/ad_001`
- `GET /api/brands/:id`
- `GET /api/ads/ad_001/offers?limit=5`
- `GET /api/ads/ad_001/offers?q=<query>`
- `GET /api/ads/ad_001/similar`
- `POST /api/ads/ad_001/like`
- `POST /api/ads/ad_001/favorite`
- `POST /api/ads/ad_001/view`

## Validation and API-state testing

```bash
npm run lint
npm run build
```

The API test controls can be passed to the page and are forwarded to all GET sections:

- `/?_delay=1500`
- `/?_error=500`
- `/?_empty=true`

To fail only one section while leaving the page usable, prefix the flag with `config_`, `ad_`, `brand_`, `offers_`, `similar_`, or `categories_`, for example:

- `/?offers_error=500`
- `/?similar_empty=true`
- `/?brand_delay=1500`

Test the responsive layout around 390px, 768px, and 1440px; switch both language and theme at each width. Keyboard-test navigation, action buttons, the search field, and carousel controls.

## Design notes

The implementation follows Figma node `1:377`: airy white content, rounded video and advertiser cards, compact offer rows, a five-card similar-ad strip, orange action color, and the dark promotional/footer area. Live API images and media are used instead of static business data.
