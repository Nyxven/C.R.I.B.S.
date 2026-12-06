<p align="center">
  <img src="public/brand/logo.png" alt="CRIBS logo" width="120">
</p>

<h1 align="center">C.R.I.B.S. + CRIBSEER</h1>

<p align="center">
  <b>Child Raising Information Basis System's Enhanced Eye and Response</b><br>
  Parenting guidance for families of children with Autism Spectrum Disorder (ASD): a web app plus a tracking sensory plush.
</p>

<p align="center">
  Research Innovation · Grade 12 STEM · Inquiries, Immersion and Investigation · Taguig Science High School · December 2026
</p>

<p align="center">
  <img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-black">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-61dafb">
  <img alt="Postgres on Neon" src="https://img.shields.io/badge/Postgres-Neon-00e599">
  <img alt="Deployed on Vercel" src="https://img.shields.io/badge/deploy-Vercel-black">
  <img alt="SDG 3 and 10" src="https://img.shields.io/badge/SDG-3%20%C2%B7%2010-4c9f38">
</p>

---

## Why this exists

After an autism diagnosis, parents in the Philippines often have to piece together guidance from doctors, seminars, books, Facebook pages and single-purpose apps. That information is scattered, slow to find and hard to trust. First-time parents also worry about wandering, meltdowns and sudden silence, and many face money stress and stigma at the same time.

**CRIBSEER** puts the two biggest needs, **reliable information** and **child safety**, into one system:

| Part | What it is |
|---|---|
| **CRIBS app** | A mobile-first web app (installable on Android and iPhone home screens) with organized guidance, an AI guide that answers only from CRIBS' own guides, a professional directory, a parent community, and English and Filipino support. |
| **CRIBSEER plush** | A bear plush keychain the child can carry like a toy. It has a Find My tracker in the tail, a squeaker and a light-up ball inside for sensory play, and a QR "if found" tag on the side. |

The project supports **SDG 3 (Good Health and Well-Being)** and **SDG 10 (Reduced Inequalities)**: free, centralized guidance for parents who cannot easily pay for or travel to specialists.

> CRIBS is a learning and support tool. **It does not replace doctors, therapists or other professionals**, and the AI guide says so in the app.

## Research objectives

From the paper:

1. **Design and fabricate CRIBSEER.** Pair the CRIBS app for ASD parenting guidance with a tracking sensory plush that has a QR code, proximity alerts, an LED light and a squeaker.
2. **Test it:**
   - Nielsen's 10 usability heuristics, to rate the app's UI and UX.
   - GPS accuracy and geofence alerts.
   - Physical durability: drops, hits and squeezes.
3. **Compute** the production cost and retail price.
4. **Measure marketability** with target parents and **acceptability** with ASD specialists.

## Features

**Guidance**
- **Four guidance modules** built from a literature matrix of peer-reviewed sources:
  - Autism Information
  - Communication and Sensory Support
  - Child-Raising Behavior and Management
  - Learning and School Support
- **Ask CRIBS**, an AI guide that writes calm, simple answers using only CRIBS' guides and links each answer to the guide it came from. Urgent or dangerous questions skip the AI and show emergency steps right away.
- Saved chats, search, FAQs, and guides recommended from the child's profile.

**Everyday support**
- **Child profile**, which personalizes recommendations and builds the if-found card.
- **Behavior and communication logs**, so parents can spot patterns over time.
- **Professional support directory** with Taguig-focused sample listings.
- **Parent community feed** with replies, reactions, reporting and moderation.
- **Reminders and phone notifications**: a 7 PM daily nudge to read, log or check Find My.
- **English and Filipino** across the app, including Ask CRIBS answers.

**Safety (CRIBSEER)**
- **Find CRIBSEER** opens Apple Find My (or Google Find Hub) in one tap and can store the parent's "Share Item Location" link to the live map.
- **QR if-found page** (`/f/…`) tells a stranger how to approach the child and whom to call. It shows only what the parent allows.

> **Honest note on location.** The tracker's location and separation alerts come from Apple Find My or Google Find Hub. Neither network has a public API, so the web app cannot read the tag's position or run its own geofence. It links out to the network and serves the if-found page.

## Results

### Usability: Nielsen's 10 heuristics

IT professionals and parent or caregiver participants rated a 50-item questionnaire (10 heuristics × 5 statements) on a 4-point Likert scale. **All ten heuristics scored "Very Acceptable"** (3.25–4.00).

| # | Heuristic | Mean |
|---|---|---|
| 1 | Visibility of system status | 3.67 |
| 2 | Match between system and the real world | 3.67 |
| 3 | User control and freedom | 3.62 |
| 4 | Consistency and standards | 3.69 |
| 5 | Error prevention | 3.66 |
| 6 | Recognition rather than recall | 3.69 |
| 7 | Flexibility and efficiency of use | **3.72** |
| 8 | Aesthetic and minimalist design | 3.69 |
| 9 | Help users recognize, diagnose and recover from errors | 3.66 |
| 10 | Help and documentation | 3.71 |

### Plush and tracking tests

| Test | Result |
|---|---|
| Location shown (Taguig Science High School, Brgy. Sta. Ana, Brgy. Bagumbayan) | 3/3 pass |
| Geofence alert at the same three sites | 3/3 pass |
| Drops: 1, 5 and 10 m | pass |
| Hits: 1, 5 and 10 | pass |
| Squeezes: by hand, by body weight | pass |

### Cost

| Item | PHP |
|---|---|
| Plush keychain | 45.00 |
| Light component | 35.00 |
| Squeaker | 20.00 |
| Needle and thread | 20.00 |
| Tracker tag | 320.00 |
| **Production cost** | **440.00** |
| **Proposed retail price** | **550.00** |

### What parents and specialists said

- **Parents** found the app easy to use, clear and affordable, and most said they would buy it.
- **A psychologist** praised the Filipino-language support. She asked for a richer child profile, an orientation for new users, and pilot testing with real parents.
- **A psychometrician** valued that the AI answers only from the app's own guides. She asked for a clear warning that AI can be wrong and is not a substitute for expert advice.

## Roadmap (from the paper's feedback)

- [ ] Deeper ASD content: signs, lived experience, special interests and attachments, and meltdown causes with real examples
- [ ] Photos and videos showing correct meltdown management
- [ ] Correct professional titles (developmental pediatrician, occupational therapist and others) and who can assess a child
- [ ] Schools that accept children with ASD, plus activity newsletters
- [ ] Richer child profile: date of birth, diagnosing professional, free-text notes
- [ ] Visual schedules and more personalization
- [ ] Easier access: optional sign-up or phone-number login
- [ ] An orientation flow for parents with low digital literacy
- [ ] Broader pilot testing with parents of children with ASD

## How it's built

```
Screens (React pages)
   │
Server actions   ← checks the session, rate limits, Zod-validates every input
   │
Services         ← the rules: logs, guides, AI, Find My, reminders, account
   │
Repositories     ← the only code that touches data; every query uses the signed-in user's id
   │
Neon Postgres    ← 20 tables, migrations 0000–0007
```

Each layer only calls the one below it, which keeps the app testable, easy to change and safe by design. Outside services plug in at the services layer:

- Brevo sends email codes.
- The AI model answers Ask CRIBS. The provider can be switched between Anthropic and OpenAI-compatible services.
- Web Push delivers phone notifications.
- Vercel Cron runs the 7 PM reminders and the nightly cleanup.

**Stack:** Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · PostgreSQL on Neon · Drizzle ORM · Zod · Argon2id · Web Push (VAPID) · Brevo · Vercel · TypeScript · Vitest

### Security and privacy

- **Own login.** Argon2id hashing (OWASP minimum settings) plus a secret pepper kept outside the database. New accounts need an email code, and unverified accounts are deleted after 7 days.
- **Database sessions** in an httpOnly cookie, so "sign out other devices" really ends them.
- **Per-user scoping.** The user id always comes from the server session, never from the form, which blocks IDOR attacks.
- **Server-side Zod validation** that rejects unknown fields, plus database-backed rate limits on passwords, logs, posts, reactions, reports and AI use.
- **Account deletion** cascades to everything the user owns. Parents can also download all their data.
- **No secrets in the repo.** Keys live in Vercel. A pre-commit hook and a gitleaks check in CI scan every change, and cron routes need a secret checked in constant time.

## Run locally

```bash
npm ci
cp .env.example .env.local   # fill in the values
npm run db:migrate           # create the tables
npm run db:seed              # load guides, FAQs and listings
npm run dev                  # http://localhost:3000
```

With `MAIL_DRIVER=console`, sign-up codes print in the terminal instead of being emailed. Without an AI key, Ask CRIBS shows "not available" and search still works.

| Command | What it does |
|---|---|
| `npm run dev` | start the app |
| `npm test` | run the automated tests |
| `npm run typecheck` | check types |
| `npm run build` | production build |
| `npm run db:migrate` | create or update database tables |
| `npm run db:seed` | load guides, FAQs and listings (needs `DATABASE_URL_UNPOOLED`) |
| `npm run check-secrets` | scan the repo for leaked secrets |

**Deploy:** follow [`SETUP_GUIDE.md`](SETUP_GUIDE.md). Environment variables are listed in [`VERCEL_ENV.md`](VERCEL_ENV.md).

**Deeper docs:** [`BUILD_CRIBS.md`](BUILD_CRIBS.md) is the full spec, and [`CONTEXT.md`](CONTEXT.md) is the current project state.

## References

- Liu, X., Zhao, W., Qi, Q., & Luo, X. (2023). A survey on autism care, diagnosis, and intervention based on mobile apps focusing on usability and software design. *Sensors, 23*(14), 6260. https://doi.org/10.3390/s23146260
- Papadopoulos, D. (2021). Mothers' experiences and challenges raising a child with autism spectrum disorder: A qualitative study. *Brain Sciences, 11*(3), 309. https://doi.org/10.3390/brainsci11030309
- Silva, J. A. C., & Tamayo, K. L. (2025). Developing a collaborative parent-led home-based intervention program to foster independence in daily activities for children with autism spectrum disorder (ASD). *International Journal of Multidisciplinary Academic Research, 13*(3), 93–105.
- Bangor, A., Kortum, P. T., & Miller, J. T. (2008). An empirical evaluation of the System Usability Scale. *International Journal of Human-Computer Interaction, 24*(6), 574–594.

---

<p align="center">Made by a Grade 12 STEM research team at Taguig Science High School, Taguig City, Philippines.</p>
