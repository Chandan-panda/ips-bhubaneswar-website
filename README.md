# Institute of Paramedical Science (IPS) — Website & Admissions Platform

Editorial, lead-generating institutional website for **Institute of Paramedical Science** (Baramunda, Bhubaneswar, Odisha), operated by **Odisha Teacher's Education and Training Trust**.

## Stack
- **Next.js 15** (App Router, TypeScript)
- **Tailwind CSS v4** with custom parchment / heritage-navy / burnished-gold editorial tokens
- **Fonts:** `Newsreader` (serif display), `Plus Jakarta Sans` (UI/body), `JetBrains Mono` (indices & reference IDs)
- **Supabase** (`@supabase/ssr` + Postgres with Row Level Security & `app_metadata` admin RBAC)
- **Resend** (optional instant email alerts to the admissions desk)
- **Vercel** ready (zero-config deployment, free Hobby tier compatible)

## Routes
| Route | Description |
|---|---|
| `/` | Home showcase, asymmetric editorial hero, quick callback form, 3 programmes, interactive syllabus explorer, fee ledger, documents checklist, admission steps, FAQ, campus desk |
| `/courses/medical-laboratory-technology` | Full MLT syllabus, practicals, scope note & prefilled enquiry |
| `/courses/physiotherapy` | Full Physiotherapy syllabus, practicals, scope note & prefilled enquiry |
| `/courses/nursing-gda` | Full Nursing (GDA) syllabus, practicals, scope note & prefilled enquiry |
| `/admission` | Online enquiry form, fee summary, offline document checklist |
| `/admission/form` | Clean printable A4 blank Admission Form (`Print / Save as PDF`) |
| `/prospectus` | Clean printable A4 Syllabus & Academic Plan Prospectus (`Print / Save as PDF`) |
| `/about` | Institute profile & *Odisha Teacher's Education and Training Trust* |
| `/contact` | Baramunda address, directions, embedded map, WhatsApp & enquiry form |
| `/privacy-policy` | DPDP Act 2023–aligned privacy notice |
| `/disclaimer` | Academic, affiliation, fee & scope-of-practice disclosures |
| `/admin` | Protected staff Admissions Lead Inbox (search, filter, status pipeline, call notes, follow-up dates, CSV export) |

## Setup

### 1. Environment Variables
Copy `.env.example` to `.env.local` and fill in your Supabase keys:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SECRET_KEY` (server-only — **never** prefix with `NEXT_PUBLIC_`)
- *(Optional)* `RESEND_API_KEY`, `LEAD_NOTIFICATION_EMAIL`, `EMAIL_FROM`
- `NEXT_PUBLIC_SITE_URL`

### 2. Database Migration
Run `supabase/migrations/20261228000000_create_enquiries.sql` in your Supabase SQL Editor (or via Supabase CLI/MCP).

### 3. Grant Admin Role to Staff Account
Create a staff user in **Supabase Auth → Users**, then run:
```sql
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
where email = 'kpbbsr123@gmail.com';
```

### 4. Local Development
```bash
npm install
npm run dev
```

### 5. Swapping Campus Photography
Bespoke editorial imagery is stored locally under `public/images/` (`hero-campus.jpg`, `campus-ward.jpg`, `course-mlt.jpg`, `course-physio.jpg`, `course-gda.jpg`). Once real campus, lab, and faculty photos are available, replace those files or update paths in `src/data/assets.ts` and `src/data/courses.ts`.

### 6. Logo Asset Regeneration
If `logo.png` is ever replaced, rerun:
```bash
node scripts/optimize-logo.mjs
```
