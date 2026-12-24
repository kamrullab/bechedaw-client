# Bechedaw.com

[Live marketplace](https://bechedaw-kamrullab.vercel.app) · [API repository](https://github.com/kamrullab/bechedaw-server)

Community resale marketplace for Bangladesh. Search the preview catalog by keyword, price, location and condition, or browse categories. The dashboard includes wishlist, inventory, application review, payment records and fulfillment controls when connected.

Run npm ci and npm run dev. Set API_URL=http://localhost:4000 in .env.local for local API development. Production defaults to the Vercel API. Deploy with vercel --prod.

Built with Next.js App Router, React, Tailwind, DaisyUI, Motion and Lucide. Sample imagery from Unsplash.

The public preview uses sample inventory. Read-only admin preview credentials are shared privately. Seller and buyer credentials are not provisioned. Auth, Stripe and Gemini require server configuration. See server README. Do not publish real credentials.

