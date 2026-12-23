# REVIEW.md — what matters when reviewing this project

## What this app is
Public marketing site for the BOOKDU iPhone app (bookdu.co, on Vercel). No logins, payments or user accounts. A push to `main` goes live.

## What failure looks like here
- The App Store links break, or clicks on them stop being counted.
- Pages lose their Google ranking (missing titles, headings, links, structured data).
- Something a visitor types into the late-payment checker is stored or sent anywhere.
- A claim about the app (price, privacy, features) is untrue.
- A page is broken or unreadable on a phone.

## Sensitive areas (always reviewed as High risk)
- `src/app/api/review/`
- `next.config.ts` (security headers)

## Skip when reviewing
- Lock files, `.next/`, `node_modules/`
- `src/lib/blog.ts` content (written by the marketing repo)

## How to check it works
`npx tsc --noEmit`, `npm run lint`, `npm run build`, then load the homepage on desktop and phone sizes.

## Lessons
- Files that contain code (`blog.ts`, workflows) must never get AI-written or outside text pasted in raw: use `JSON.stringify` or environment variables.
