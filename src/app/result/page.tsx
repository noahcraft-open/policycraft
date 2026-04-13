import type { Metadata } from "next";
import ResultClient from "./ResultClient";

export const metadata: Metadata = {
  title: "Your Privacy Policy — PolicyCraft",
  description: "Your generated privacy policy is ready. Copy, download, or embed it on your website.",
  robots: { index: false, follow: false },
};

export default function ResultPage() {
  return <ResultClient />;
}
