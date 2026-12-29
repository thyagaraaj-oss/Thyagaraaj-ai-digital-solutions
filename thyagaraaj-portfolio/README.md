# Thyagaraaj | AI & Digital Solutions

Production-ready international portfolio and freelance business website for **Thyagaraaj D.S.** (`AI Engineer | Full-Stack Developer | AI Agent Developer | Cloud & Data Solutions`).

Built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons** in a premium dark-navy / electric-blue / cyan theme.

---

## Key Features

- **Premium Blue Technology UI**: Dark navy (`#071426`), card surface (`#10233D`), electric blue (`#2563EB`), deep blue (`#1E40AF`), and cyan (`#06B6D4`) with glassmorphism and subtle particle network background.
- **Flexible Pricing & Quotation Policy**: Starter Website (from `$1,000 USD`), Full Website Development (from `$2,000 USD`), and Custom Quotation packages for AI Agents + Cloud + CRM, Cybersecurity, and Data Analytics. Includes an interactive package comparison table.
- **Interactive 50% / 30% / 20% Payment Calculator**: Dynamic milestone calculation with mutual exclusion between Starter and Full Website (unless explicitly treated as separate projects), custom approved quotation override, and USD / INR display toggle.
- **Transparent Milestone Roadmap**: Clear 50% Advance / 30% Demo Approval / 20% Final Delivery workflow with demo vs. production handover rules.
- **International Payment Methods**: Stripe, PayPal, Wise, Payoneer, Google Pay (GPay), and Paytm — with no fake checkout buttons. Collection stays disabled until merchant verification and quote approval.
- **Global Customer Project Requirements Form**: Single spacious form with customer info, project details, multiline requirements box, optional file attachment (≤ 5 MB), consent checkbox, client & server validation (`zod`), and real `/api/enquiries` delivery to `thyagaraaj124@gmail.com` via Resend and/or optional FastAPI + PostgreSQL backend.
- **Project Portfolio & Architecture Previews**: 6 honestly labeled prototypes/concept architectures with category filtering and an architecture modal.
- **SEO & International Readiness**: Open Graph metadata, `sitemap.xml`, `robots.txt`, security headers, responsive mobile-first layout.

---

## Quick Start (Local Development)

```bash
cd E:\thyagaraaj-portfolio
npm install
copy .env.example .env.local
# Fill in RESEND_API_KEY (or BACKEND_API_URL) in .env.local to activate enquiry delivery
npm run dev
```

Open `http://localhost:3000`.

### Build & Typecheck

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

---

## Environment Variables (`.env.local` / Vercel)

Never commit `.env.local` or real secrets to GitHub. See [`.env.example`](.env.example) for every variable.

---

## Deploying to GitHub & Vercel

1. **Push to GitHub** (`https://github.com/thyagaraaj-oss`):
   ```bash
   cd E:\thyagaraaj-portfolio
   git init
   git add .
   git commit -m "Initial commit: Thyagaraaj | AI & Digital Solutions portfolio"
   git branch -M main
   git remote add origin https://github.com/thyagaraaj-oss/thyagaraaj-portfolio.git
   git push -u origin main
   ```
2. **Deploy on Vercel**:
   - Import the GitHub repository in [Vercel](https://vercel.com).
   - Add the environment variables from `.env.example` under **Project Settings → Environment Variables**.
   - Click **Deploy**.
