# Rahul Sarangi site

Next.js (App Router, TypeScript) version of the portfolio site.

## Run locally

Needs Node 20.9 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Deploy to Vercel

**From GitHub:** push this folder to a repository, open https://vercel.com/new, import it and press Deploy. Vercel detects Next.js, so no settings or environment variables are needed.

**From the terminal:**

```bash
npx vercel          # preview
npx vercel --prod   # production
```

## Where things are

| Path | What it holds |
| --- | --- |
| `lib/content.ts` | Jobs, awards, roles, family, links, brand list |
| `components/` | One file per page section, including its headings and paragraphs |
| `app/globals.css` | All styles and colours |
| `app/layout.tsx` | Page title, description, fonts |
| `public/assets/` | Photos and video |

## Contact form

The form does not send messages yet. Connect it in `onSubmit` in `components/ContactForm.tsx`.
