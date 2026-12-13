# Avarel Tech website (Vite + React)

## Run
    npm install
    npm run dev        # local
    npm run build      # outputs dist/
Copy `.env.example` to `.env` and fill values. The site address (https://avarel.dirkw.co.ke) is set in `src/seo.js` and `index.html`.

## Deploy
Upload `dist/` to Netlify, Vercel or any static host. `public/_redirects` handles SPA routing on Netlify; on Vercel add a rewrite of all paths to `/index.html`.

## Enquiry form (api/enquiry.js)
Serverless function for Vercel. It validates and length-limits every field, rejects the honeypot, applies a best-effort rate limit, and emails the enquiry through Resend. Set in the Vercel dashboard: `RESEND_API_KEY`, `ENQUIRY_TO`, optionally `ENQUIRY_FROM`. Use `vercel dev` to test locally (`npm run dev` does not serve /api).
Not yet included: CAPTCHA (add Cloudflare Turnstile), a database copy of each enquiry, and a shared rate limiter.

## Enquiry emails
Each enquiry sends two branded HTML emails: a notification to `ENQUIRY_TO` and a confirmation to the person who enquired. The logo is loaded from `SITE_URL/logo.png`, so it appears once the site is live on a public address. Confirmation emails reach other people only after you verify a domain in Resend and set `ENQUIRY_FROM` to an address on it; until then Resend delivers only to your own account email, and the confirmation is skipped without affecting the enquiry. Add CAPTCHA before launch, because confirmations make the form more attractive to spammers.

## Articles
Edit `src/posts.js` to add or change articles. Review the three starter articles before publishing.

## Brand
`public/logo.png` is cropped from a Google Business Profile screenshot (low resolution). Replace it with the original logo file. Brand colours sampled from it: navy #1a3759, slate #353b47. The logo is never recoloured.

## Status and testing
Not yet built or browser-tested in the authoring environment (no network). Before launch: run `npm run build`, test mobile/tablet/desktop, all links, the form, keyboard navigation, and Lighthouse.
SEO: `npm run build` also runs `scripts/postbuild.mjs`, which writes a page file per route with its own title, description and canonical tag, plus `sitemap.xml` and `robots.txt`. Add new pages and articles in `src/seo.js` / `src/posts.js`. Page content still renders client-side.

## Roadmap
Enquiry backend and admin dashboard, blog and case-study publishing (file or CMS driven), analytics, CRM integration, customer accounts, quotations, multilingual support, prerendering.

## Legal
The privacy policy at /privacy is a starting point. Have a qualified legal adviser review it before launch, and update it if you add analytics or a database.
