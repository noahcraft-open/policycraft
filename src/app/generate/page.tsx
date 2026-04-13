import type { Metadata } from "next";
import Link from "next/link";
import WizardForm from "@/components/WizardForm";

export const metadata: Metadata = {
  title: "Generate Your Privacy Policy — PolicyCraft",
  description:
    "Answer a few questions and get a professional, GDPR & CCPA compliant privacy policy for free. No signup required.",
};

export default function GeneratePage() {
  return (
    <>
      <header className="border-b border-gray-100">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-indigo-600">
            PolicyCraft
          </Link>
        </div>
      </header>
      <main className="flex-1 py-12 px-4">
        <WizardForm />
      </main>
    </>
  );
}
