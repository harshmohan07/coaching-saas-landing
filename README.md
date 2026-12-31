# CoachOS landing page

A responsive landing page for CoachOS, a **prototype** platform for coaching institutes in India. It presents the problem, four product modules, planned pricing and a waitlist form.

> This is a front-end prototype, not a live product. The form does not send or store anything.

## Built with

- Next.js 16 (App Router)
- React 19 and TypeScript
- Tailwind CSS 4

## Run it locally

You need Node.js 20.9 or later. No environment variables are required.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Check it

```bash
npm run lint
npm run build
```

## Where things are

| File | Contents |
|---|---|
| `src/app/page.tsx` | Page sections, content and demo form |
| `src/app/layout.tsx` | Fonts and page metadata |
| `src/app/globals.css` | Tailwind setup and base styles |
