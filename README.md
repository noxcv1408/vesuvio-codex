# Vesuvio Digital Studio Website

Production-ready marketing website built with Next.js App Router + TypeScript.

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS v4
- shadcn-style UI components (`components/ui`)
- Zod validation
- Server Actions (contact form)
- Chatbot widget + `/api/chat` route with OpenAI-ready provider abstraction
- Optional Vercel Analytics
- Optional KV-backed chat sessions (feature flag)

## Local Development

1. Install dependencies:

```bash
pnpm install
```

If `pnpm` is unavailable:

```bash
npm install
```

2. Configure environment variables:

```bash
cp .env.example .env.local
```

3. Run dev server:

```bash
pnpm dev
```

4. Production build:

```bash
pnpm build
```

## Deploy to Vercel

1. Push repo to GitHub/GitLab/Bitbucket.
2. Import project in Vercel.
3. Set environment variables from `.env.example`.
4. Deploy. No extra infrastructure is required by default.
5. Optional: enable KV storage for chat sessions by setting `ENABLE_KV_SESSIONS=1` and KV credentials.

## Chatbot Configuration

- UI widget is mounted globally in `app/layout.tsx` (`components/chat-widget.tsx`).
- API endpoint is `app/api/chat/route.ts`.
- LLM provider abstraction is in `lib/chat/provider.ts`.
- System prompt and behavior guardrails are in:
  - `lib/chat/prompt.ts`
  - `lib/chat/guard.ts`
  - `lib/chat/knowledge-base.ts`
- Session storage:
  - default in-memory via `lib/chat/session-store.ts`
  - optional KV mode with `ENABLE_KV_SESSIONS=1`
- Rate limiting:
  - simple IP limiter in `lib/rate-limit.ts`

## Contact Form + Email

- Contact form UI: `components/contact-form.tsx`
- Server action: `app/contact/actions.ts`
- Validation: `lib/validators.ts`
- Email sender: `lib/email.ts` (Resend)

## Content Editing

- Services: `content/services.ts`
- Case studies: `content/case-studies.ts`
- FAQ: `content/faq.ts`
- Blog posts: `content/blog.ts`

## SEO Notes

- Metadata API via `lib/seo.ts`
- JSON-LD:
  - Organization/LocalBusiness + Website in `app/layout.tsx`
  - Service schema per service page
- Generated:
  - `app/sitemap.ts`
  - `app/robots.ts`
- Dynamic OG image: `app/opengraph-image.tsx`

## Testing

Run unit tests:

```bash
pnpm test
```

Current tests:

- `lib/validators.test.ts`
- `lib/rate-limit.test.ts`

## E2E Smoke Test Plan

1. Open home page, validate navbar/footer and chatbot widget render.
2. Navigate to every primary route (`/services`, `/case-studies`, `/about`, `/contact`, `/privacy`, `/blog`).
3. Submit contact form with valid payload and ensure redirect to `/contact?success=1`.
4. Trigger chat quick action and verify assistant response.
5. Send high-intent chat request and verify lead-form CTA appears.
6. Trigger human handoff phrase and verify handoff block appears.
7. Run Lighthouse on Home and Contact page; verify strong CWV and accessibility scores.
