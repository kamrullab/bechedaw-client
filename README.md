# Bechedaw.com

[Live marketplace](https://bechedaw-kamrullab.vercel.app) · [Server repository](https://github.com/kamrullab/bechedaw-server)

Browse second-hand products across Bangladesh, compare prices, save favorites and review delivered purchases. Sellers apply for verification, manage listings and handle shipments. Administrators review applications, moderate products, manage categories and handle refund requests. Dashboards provide notifications, monthly analytics and printable order receipts.

## Development

Use Node 22 and npm ci. Start the API with npm run local in the server directory, then run npm run dev here. Open http://localhost:3000. Development requests go to port 4000. Override API_URL when using a different backend. Use npm run build to verify the production build. Deploy with vercel --prod.

Built with Next.js App Router, React, Tailwind CSS, DaisyUI, Motion and Lucide. Sample imagery from Unsplash.

## Evaluation

The server seeds admin@bechedaw.example, seller@bechedaw.example and user@bechedaw.example. Passwords are generated in the ignored server/.env.local-accounts for local development and server/.env.accounts for configured Atlas deployments. Credentials are shared privately.

Without Atlas the public site shows a read-only preview with a separate admin login. Test checkout requires Stripe test credentials and a webhook. Gemini recommendations require a server API key. See the API README for setup.

Download receipts from order history. Search the seller directory by application status and review pending requests from Applications.
