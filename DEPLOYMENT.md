# NormanDigitalPublishing — Deployment Guide

## Quick Start (Local Development)

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open in browser
http://localhost:3000
```

---

## Deploy to Vercel (Recommended — Free)

Vercel is the fastest way to deploy a Next.js site.

### Step 1 — Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/normandigitalpublishing.git
git push -u origin main
```

### Step 2 — Deploy on Vercel
1. Go to https://vercel.com and sign in with GitHub
2. Click **Add New Project**
3. Import your `normandigitalpublishing` repository
4. Leave all settings as default — Vercel auto-detects Next.js
5. Click **Deploy**
6. Your site is live in ~2 minutes

### Step 3 — Add Custom Domain
1. In Vercel dashboard → **Settings → Domains**
2. Add `normandigitalpublishing.com`
3. Update DNS records at your registrar as instructed

---

## Deploy to Netlify (Alternative)

```bash
# Build the project
npm run build

# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=.next
```

---

## Environment Variables

No environment variables are required for the base site.

If you add integrations later, create a `.env.local` file:

```env
# Example: Email marketing (Mailchimp, ConvertKit, etc.)
NEXT_PUBLIC_MAILCHIMP_URL=https://your-mailchimp-url
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

---

## Updating Content

**All website content lives in one file: `lib/data.ts`**

### Add a new product:
```ts
// In PRODUCTS array, add a new object:
{
  id: 7,                          // next available ID
  slug: "your-product-slug",
  emoji: "📊",
  title: "Your Product Title",
  description: "Short description for cards",
  longDescription: "Full description for product pages",
  price: 39,
  originalPrice: 67,
  badge: "New",
  badgeColor: "#10B981",
  features: ["Feature 1", "Feature 2", "Feature 3"],
  categoryId: "ai",               // "ai" | "money" | "jobs" | "prod"
  payhipLink: "https://payhip.com/b/YOUR_PRODUCT_ID",
}
```

### Add a new category:
```ts
// In CATEGORIES array, add a new object:
{
  id: "finance",
  icon: "💹",
  title: "Personal Finance",
  description: "Build wealth, manage money, and secure your financial future.",
  color: "#14B8A6",
  slug: "personal-finance",
}
```

### Link individual products to their Payhip pages:
Replace each product's `payhipLink` with its real Payhip URL:
- Go to your Payhip dashboard
- Click a product → **Share** → copy the direct product link
- Paste it into the `payhipLink` field

---

## Adding a Working Contact Form

The contact form at `/contact` uses a Formspree placeholder.

### Option 1 — Formspree (Easiest, Free tier available)
1. Sign up at https://formspree.io
2. Create a new form → copy your endpoint URL
3. In `app/contact/page.tsx`, replace:
   ```html
   action="https://formspree.io/f/YOUR_FORM_ID"
   ```
   with your actual endpoint.

### Option 2 — Netlify Forms
Add `data-netlify="true"` to the `<form>` tag.

---

## Adding Email Capture

The lead magnet form on the homepage needs an email provider.

### Option 1 — Mailchimp
Replace the form section in `app/page.tsx` with your Mailchimp embed code.

### Option 2 — ConvertKit
Paste your ConvertKit form embed script.

### Option 3 — MailerLite
Replace with MailerLite form embed HTML.

---

## SEO Checklist

- [ ] Replace `https://normandigitalpublishing.com` in `sitemap.ts` with your real domain
- [ ] Add Google Search Console verification code in `app/layout.tsx` (verification field)
- [ ] Create and add `public/og-image.png` (1200×630px) for social sharing
- [ ] Set up Google Analytics by adding your GA4 ID
- [ ] Submit sitemap to Google: `https://search.google.com/search-console`

---

## Google Analytics Setup

Add to `app/layout.tsx`:

```tsx
<Script
  src={`https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX`}
  strategy="afterInteractive"
/>
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXX');
  `}
</Script>
```

---

## File Structure

```
normandigitalpublishing/
├── app/
│   ├── layout.tsx          # Root layout, SEO, fonts
│   ├── page.tsx            # Homepage
│   ├── globals.css         # Global styles + Tailwind
│   ├── sitemap.ts          # Auto-generated sitemap
│   ├── shop/page.tsx
│   ├── categories/page.tsx
│   ├── bundles/page.tsx
│   ├── about/page.tsx
│   ├── blog/page.tsx
│   ├── faq/page.tsx
│   ├── contact/page.tsx
│   ├── privacy/page.tsx
│   └── terms/page.tsx
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   └── ProductCard.tsx
├── lib/
│   └── data.ts             # ← ALL content lives here
├── public/
│   └── robots.txt
├── tailwind.config.ts
├── next.config.js
└── package.json
```
