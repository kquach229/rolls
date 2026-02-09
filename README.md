# rolls.dev

An **AWS cloud engineering** tutorial platform inspired by [boot.dev](https://www.boot.dev), built with **Next.js**. One path from zero to job-ready—with **Rollie**, the rolls.dev mascot, by your side.

## Features

- **Landing page** — Hero, value props, mascot section, stats, curriculum preview, FAQ, and CTA
- **AWS Cloud Engineering course** — Single curriculum: fundamentals, IAM, EC2, Lambda, S3, EBS, VPC
- **Interactive lessons** — Markdown content + code exercises (run in browser) with Rollie hints
- **Pricing** — Free tier, Pro ($29/mo), Annual ($249/yr) with 30-day guarantee
- **Supporting pages** — About, For Teams, For Schools, Help, Contact, Community, Blog, Privacy, Terms, Login
- **Rollie mascot** — Consistent SVG mascot across the platform
- **Dark theme** — Slate/amber palette, responsive layout

## Mascot: Rollie

**Rollie** is a friendly bread-roll character who loves the cloud. Three variants:

- **`full`** — Full body with laptop (hero, feature sections)
- **`head`** — Head only (avatars, hints)
- **`icon`** — Minimal icon (logo, favicon)

Use `<Rollie />` from `@/components/mascot/Rollie` with `variant` and `size` props.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Routes

| Path | Description |
|------|-------------|
| `/` | Home |
| `/courses` | AWS Cloud Engineering curriculum overview |
| `/courses/[lessonId]` | Lesson page (e.g. `/courses/intro`, `/courses/s3-basics`) |
| `/demo` | Demo CTA → first lesson |
| `/pricing` | Pricing (Free, Pro, Annual) |
| `/about` | About rolls.dev |
| `/for-teams` | Team pricing and benefits |
| `/for-schools` | School/education pricing |
| `/help` | Help FAQ |
| `/contact` | Contact form |
| `/community` | Discord + Twitter |
| `/blog` | Blog index |
| `/blog/[slug]` | Blog post |
| `/privacy` | Privacy policy |
| `/terms` | Terms of service |
| `/login` | Sign in / Sign up |

## Project structure

- `src/app/` — App Router (all pages above)
- `src/components/layout/` — Header, Footer
- `src/components/home/` — Hero, ValueProps, MascotSection, Stats, Courses, FAQ, CTA
- `src/components/tutorial/` — CodeEditor, ExerciseRunner, LessonViewer
- `src/components/mascot/Rollie.tsx` — Mascot SVG
- `src/data/courses/aws.ts` — AWS course content (chapters, lessons, exercises)

## Tech stack

- **Next.js 16** (App Router)
- **React 19**
- **Tailwind CSS 4**
- **TypeScript**
- **react-markdown** — Lesson content
