![Bechedaw.com client](./docs/banner.svg)

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-111827?style=for-the-badge) ![React](https://img.shields.io/badge/React-087ea4?style=for-the-badge) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0369a1?style=for-the-badge) ![DaisyUI](https://img.shields.io/badge/DaisyUI-7c3aed?style=for-the-badge) ![Motion](https://img.shields.io/badge/Motion-b45309?style=for-the-badge)

**[Live marketplace](https://bechedaw-kamrullab.vercel.app)** · [Browse products](https://bechedaw-kamrullab.vercel.app/browse) · [Inventory API](https://bechedaw-api-kamrullab.vercel.app/api/listings) · [Server repository](https://github.com/kamrullab/bechedaw-server)

</div>

# Bechedaw.com Marketplace

Bechedaw connects people buying and selling pre-owned goods across Bangladesh. Search by neighborhood, compare prices in taka and check a seller’s reviews before ordering.

## 🛍️ Explore the marketplace

| Start here | What you can do |
| --- | --- |
| [Browse listings](https://bechedaw-kamrullab.vercel.app/browse) | Filter by price, condition, category or location. Sort by price, date or views. |
| [Buyer dashboard](https://bechedaw-kamrullab.vercel.app/dashboard/user) | Save products, follow orders, download PDF receipts and review delivered purchases. |
| [Seller dashboard](https://bechedaw-kamrullab.vercel.app/dashboard/seller) | Submit listings for approval, manage inventory and track shipments and revenue. |
| [Admin dashboard](https://bechedaw-kamrullab.vercel.app/dashboard/admin) | Review applications, moderate listings, manage categories and handle refunds. |

## 💬 Try Bechedaw Assistant

Open the chat button and try **“ঢাকায় ৪০০০ টাকার মধ্যে হেডফোন চাই”** or **“How do I become a seller?”** Gemini selects matches from the approved catalog. Product cards link straight to the listings.

## 🛠️ Run the storefront

Start the [API](https://github.com/kamrullab/bechedaw-server#-local-development) first. With Node.js 22 installed, run these commands in the client repository.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Next.js forwards local API requests to port 4000. Set `API_URL` in `.env.local` to change the backend. Use `npm run build` to check the production build and `vercel --prod` to deploy.

The interface uses Next.js App Router, React, Tailwind CSS, DaisyUI, Motion and Lucide. Sample photos come from Unsplash.

## 🧪 Evaluation accounts

| Role | Email |
| --- | --- |
| 🟢 Buyer | `user@bechedaw.example` |
| 🔵 Seller | `seller@bechedaw.example` |
| 🟣 Admin | `admin@bechedaw.example` |

[Sign in](https://bechedaw-kamrullab.vercel.app/login) with the password provided privately. The server generates credentials in `.env.local-accounts` for local development and `.env.accounts` for Atlas.

> [!IMPORTANT]
> Checkout runs in Stripe’s sandbox. Use test cards and sample documents only.

