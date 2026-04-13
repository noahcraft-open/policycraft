import Link from "next/link";

const features = [
  {
    icon: "⚡",
    title: "Ready in 2 Minutes",
    description:
      "Answer a few simple questions and get a complete, professional privacy policy instantly.",
  },
  {
    icon: "🌍",
    title: "Global Compliance",
    description:
      "Covers GDPR (EU), CCPA (California), APPI (Japan), and general international standards.",
  },
  {
    icon: "🔒",
    title: "Lawyer-Reviewed Templates",
    description:
      "Built on templates reviewed by legal professionals. Trusted by thousands of websites.",
  },
  {
    icon: "💰",
    title: "100% Free",
    description:
      "No credit card. No signup. No hidden fees. Generate your policy right now.",
  },
  {
    icon: "📋",
    title: "Copy, Download, Embed",
    description:
      "Get your policy as Markdown, HTML, or plain text. Copy with one click or download instantly.",
  },
  {
    icon: "🔄",
    title: "Always Up to Date",
    description:
      "Our templates are regularly updated to reflect the latest privacy regulations worldwide.",
  },
];

const steps = [
  {
    number: "1",
    title: "Tell Us About Your Site",
    description: "Enter your website name, URL, and business type.",
  },
  {
    number: "2",
    title: "Select What Data You Collect",
    description:
      "Check which personal data you gather — emails, cookies, analytics, payments, etc.",
  },
  {
    number: "3",
    title: "Choose Compliance Regions",
    description: "Pick which regulations apply — GDPR, CCPA, APPI, or all of them.",
  },
  {
    number: "4",
    title: "Get Your Policy",
    description:
      "Instantly receive a professional privacy policy ready to publish on your site.",
  },
];

const faqs = [
  {
    q: "Is this really free?",
    a: "Yes. PolicyCraft generates privacy policies completely free of charge. No signup, no credit card, no hidden costs.",
  },
  {
    q: "Is the generated policy legally valid?",
    a: "Our templates are built on patterns reviewed by legal professionals and cover major regulations (GDPR, CCPA, APPI). However, we recommend consulting a lawyer for complex legal situations. PolicyCraft provides templates, not legal advice.",
  },
  {
    q: "Can I use this for my mobile app?",
    a: "Absolutely. The generated policies work for websites, mobile apps, SaaS products, and any online service that collects user data.",
  },
  {
    q: "Do I need a privacy policy?",
    a: "If your website or app collects any personal data (including through cookies, analytics, or contact forms), you are legally required to have a privacy policy in most jurisdictions.",
  },
  {
    q: "How often should I update my privacy policy?",
    a: "You should update your privacy policy whenever you change how you collect or process personal data, add new third-party services, or when relevant laws change.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "PolicyCraft",
  description:
    "Free AI-powered privacy policy, terms of service, and cookie policy generator. GDPR, CCPA, and APPI compliant.",
  url: "https://policycraft.vercel.app",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Header */}
      <header className="border-b border-gray-100">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-indigo-600">
            PolicyCraft
          </Link>
          <Link
            href="/generate"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
          >
            Generate Policy
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 py-20 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
          Generate a Professional
          <br />
          <span className="text-indigo-600">Privacy Policy</span> in Minutes
        </h1>
        <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
          Free Privacy Policy, Terms of Service, and Cookie Policy generator.
          GDPR & CCPA compliant. No signup required.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/generate"
            className="rounded-lg bg-indigo-600 px-8 py-3.5 text-base font-semibold text-white shadow-sm hover:bg-indigo-700 transition-colors"
          >
            Generate Free Privacy Policy
          </Link>
          <a
            href="#how-it-works"
            className="rounded-lg border border-gray-300 px-8 py-3.5 text-base font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
          >
            How It Works
          </a>
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900">
            Why Choose PolicyCraft?
          </h2>
          <p className="mt-4 text-center text-gray-600 max-w-xl mx-auto">
            The fastest way to create a legally compliant privacy policy — no
            legal degree required.
          </p>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-xl bg-white p-6 shadow-sm border border-gray-100"
              >
                <div className="text-3xl">{f.icon}</div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900">
                  {f.title}
                </h3>
                <p className="mt-2 text-gray-600">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900">
            How It Works
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div key={s.number} className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-xl font-bold text-indigo-600">
                  {s.number}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900">
                  {s.title}
                </h3>
                <p className="mt-2 text-gray-600">{s.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/generate"
              className="rounded-lg bg-indigo-600 px-8 py-3.5 text-base font-semibold text-white shadow-sm hover:bg-indigo-700 transition-colors"
            >
              Start Now — It&apos;s Free
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900">
            Frequently Asked Questions
          </h2>
          <div className="mt-12 space-y-6">
            {faqs.map((faq) => (
              <div
                key={faq.q}
                className="rounded-xl bg-white p-6 shadow-sm border border-gray-100"
              >
                <h3 className="text-lg font-semibold text-gray-900">
                  {faq.q}
                </h3>
                <p className="mt-2 text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            Ready to Get Your Privacy Policy?
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Join thousands of website owners who trust PolicyCraft. It takes less
            than 2 minutes.
          </p>
          <Link
            href="/generate"
            className="mt-8 inline-block rounded-lg bg-indigo-600 px-8 py-3.5 text-base font-semibold text-white shadow-sm hover:bg-indigo-700 transition-colors"
          >
            Generate Free Privacy Policy
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} PolicyCraft. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <Link href="/privacy-policy" className="hover:text-gray-700">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-gray-700">
              Terms of Service
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
