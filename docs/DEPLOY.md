# Deploying the landing page and the reference build

The Release 1 prototype is Fouad's, deployed from his own file (qq-proto2.vercel.app). This guide covers the build pack's Next.js app, which serves the reference build at `/` and the landing page at `/landing`. Neither has a backend, secrets or personal data; every figure comes from the seed file. The landing page's form forwards access requests to QuidQuo's admin system and stores nothing itself.

## Once

1. Put the repository on GitHub (private). Node 22 (`.nvmrc`, and `engines` in package.json), installed with `npm ci` from the lockfile.  
2. In Vercel, import the repository. Framework: Next.js.  
3. Under Deployment Protection, keep the reference build behind Vercel Authentication or a password, so only the founding team and invited closed-beta partners see it.  
4. Both the reference build and the landing page send `noindex` (in the page and as an `X-Robots-Tag` header) until launch. Security headers are set in `next.config.ts`; at launch, remove the `X-Robots-Tag` rule there and the `robots` setting in `src/app/landing/layout.tsx`.  
5. Before the first deploy, run `npm run verify` once locally or let the GitHub workflow run it: on GitHub it runs every check except the pixel comparison.

## Environment variables (landing page)

| Variable | What it does | Until it is set |
| :---- | :---- | :---- |
| `ADMIN_INTAKE_URL`, `ADMIN_INTAKE_TOKEN` | Where the access form sends requests: the admin system's intake, which the CTO provides | The form answers "Access requests open once the admin system is connected" and collects nothing |
| `NEXT_PUBLIC_BOOKING_URL` | The interview slot picker, served by the admin system | The thank-you screen says the picker appears once connected |
| `NEXT_PUBLIC_SITE_URL` | The public address, so shared links show the sharing image | Links preview without an image |
| `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_FOUNDERS_URL` | The footer links | The names show as text, never as dead links |
| `LEGAL_CONFIRMED=true` | Removes the draft banner from the privacy and terms pages | Set only once counsel has confirmed both pages (R-29) |

Never set `MOCK_INTAKE` in production; it exists for the tests.

## Brand colours and the mark

The Brand Manual's values are Lime #C6FF34 and Olive #4E7400 (from the Brand Assets folder). Type them into `color.lime.value` and `color.olive.value` in `tokens/tokens.json` and set their `status` to `"set"`. Every button and action picks them up. `npm run verify` checks both still read clearly (WCAG AA) and stops the build if not. The mark files are in the Brand Assets folder (01_Logo); place them in `public/brand/` and the header uses them in place of the text wordmark.

## Every change

1. A push to a branch gives a preview URL; the GitHub workflow runs `npm run verify` and must pass.  
2. Review the preview against `docs/REVIEW.md`.  
3. Merge to `main` to update production.

## Locally

`npm install`, `npm run verify`, then `npm start`. `npm run storybook` opens the component catalogue.

## What you see

- `/`: the reference build, screen by screen. `/status` lists every screen and its status.  
- `/landing`, with `/landing/privacy`, `/landing/terms` and `/landing/data`.

## What it never does

No model call, no analytics pixel, no cookies, no real venture's data. Visits are counted without cookies once the admin system's counter is connected. Venture data arrives with the backend, after counsel confirms the onboarding questions (Licence Decision Record).