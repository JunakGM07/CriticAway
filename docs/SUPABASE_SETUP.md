# CriticAway + Supabase setup (local / Vercel)

## 1. Create a Supabase project
1. Go to https://supabase.com and create a project.
2. Open **SQL Editor** → paste and run [`supabase/migrations/001_auth_reviews.sql`](../supabase/migrations/001_auth_reviews.sql).
3. **Authentication → Providers → Email**: enable Email.
4. For faster local testing, under **Authentication → Providers → Email**, turn off "Confirm email" (optional).

## 2. Env vars
Copy `.env.example` to `.env.local` and fill from **Project Settings → API**:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Add the same two vars in **Vercel → Project → Settings → Environment Variables**.

## 3. Make yourself admin
1. Sign up on CriticAway (`/signup`).
2. In Supabase **SQL Editor**:

```sql
update public.profiles
set is_admin = true
where id = 'YOUR_USER_UUID';
-- or:
-- where display_name = 'YourName';
```

3. Refresh the site — you should see **Admin** in the header → `/admin/reviews`.

## 4. Flow check
1. Log in as a normal user → open a movie → submit Claps + review.
2. As admin → Approve.
3. Crowd Claps on that movie page update from the approved average.
