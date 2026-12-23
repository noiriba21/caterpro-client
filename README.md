# CaterPro – Catering Service Management Platform

CaterPro connects customers with professional catering businesses. Customers explore fixed-price packages, request bookings for their events and pay **after the service is completed**. Catering managers run their packages, requests and events from a dashboard, and admins oversee the whole platform.

**Live site:** https://caterpro-client-ten.vercel.app
**Server repository:** https://github.com/noiriba21/caterpro-server

## Key features

- Three roles with separate dashboards: **Admin**, **Catering Manager**, **Customer** (role-based access on both frontend and backend)
- BetterAuth with MongoDB adapter, email/password and Google sign-in; JWT verified on the Express server
- Package browsing with **backend** search, category and price filters, sorting and pagination
- Booking flow with server-calculated totals (price per person x guests); prices cannot be changed from the browser
- Manager workflow: accept/reject requests, Confirmed → Preparation → In Progress → Completed
- **Pay After Service**: Stripe payment unlocks only for Completed bookings, is verified on the server, and duplicate payments are blocked
- MongoDB **aggregation pipelines** for dashboard analytics (monthly revenue, status distribution, bookings per manager, popular packages, awaiting payments)
- **CaterPro Assistant**: Gemini-powered chatbot that recommends packages using real database data
- Admin tools: managers, customers, packages, categories, bookings (flag/cancel), transactions
- Responsive design, loading skeletons, empty states, toasts and confirmation dialogs

## Tech stack

Next.js (App Router), Tailwind CSS, daisyUI, Framer Motion, BetterAuth, Express.js, MongoDB, Stripe, Gemini API

## npm packages (client)

next, react, react-dom, better-auth, mongodb, tailwindcss, daisyui, framer-motion, react-hot-toast, lucide-react, react-icons, recharts

## npm packages (server)

express, cors, dotenv, mongodb, jose, stripe

## Environment variables (client)

```
MONGODB_URI=
DB_NAME=
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=
NEXT_PUBLIC_API_URL=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
NEXT_PUBLIC_IMGBB_KEY=
```

## Run locally

```
npm install
npm run dev
```

## Notes

Reviews shown on the home page are sample data until customers submit their own.