# SkillSwap

A peer-to-peer skill-barter web app for business and management students at **ESC Koléa**. Students trade what they know — accounting for Excel, marketing for public speaking — with **zero money** changing hands.

Built with React, TypeScript, Webpack and Supabase. Ships with a complete **demo mode** so the full product can be explored before Supabase is connected.

## Quick start

Requires Node.js 20+.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

The app will start in **demo-safe mode**. Click **Demo login** on the login screen, or open:

```text
http://localhost:3000/login?demo=1
```

## Environment setup

Copy `.env.example` to `.env` and add the values from **Supabase → Project Settings → API**:

```env
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_ANON_KEY=your-anon-key
```

## Supabase setup

1. Create a Supabase project.
2. Open **SQL Editor** and run `supabase/schema.sql`.
3. In **Authentication → Providers → Email**, enable email/password.
4. In **Authentication → URL Configuration**, add your Vercel URL to redirect allow-list.
5. Add `SUPABASE_URL` and `SUPABASE_ANON_KEY` to `.env`.

## Deploying to Vercel

1. Push this folder to GitHub.
2. Import it in Vercel (build command: `npm run build`, output directory: `dist`).
3. Add `SUPABASE_URL` and `SUPABASE_ANON_KEY` under **Project → Settings → Environment Variables**.
4. Add your Vercel domain to Supabase Auth redirect URLs.
