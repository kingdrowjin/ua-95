# 🛠️ UA-95 Admin + Database — Setup (free, ~10 min)

The site works right now **without** any of this (it falls back to built-in content).
Do these steps when you want the **admin panel**, **contact inbox** and **blog** live.

---

## 1. Create a free Supabase project
1. Go to **https://supabase.com** → sign in → **New project**
2. Pick a name (e.g. `ua-95`), set a database password, choose a region, **Create**
3. Wait ~2 min for it to spin up

## 2. Create the database (one paste)
1. In your project: left sidebar → **SQL Editor** → **New query**
2. Open the file **`supabase/schema.sql`** from this project, copy everything, paste it in
3. Click **Run**. ✅ This creates all tables, security rules, and demo content.

## 3. Connect the website to Supabase
1. In Supabase: **Project Settings → API**
2. Copy the **Project URL** and the **anon public** key
3. In this project folder, copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
4. Open `.env` and paste your values:
   ```
   VITE_SUPABASE_URL=https://xxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGci...your-anon-key...
   ```
5. Restart the dev server:
   ```bash
   npm run dev
   ```

## 4. Create your admin login
1. In Supabase: **Authentication → Users → Add user**
2. Enter **your email + a password** → **Create user**
   *(Tip: Authentication → Providers → Email → turn OFF "Enable sign-ups" so nobody else can register.)*
3. Go to **http://localhost:5173/admin** → log in. 🎉

---

## What you can do in the admin
| Section | Controls |
|---------|----------|
| **Dashboard** | Counts + quick actions |
| **Services** | Add/edit/delete services (groups: `home`, `enterprise`, `data`) |
| **Team** | Team members (name, role, photo) |
| **Testimonials** | Client quotes |
| **Stats** | The big animated numbers |
| **Jobs** | Career openings (toggle Active to show/hide) |
| **Blog** | Write posts — toggle **Published** to make them live at `/blog` |
| **Messages** | Every contact-form submission lands here 📨 |

Edit anything → it updates on the live site immediately (public pages read from the DB).

## Going live
- Deploy to **Netlify / Vercel / Cloudflare Pages** (build `npm run build`, publish `dist`).
- Add the same two env vars (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) in the host's
  environment-variables settings.
- The anon key is **safe to expose** in the frontend — Row-Level-Security on the database
  is what protects your data (public can only read published content + submit messages;
  only your logged-in admin can edit).

## (Optional) Email alerts for new messages
Messages are stored in the DB. To also get an email when someone writes in, add a
Supabase **Database Webhook** (or Edge Function) on the `messages` table → send to a
service like Resend. Ask and I'll wire it up.
