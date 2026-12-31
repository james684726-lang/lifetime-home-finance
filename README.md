# Lifetime Home Finance (Next.js)

Next.js App Router, React and TypeScript.

## Run it

Needs Node.js 20.9 or newer.

    npm install
    npm run dev

Open http://localhost:3000. To check the code: `npm run lint` and `npm run typecheck`. For a production check: `npm run build`, then `npm start`.

## Images and hero video

The images in `public/images` are small test copies. The real images and `hero.mp4` are copied
from the current website (gushwork-lifetimehomefinance.vercel.app) before each build.

To save them in the project for good, run this once on your computer and commit the result:

    npm install
    npm run images

Do this before the old website is taken down.

## Where things are

| To change | Open |
|---|---|
| Phone, email, links, loans, reviews, FAQs | `lib/content.ts` |
| "Licensed in all 50 States" wording | `licensed` in `lib/content.ts` |
| Loan math and VA funding fees | `lib/mortgage.ts` |
| Hero, header and red quote button design | `app/hero.css`, `components/Hero.tsx`, `components/Header.tsx` |
| Links in the menu | `NAV` in `lib/content.ts` |
| Loan specialty pages (Fix & Flip, Investment Properties) | `LOAN_PAGES` in `lib/content.ts`, `components/LoanPage.tsx` |
| Calculator screen | `components/Calculator.tsx` |
| Colours and design | `app/globals.css` |
| Legal pages | `app/privacy`, `app/terms`, `app/nmls-disclosure` |
| Redirects from old addresses | `next.config.ts` |
