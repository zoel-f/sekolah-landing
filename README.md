# Sekolah Landing Page

Landing page sekolah modern dengan form registrasi siswa baru, terintegrasi dengan Supabase dan dideploy di Vercel.

## Tech Stack

- **Next.js 14** (App Router, TypeScript)
- **TailwindCSS** (custom dark theme)
- **Supabase** (database + RLS)
- **React Hook Form + Zod** (form validation)
- **Lucide Icons** (icon library)

## Features

- 🎨 Dark theme (hijau/putih/hitam) — modern, elegan, mobile-first
- 📝 Form registrasi siswa baru lengkap dengan validasi
- 🔒 RLS Supabase — hanya INSERT publik, service role untuk admin
- ⚡ Optimized untuk performa & SEO
- ♿ A11y compliant (semantic HTML, ARIA labels, keyboard nav)
- 📱 Responsive di 375px, 768px, 1440px

## Quickstart

```bash
npm install
cp .env.example .env.local
# Fill in SUPABASE env vars
npm run dev
```

## Environment Variables

Lihat `.env.example`. Diperlukan:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Database Schema

Lihat `supabase/migrations/001_registrations.sql`.

## License

MIT
