# Qissa Nest — setup guide

How it works: parent answers questions → chooses a plan → pays by card (Paddle) → Paddle tells Supabase → parent signs in with an email link → stories open.

```
index.html (quiz + plans) ──Paddle checkout──► Paddle ──webhook──► Supabase (subscriptions)
app.html (sign in + stories) ◄────────── checks has_access() ◄────────┘
```

Files:

| File | What it is |
| --- | --- |
| `index.html` | Onboarding quiz, plan choice, Paddle checkout |
| `app.html` | Sign-in, story library, player, dua, quiz, streak |
| `config.js` | The only file you edit for keys and prices |
| `stories/stories.js` | Story content — add Night 2, 3… here |
| `terms.html`, `privacy.html`, `refunds.html` | Pages Paddle asks for (templates — review them, not legal advice) |
| `supabase/schema.sql` | Database tables and access rules |
| `supabase/functions/paddle-webhook/index.ts` | Gives access when payment succeeds |

Open `app.html?demo=1` (or any page before config is filled) to try the app in demo mode.

---

## 1. GitHub Pages (10 min)

1. Create a new public repo, e.g. `qissa-nest`.
2. Upload every file in this folder (keep the `stories` and `supabase` folders).
3. Repo → Settings → Pages → Source: *Deploy from a branch* → `main` / root → Save.
4. Your site: `https://YOUR-USERNAME.github.io/qissa-nest/`

Tip: Paddle approves faster with your own domain (e.g. `qissanest.com`). GitHub Pages supports a custom domain under Settings → Pages.

## 2. Supabase (15 min, free tier)

1. supabase.com → New project.
2. SQL Editor → paste `supabase/schema.sql` → Run.
3. Authentication → URL Configuration → **Site URL** = your site URL, and add `https://YOUR-SITE/app.html` to **Redirect URLs**.
4. Authentication → Providers → Email: keep it on (magic link).
5. Project Settings → API → copy **Project URL** and **anon public key** into `config.js`.

## 3. Paddle (approval takes a few days)

1. Sign up at paddle.com with your real name/Digital Qalam details (same name as Payoneer and Meezan).
2. Payouts: choose **Payoneer** (USD).
3. Your site must be live with pricing, Terms, Privacy and Refund pages before approval — they are included.
4. Start in **Sandbox** (sandbox-vendors.paddle.com) to test:
   - Catalog → create product "Qissa Nest" with 3 prices: $4.99/month (3-day trial), $29.99/year (7-day trial), $59.99 one-time.
   - Copy each price id (`pri_…`) into `config.js` → `PLANS`.
   - Developer tools → Authentication → create a **client-side token** → `config.js` → `PADDLE_CLIENT_TOKEN`.
   - Checkout settings → add your website domain to approved domains.
5. Test card in sandbox: `4242 4242 4242 4242`, any future date, any CVC.
6. When approved: repeat the products in the live dashboard, change `PADDLE_ENV` to `"production"` and use the live token and price ids.

## 4. Webhook (connects payment → access)

1. Supabase → Edge Functions → create function `paddle-webhook`, paste `supabase/functions/paddle-webhook/index.ts`, and turn **off** "Verify JWT".
   (Or with the CLI: `supabase functions deploy paddle-webhook --no-verify-jwt`.)
2. Paddle → Developer tools → Notifications → New destination:
   - URL: `https://YOUR-PROJECT.supabase.co/functions/v1/paddle-webhook`
   - Events: `subscription.created`, `subscription.updated`, `subscription.canceled`, `transaction.completed`
   - Copy the **secret key**.
3. Supabase → Edge Functions → Secrets: add
   `PADDLE_WEBHOOK_SECRET`, `PRICE_MONTHLY`, `PRICE_YEARLY`, `PRICE_LIFETIME`.

Test: buy in sandbox → Supabase → Table editor → `subscriptions` shows a row → open `app.html`, sign in with that email → stories open.

## 5. Bank transfer customers (IBAN / Payoneer)

Send them your Payoneer receiving account or IBAN details by email. When the money arrives, give access in Supabase → SQL Editor:

```sql
insert into public.subscriptions (email, plan, status, source, current_period_end)
values ('parent@example.com', 'yearly', 'active', 'manual', now() + interval '1 year');
```

For lifetime use `'lifetime'` and `null` for the date. They sign in at `app.html` with that email.

## 6. Adding stories

Copy the Night 1 object in `stories/stories.js`, change `night`, `title`, `parts`, `dua` and `quiz`, commit. It appears in everyone's library at once.


## 7. The installable app, and sign-in on iPhone

The site installs from the browser (`manifest.webmanifest`, `sw.js`, `assets/install.js`) and opens offline. A member's plan is checked again at least every 7 days.

On an iPhone, the sign-in link in the email opens Safari, and Safari does not share its sign-in with the installed app. A code typed into the app solves this:

1. Supabase → Authentication → Emails → **Magic Link** template.
2. Add this line to the email: `<p>Your code: <strong>{{ .Token }}</strong></p>` and save. Do the same in the **Confirm signup** template, which new members get.
3. In `config.js`, change `EMAIL_CODE: false` to `EMAIL_CODE: true`.

After replacing a narration file under the same name, raise the number in `AUDIO` in `sw.js`.
