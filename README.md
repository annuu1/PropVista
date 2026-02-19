# PropVista Jaipur - Production Ready Real Estate Platform

Next.js App Router + TypeScript real estate listing platform for Jaipur with localized SEO focus on Jagatpura and Akshay Patra.

## Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Prisma ORM
- PostgreSQL
- NextAuth (Credentials + optional Google)
- Server Components + API routes

## Project Structure

```text
.
├── app
│   ├── (public)
│   │   ├── page.tsx
│   │   ├── properties/page.tsx
│   │   ├── properties/[slug]/page.tsx
│   │   ├── favorites/page.tsx
│   │   ├── contact/page.tsx
│   │   └── seo/*/page.tsx
│   ├── (dashboard)/admin/*
│   ├── api/*
│   ├── layout.tsx
│   ├── robots.ts
│   └── sitemap.ts
├── components
│   ├── dashboard/*
│   ├── forms/*
│   ├── home/*
│   ├── properties/*
│   ├── seo/*
│   └── ui/*
├── lib
│   ├── auth.ts
│   ├── guards.ts
│   ├── properties.ts
│   ├── seo.ts
│   ├── slug.ts
│   ├── validations.ts
│   └── ...
├── prisma
│   ├── schema.prisma
│   └── seed.ts
└── middleware.ts
```

## Database Schema (Prisma)

Core models:

- `User` (`role`: `CLIENT` | `ADMIN`)
- `Property` (SEO title/description, slug, status, type, amenities, map coords, featured)
- `PropertyImage`
- `Favorite`
- `Enquiry`
- NextAuth models: `Account`, `Session`, `VerificationToken`

See `prisma/schema.prisma`.

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Copy env and configure:

```bash
cp .env.example .env
```

3. Run Prisma migration and generate client:

```bash
npx prisma migrate dev --name init
npx prisma generate
```

4. Seed sample data and admin user:

```bash
npm run db:seed
```

Default admin login after seed:

- Email: `admin@propvista.in`
- Password: `Admin@123`

5. Start app:

```bash
npm run dev
```

## Role-Based Behavior

- `CLIENT`: browse listings, view details, save favorites, submit enquiry.
- `ADMIN`: auto-redirect to `/admin` after login, full dashboard access:
  - Property CRUD
  - Manage featured/status/SEO fields
  - Manage enquiries
  - Manage users

Route protection:

- Middleware protects `/admin`, `/favorites`, and upload endpoint.
- API admin checks validate session role.

## SEO Implementation

- SSR pages and Server Components for listing/detail
- Dynamic metadata per property (`generateMetadata`)
- Canonical URLs + Open Graph tags
- Schema.org:
  - Local Business JSON-LD globally
  - Property JSON-LD on detail pages
- Sitemap generation: `app/sitemap.ts`
- Robots directives: `app/robots.ts`
- Breadcrumbs on property detail
- SEO landing pages:
  - `/seo/jaipur-real-estate`
  - `/seo/jagatpura-properties`
  - `/seo/flats-in-jagatpura`
  - `/seo/plots-in-jagatpura`
  - `/seo/residential-properties-jaipur`
- Localized reusable content blocks (`AreaGuide`)

## Security and Performance

- Password hashing via `bcryptjs`
- NextAuth JWT session strategy
- Zod validation for registration/property/enquiry payloads
- Basic in-memory rate limiting for enquiries
- Optimized images via `next/image`
- Lazy-loaded responsive image cards

### Recommended Production Hardening

- Replace in-memory rate limiter with Redis Upstash.
- Add reCAPTCHA/hCaptcha to enquiry form.
- Integrate Cloudinary/S3 in `/api/upload` endpoint.
- Add audit logs for admin actions.
- Add email/SMS notification queue for new enquiries.

## Deployment (Vercel + PostgreSQL)

1. Push repo to GitHub.
2. Import project in Vercel.
3. Configure environment variables from `.env.example`.
4. Set production `NEXTAUTH_URL` to your domain.
5. Provision PostgreSQL (Neon/Supabase/RDS) and set `DATABASE_URL`.
6. Run Prisma migration against production DB:

```bash
npx prisma migrate deploy
```

7. Optionally run seed once for initial admin.

## API Routes

- Auth: `app/api/auth/[...nextauth]/route.ts`
- Register: `app/api/register/route.ts`
- Properties: `app/api/properties/route.ts`, `app/api/properties/[id]/route.ts`
- Enquiries: `app/api/enquiries/route.ts`
- Favorites: `app/api/favorites/route.ts`
- Admin analytics: `app/api/admin/analytics/route.ts`
- Admin enquiry status: `app/api/admin/enquiries/[id]/route.ts`
- Admin user role: `app/api/admin/users/[id]/route.ts`
- Upload placeholder: `app/api/upload/route.ts`
