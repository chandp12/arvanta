# ARVANTA CMS setup

This branch prepares the CMS integration. The public website can continue to run without Supabase while the CMS is being configured.

## 1. Create Supabase project
1. Create a Supabase project.
2. Open SQL Editor and run `supabase/migrations/001_initial_cms.sql`.
3. In Authentication, create the first admin user.
4. Give that user the server-managed app metadata claim `{"role":"admin"}`. Do not put this role in user-editable metadata.
5. Copy the Project URL and anon/publishable key into Vercel Environment Variables and your local `.env.local`.

## 2. Environment variables
Use `.env.example` as a reference:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_SITE_URL`

Do not commit `.env.local`, database passwords, service-role keys, or AI API keys.

## 3. Content rules
- New articles and location pages start as drafts.
- Publish only after a human has reviewed the content.
- A location page must not be published until `is_verified_service_area` is true and the service is genuinely available in that area.
- Do not generate thin city doorway pages by swapping city names. Add real coverage, availability, logistics, and project-specific information.
- AI-generated copy is a draft, not a verified statement about inventory, prices, projects, certifications, or service coverage.

## 4. Current migration scope
The initial schema includes articles, service-location landing pages, publication status, SEO fields, FAQs, and an image bucket. Existing hard-coded product and article pages are preserved until the CMS read path and editorial workflow are ready.
