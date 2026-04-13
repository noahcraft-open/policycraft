"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { PolicyFormData } from "@/lib/types";
import { generatePrivacyPolicy } from "@/lib/generate-policy";
import { generateTermsOfService } from "@/lib/generate-terms";
import { generateCookiePolicy } from "@/lib/generate-cookie-policy";

type DocType = "privacy" | "terms" | "cookies";
type Format = "markdown" | "html" | "text";

const DOC_LABELS: Record<DocType, string> = {
  privacy: "Privacy Policy",
  terms: "Terms of Service",
  cookies: "Cookie Policy",
};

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
    .replace(/\n{2,}/g, "\n<br><br>\n");
}

function stripMarkdown(md: string): string {
  return md
    .replace(/^#{1,3} /gm, "")
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\*(.+?)\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/^- /gm, "  * ");
}

export default function ResultClient() {
  const router = useRouter();
  const [formData, setFormData] = useState<PolicyFormData | null>(null);
  const [docType, setDocType] = useState<DocType>("privacy");
  const [format, setFormat] = useState<Format>("markdown");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem("policycraft_data");
    if (!stored) {
      router.push("/generate");
      return;
    }
    setFormData(JSON.parse(stored));
  }, [router]);

  if (!formData) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-500">Generating your documents...</div>
      </div>
    );
  }

  const rawContent = (() => {
    switch (docType) {
      case "privacy":
        return generatePrivacyPolicy(formData);
      case "terms":
        return generateTermsOfService(formData);
      case "cookies":
        return generateCookiePolicy(formData);
    }
  })();

  const displayContent = (() => {
    switch (format) {
      case "markdown":
        return rawContent;
      case "html":
        return markdownToHtml(rawContent);
      case "text":
        return stripMarkdown(rawContent);
    }
  })();

  const handleCopy = async () => {
    await navigator.clipboard.writeText(displayContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const ext = format === "html" ? "html" : format === "text" ? "txt" : "md";
    const prefix = docType === "privacy" ? "privacy-policy" : docType === "terms" ? "terms-of-service" : "cookie-policy";
    const blob = new Blob([displayContent], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${prefix}.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadAll = () => {
    const docs = [
      { name: "privacy-policy.md", content: generatePrivacyPolicy(formData) },
      { name: "terms-of-service.md", content: generateTermsOfService(formData) },
      { name: "cookie-policy.md", content: generateCookiePolicy(formData) },
    ];
    docs.forEach(({ name, content }) => {
      const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = name;
      a.click();
      URL.revokeObjectURL(url);
    });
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
              Your Legal Documents Are Ready!
            </h1>
            <p className="mt-2 text-gray-600">
              We generated 3 documents for you: Privacy Policy, Terms of
              Service, and Cookie Policy.
            </p>
          </div>

          {/* Document type tabs */}
          <div className="flex gap-2 mb-6 border-b border-gray-200 pb-3">
            {(Object.entries(DOC_LABELS) as [DocType, string][]).map(
              ([key, label]) => (
                <button
                  key={key}
                  onClick={() => setDocType(key)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    docType === key
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {label}
                </button>
              )
            )}
          </div>

          {/* Format & actions bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex gap-2">
              {(["markdown", "html", "text"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFormat(f)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    format === f
                      ? "bg-gray-800 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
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
                {copied ? "Copied!" : "Copy"}
              </button>
              <button
                onClick={handleDownload}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Download
              </button>
              <button
                onClick={handleDownloadAll}
                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
              >
                Download All 3
              </button>
            </div>
          </div>

          {/* Document content */}
          <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
            <pre className="whitespace-pre-wrap text-sm text-gray-800 font-sans leading-relaxed">
              {displayContent}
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
                Generate new documents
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
            Disclaimer: This tool generates legal document templates for
            informational purposes. It does not constitute legal advice. Consult
            a qualified attorney for legal matters.
          </p>
        </div>
      </footer>
    </>
  );
}
