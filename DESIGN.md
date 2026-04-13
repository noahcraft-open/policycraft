# PolicyCraft — AI Privacy Policy Generator

## Product Overview
Free AI-powered privacy policy, terms of service, and cookie policy generator.
Target: indie hackers, small businesses, bloggers worldwide.

## Pages
1. `/` — Landing page (SEO-optimized, hero + features + CTA)
2. `/generate` — Multi-step wizard form
3. `/result` — Generated policy with copy/download options
4. `/privacy-policy` — Our own privacy policy (dogfooding)
5. `/terms` — Our own terms of service

## Tech Stack
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS v4
- No database needed for MVP (client-side generation)
- AI: Template-based generation (no API key needed for MVP)

## MVP Scope (Phase 1 — No AI API)
Generate policies using smart templates with variable substitution.
This means: NO external API dependency, NO cost per generation, instant results.

## Form Fields (Wizard Steps)
### Step 1: Basic Info
- Website/App name
- Website URL
- Business type (Individual / Company)
- Country of operation

### Step 2: Data Collection
- What data do you collect? (checkboxes: email, name, phone, address, payment info, cookies, analytics, location)
- Do you use cookies? (Y/N)
- Do you use analytics? (Google Analytics, etc.)

### Step 3: Third-Party Services
- Payment processors (Stripe, PayPal, etc.)
- Analytics (Google Analytics, Plausible, etc.)
- Advertising (Google Ads, Facebook Pixel, etc.)
- Email marketing (Mailchimp, etc.)

### Step 4: Compliance
- Target regions (checkboxes: EU/GDPR, California/CCPA, Japan/APPI, Global)
- Contact email for privacy inquiries

## Output
- Formatted privacy policy in Markdown
- Copy to clipboard button
- Download as .md / .html / .txt
- "Powered by PolicyCraft" watermark on free tier

## Monetization (Phase 2 — after traffic)
- Free: Basic policy with watermark
- $19 one-time: Remove watermark, multiple policies, all compliance regions
- Google AdSense sidebar ads

## SEO Strategy
- Target keywords: "free privacy policy generator", "privacy policy template", "GDPR privacy policy generator"
- SSR landing page with rich structured data
- Blog posts (future): "Do I need a privacy policy?", "GDPR compliance checklist"
