"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { PolicyFormData } from "@/lib/types";
import { generatePrivacyPolicy } from "@/lib/generate-policy";

function markdownToHtml(md: string): string {
  return md
    .replace(/^# (.+)$/gm, "<h1>$1</h1>")
    .replace(/^## (.+)$/gm, "<h2>$1</h2>")
    .replace(/^### (.+)$/gm, "<h3>$1</h3>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/^- (.+)$/gm, "<li>$1</li>")
    .replace(/(<li>.*<\/li>\n?)+/g, (match) => `<ul>${match}</ul>`)
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/^---$/gm, "<hr>")
    .replace(/\n{2,}/g, "\n<br><br>\n")
    .replace(/\n/g, "\n");
}

export default function ResultClient() {
  const router = useRouter();
  const [policy, setPolicy] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const [format, setFormat] = useState<"markdown" | "html" | "text">(
    "markdown"
  );

  useEffect(() => {
    const stored = sessionStorage.getItem("policycraft_data");
    if (!stored) {
      router.push("/generate");
      return;
    }
    const data: PolicyFormData = JSON.parse(stored);
    setPolicy(generatePrivacyPolicy(data));
  }, [router]);

  if (!policy) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-500">Generating your policy...</div>
      </div>
    );
  }

  const getContent = (): string => {
    switch (format) {
      case "markdown":
        return policy;
      case "html":
        return markdownToHtml(policy);
      case "text":
        return policy
          .replace(/^#{1,3} /gm, "")
          .replace(/\*\*(.+?)\*\*/g, "$1")
          .replace(/\*(.+?)\*/g, "$1")
          .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
          .replace(/^- /gm, "  * ");
      default:
        return policy;
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(getContent());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const ext = format === "html" ? "html" : format === "text" ? "txt" : "md";
    const blob = new Blob([getContent()], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `privacy-policy.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <header className="border-b border-gray-100">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-indigo-600">
            PolicyCraft
          </Link>
          <Link
            href="/generate"
            className="text-sm text-gray-600 hover:text-gray-900"
          >
            Generate Another
          </Link>
        </div>
      </header>

      <main className="flex-1 py-12 px-4">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
              <svg
                className="w-8 h-8 text-green-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-900">
              Your Privacy Policy is Ready!
            </h1>
            <p className="mt-2 text-gray-600">
              Copy it, download it, or embed it on your website.
            </p>
          </div>

          {/* Action bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex gap-2">
              {(["markdown", "html", "text"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFormat(f)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    format === f
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {f === "markdown"
                    ? "Markdown"
                    : f === "html"
                    ? "HTML"
                    : "Plain Text"}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleCopy}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                {copied ? "Copied!" : "Copy to Clipboard"}
              </button>
              <button
                onClick={handleDownload}
                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
              >
                Download
              </button>
            </div>
          </div>

          {/* Policy content */}
          <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
            <pre className="whitespace-pre-wrap text-sm text-gray-800 font-sans leading-relaxed">
              {getContent()}
            </pre>
          </div>

          {/* Bottom CTA */}
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              Need to make changes?{" "}
              <Link
                href="/generate"
                className="text-indigo-600 hover:text-indigo-700 font-medium"
              >
                Generate a new policy
              </Link>
            </p>
          </div>
        </div>
      </main>

      <footer className="border-t border-gray-100 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} PolicyCraft. All rights reserved.
          </p>
          <p className="text-xs text-gray-400">
            Disclaimer: This tool generates privacy policy templates for
            informational purposes. It does not constitute legal advice. Consult
            a qualified attorney for legal matters.
          </p>
        </div>
      </footer>
    </>
  );
}
