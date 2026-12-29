# BR Code Platform v2 — Vercel, Supabase & Paystack Deployment Guide

## 1. Supabase Setup
1. Create a new Supabase project.
2. Open **SQL Editor → New Query** and run [`supabase/migrations/0001_init.sql`](supabase/migrations/0001_init.sql).
   - Creates `admin_users`, `profiles`, `profile_documents`, `audit_logs`, `payments` with Row-Level Security.
   - Creates `public_profiles` view (strictly excludes NIN, private paths, and emails).
   - Creates storage buckets: `watermarked-public` (public) and `verification-private` (private).
   - Seeds the 4 official sample profiles marked `is_sample = true`.
3. Enable **Authentication → Providers → Email**.
4. Insert your admin user's `auth.users.id` and `email` into `public.admin_users`.

## 2. Paystack (Test Mode)
1. Get your `sk_test_...` and `pk_test_...` keys from Paystack Dashboard.
2. Set webhook URL to: `https://<your-vercel-domain>/api/paystack/webhook`.
3. The webhook verifies `x-paystack-signature` using HMAC-SHA512 and confirms `amount === 200000` kobo (`₦2,000`) and `currency === "NGN"`.

## 3. Vercel Deployment
1. Import `br-code-platform-v2` into Vercel (Framework: **Next.js**).
2. Add all variables from `.env.example` in **Project Settings → Environment Variables**.
3. Deploy.

## 4. Watermark Tests
Run locally:
```bash
npm run test:watermark
```
