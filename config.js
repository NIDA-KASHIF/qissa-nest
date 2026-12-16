// Qissa Nest settings — fill these in once (see SETUP.md).
// Everything here is safe to be public: no secret keys go in this file.
window.QN_CONFIG = {
  // Supabase → Project Settings → API
  SUPABASE_URL: "https://gctthqbunvnquokzimwt.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_Sh4rVJ04AWMdhQIz1hP4zQ_8GUM8-06",

  // Paddle → Developer tools → Authentication → Client-side token
  PADDLE_ENV: "sandbox",            // change to "production" after Paddle approves you
  PADDLE_CLIENT_TOKEN: "test_8ca990065c064b33685e0439227",

  // Paddle → Catalog → Products → each price's id (pri_...)
  PLANS: [
    { id: "yearly",   name: "Yearly",   price: "$29.99/yr", note: "7-day free trial · about 8¢ a night", badge: "Best value", paddlePriceId: "pri_01m99wpd0g0p7skwwj4cyp3mwy" },
    { id: "monthly",  name: "Monthly",  price: "$4.99/mo",  note: "3-day free trial",                    badge: "",           paddlePriceId: "pri_01m99wkns9p02t13q5jfvjczy6" },
    { id: "lifetime", name: "Lifetime", price: "$59.99",    note: "One payment, every story forever",    badge: "",           paddlePriceId: "pri_01m99wrrbhe3nz9rbpy1ycb84p" }
  ],

  // Sign-in by a code typed into the app. Needed for iPhone, where an email link opens Safari, not the installed app.
  // First do step 7 in SETUP.md, then change this to true.
  EMAIL_CODE: false,

  // Shown for people who want to pay by bank transfer instead of card
  CONTACT_EMAIL: "nidakashif.freelancer@gmail.com",
  BRAND: "Qissa Nest",
  OWNER: "Digital Qalam"
};
