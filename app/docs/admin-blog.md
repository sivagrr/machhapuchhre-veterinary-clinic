# Admin blog setup

The public blog is open to everyone. Only one administrator can sign in at `/login` and write posts at `/admin`. There is no public registration or staff account.

## Run locally

1. In `D:\IT\machhapuchre veterinary clinic\app`, choose a private password with at least 14 characters. Run:

   ```powershell
   node scripts/create-admin-credentials.mjs "your-private-password"
   ```

2. Create `.env.local` in the `app` directory. Copy `.env.example`, set `ADMIN_EMAIL` to your own email, and paste the generated `ADMIN_PASSWORD_HASH` and `AUTH_SECRET`. Do not commit `.env.local` or share the password.

3. Restart the development server with `npm.cmd run dev`. Sign in at `http://localhost:3000/login`.

4. Open `/admin` to write a post. **Save draft** keeps it private. **Publish post** makes it visible on `/blog` and its own URL. Expand a saved post to edit it, replace or remove its cover image, return it to draft, or delete it. Deletion requires ticking the confirmation box.

Cover images can be PNG, JPG, or WebP files up to 4 MB. Uploaded files are stored in `app/data/blog-images/` and removed when replaced or when the post is deleted.

Posts are stored in `app/data/blog-posts.json` on this computer and are ignored by Git. The three existing guides remain in the site source. A deployment on Cloudflare Workers needs a persistent store, such as D1, before admin publishing can work there; Workers cannot write to this local JSON file.
