# NeuraMsg website

Marketing site for NeuraMsg: WhatsApp, Instagram, SMS and email automation for Indian businesses.
Next.js 16 (App Router, static pages), Tailwind CSS v4, Motion for scroll animations.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (all pages prerendered)
npm start          # serve the production build
```

## Where things live

| What | Where |
|---|---|
| WhatsApp number, email, social links, company details | `src/config/site.ts` |
| Home page copy (problems, steps, features, use cases, FAQ) | `src/data/home.ts` |
| Solution pages (bulk broadcast, chatbot, Instagram, API) | `src/data/solutions.ts` |
| Blog posts | `src/data/blog.ts` |
| Design tokens (colours, type, radii, motion) | `src/app/globals.css` |
| Photos (Unsplash, credits in `content/image-credits.md`) | `public/images/stock/` |
| Logo files | `public/brand/` |
| Copy, voice and design specs | `content/`, `design/website/` |

Every "Book a demo" button opens WhatsApp with a prefilled message; change the number or the
messages in `src/config/site.ts`.

## Before launch

- Add the registered company name, address and grievance officer in `src/config/site.ts` (`legal`).
  They appear on the legal pages and in the footer automatically.
- Have a lawyer review `/privacy`, `/terms`, `/refund-policy` and `/data-deletion`.
- Confirm the refund terms in `/refund-policy` (7-day first-payment refund) match your policy.
- Set the real domain in `src/config/site.ts` (`url`); it drives canonical URLs, the sitemap and OG tags.

## Deploy on AWS Amplify Hosting

1. Push this folder to a Git repository (GitHub, GitLab, Bitbucket or CodeCommit).
2. In the AWS console, open **Amplify → Create new app → Host web app**, connect the repository and branch.
3. Amplify detects Next.js. Keep build command `npm run build`. Choose the **ap-south-1 (Mumbai)** region.
4. Add the custom domain `neuramsg.com` under **Hosting → Custom domains**.
5. Submit `https://neuramsg.com/sitemap.xml` in Google Search Console.
