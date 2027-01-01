![Bechedaw client](./docs/banner.svg)

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-111827?style=for-the-badge) ![React](https://img.shields.io/badge/React-087ea4?style=for-the-badge) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0369a1?style=for-the-badge) ![DaisyUI](https://img.shields.io/badge/DaisyUI-7c3aed?style=for-the-badge) ![Motion](https://img.shields.io/badge/Motion-b45309?style=for-the-badge)

**[Live marketplace](https://bechedaw-kamrullab.vercel.app)** · [Browse products](https://bechedaw-kamrullab.vercel.app/browse) · [Inventory API](https://bechedaw-api-kamrullab.vercel.app/api/listings) · [Server repository](https://github.com/kamrullab/bechedaw-server)

</div>

# Bechedaw Marketplace

Bechedaw connects people buying and selling pre-owned goods across Bangladesh. Search by neighborhood, compare prices in taka and check a seller’s reviews before ordering.

> [!IMPORTANT]
> **This is a demo site.** The catalog starts with 32 sample products in six categories. Checkout uses Stripe test mode. No real payments or deliveries take place. Use fictional details and test cards only.

[Demo login](#-demo-login) · [Try the assistant](https://bechedaw-kamrullab.vercel.app/browse) · [Marketplace terms](https://bechedaw-kamrullab.vercel.app/terms)

## 🛍️ A tour of the storefront

[![Bechedaw homepage with the yellow headphones banner and category shortcuts](docs/home.jpg)](https://bechedaw-kamrullab.vercel.app/)

| [Find a listing](https://bechedaw-kamrullab.vercel.app/browse) | [Inspect a product](https://bechedaw-kamrullab.vercel.app/listing/demo-1) |
| --- | --- |
| ![Expanded category, price, condition and location filters](docs/browse.jpg) | ![Product gallery, BDT price and verified seller panel](docs/detail.jpg) |
| Search by area, set a budget and sort by price, popularity or date. | Compare condition and location, view photos and copy the listing link. |

## 💬 Shopping help in English and বাংলা

![Assistant showing matching headphone listings with prices](docs/chat.jpg)

Open the floating robot and try **হ্যালো**, **Headphones under BDT 5,000** or **How do I sell?** Follow a product suggestion straight to its details. Gemini ranks matches from the approved catalog. Keyword mode keeps search available when AI is offline.

## ✨ More to explore

- **Discovery** · [Categories](https://bechedaw-kamrullab.vercel.app/categories) shows the latest eight listings. Product cards include wishlist controls and prices in taka.
- **Account access** · Responsive registration, password visibility controls and role-specific dashboards.
- **Orders** · Stripe test checkout, delivery tracking, PDF receipts and reviews after delivery.
- **Administration** · Seller approval, listing moderation, categories, refunds and analytics.
- **Search visibility** · Server-rendered listings, product metadata, social previews and a [dynamic sitemap](https://bechedaw-kamrullab.vercel.app/sitemap.xml).

<details>
<summary>Preview the admin dashboard</summary>

![Admin overview showing orders, inventory and marketplace activity](docs/admin.jpg)

</details>

## 🔑 Demo login

**[Sign in to the demo site](https://bechedaw-kamrullab.vercel.app/login)** with any of these public accounts.

| Role | Email | Password | Explore |
| --- | --- | --- | --- |
| Buyer | `demo-buyer@bechedaw.example` | `BechedawBuyer26` | Saved items, sample order and review |
| Seller | `demo-seller@bechedaw.example` | `BechedawSeller26` | Inventory, sales and feedback |
| Admin | `demo-admin@bechedaw.example` | `BechedawDemo26` | Users, categories and listings |

Each account opens its own read-only dashboard with sample records. Stay in the same tab and log out before switching roles. Changes and payments are disabled in this preview.

### Local accounts

[Sign in](https://bechedaw-kamrullab.vercel.app/login) · [Admin overview](https://bechedaw-kamrullab.vercel.app/dashboard/admin) · [Local sign-in](http://localhost:3000/login)

| Role | Demo email | What to try |
| --- | --- | --- |
| Admin | `admin@bechedaw.example` | Inspect inventory, seller applications, orders and transaction totals. |
| Seller | `seller@bechedaw.example` | Add a listing, track sales and update shipping. |
| Buyer | `user@bechedaw.example` | Save a listing, follow an order and review a delivered purchase. |

Local accounts are separate from the public demo. Public browsing and chat work without a login.

**Local admin password** is generated on first startup. Run `npm run local` in the server repository, then use this command in a second terminal in that same directory. Sign in on localhost with the admin email above and the printed password.

```sh
node -e "const accounts = JSON.parse(require('fs').readFileSync('.env.local-accounts','utf8')); console.log(accounts.find(a => a.role === 'admin').password)"
```

Keep the accounts file private. Local credentials belong to your local database.

## 🛠️ Run the storefront

Start the [API](https://github.com/kamrullab/bechedaw-server#-local-development) first. With Node.js 22 installed, run these commands in the client repository.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Next.js forwards local API requests to port 4000. Set `API_URL` in `.env.local` to change the backend. Use `npm run build` to check the production build and `vercel --prod` to deploy.

The interface uses Next.js App Router, React, Tailwind CSS, DaisyUI, Motion and Lucide. Sample images include Unsplash photos, DummyJSON product images and Project Gutenberg covers. See [catalog sources](public/catalog/sources.txt).
