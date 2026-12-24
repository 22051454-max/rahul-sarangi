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

## Chatbot

The chat button works as soon as the site is deployed. Answers come from `lib/chatbot.ts`, which reuses the content in `lib/content.ts`.

By default it matches keywords to prepared answers. To get AI replies that handle free-form questions and other languages:

1. Create an API key at https://platform.claude.com and set a monthly spend limit there.
2. In Vercel open Project > Settings > Environment Variables and add `ANTHROPIC_API_KEY`.
3. Redeploy.

If the AI is ever unavailable, the chatbot falls back to the prepared answers. To use the key locally, copy `.env.example` to `.env.local`.
