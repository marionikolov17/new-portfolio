# 4. Server Actions and direct uploads

**Decision:** Pages read data on the server, and changes use Server Actions. Images
upload from the browser straight to Supabase Storage with a signed URL. There is
no JSON API.

**Why:** The admin area is the only client, so an API would be extra code to
secure and maintain. Images cannot reliably go through the server, because Server
Actions accept 1 MB by default and Vercel functions 4.5 MB.

**Alternatives:**

- **API routes for everything.** Useful with several clients. There is only one.
- **Raise the Server Action limit.** Still capped by Vercel.

**Cost:** Server Actions are public endpoints in practice, so each one must check
the admin session.

**Revisit if:** another client, such as a mobile app, needs the data. Add route
handlers on top of `src/features/blog/posts`.
