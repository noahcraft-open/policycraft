"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  PolicyFormData,
  defaultFormData,
  DATA_TYPES,
  PAYMENT_PROCESSORS,
  ANALYTICS_PROVIDERS,
  ADVERTISING_SERVICES,
  EMAIL_MARKETING_SERVICES,
  COMPLIANCE_REGIONS,
  COUNTRIES,
} from "@/lib/types";

const STEP_TITLES = [
  "Basic Information",
  "Data Collection",
  "Third-Party Services",
  "Compliance Regions",
];

function Checkbox({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <label className="flex items-start gap-3 cursor-pointer group">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
      />
      <div>
        <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
          {label}
        </span>
        {description && (
          <p className="text-xs text-gray-500">{description}</p>
        )}
      </div>
    </label>
  );
}

function toggleItem(arr: string[], item: string): string[] {
  return arr.includes(item) ? arr.filter((i) => i !== item) : [...arr, item];
}

function Step1({
  data,
  update,
}: {
  data: PolicyFormData;
  update: (d: Partial<PolicyFormData>) => void;
}) {
  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Website / App Name *
        </label>
        <input
          type="text"
          value={data.websiteName}
          onChange={(e) => update({ websiteName: e.target.value })}
          placeholder="e.g. My Cool App"
          className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Website URL *
        </label>
        <input
          type="url"
          value={data.websiteUrl}
          onChange={(e) => update({ websiteUrl: e.target.value })}
          placeholder="https://example.com"
          className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Business Type *
        </label>
        <select
          value={data.businessType}
          onChange={(e) =>
            update({
              businessType: e.target.value as "individual" | "company",
            })
          }
          className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
        >
          <option value="individual">Individual / Sole Proprietor</option>
          <option value="company">Company / Organization</option>
        </select>
      </div>
      {data.businessType === "company" && (
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Company Name
          </label>
          <input
            type="text"
            value={data.companyName}
            onChange={(e) => update({ companyName: e.target.value })}
            placeholder="e.g. Acme Inc."
            className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
          />
        </div>
      )}
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Country of Operation *
        </label>
        <select
          value={data.country}
          onChange={(e) => update({ country: e.target.value })}
          className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
        >
          <option value="">Select a country...</option>
          {COUNTRIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Contact Email for Privacy Inquiries *
        </label>
        <input
          type="email"
          value={data.contactEmail}
          onChange={(e) => update({ contactEmail: e.target.value })}
          placeholder="privacy@example.com"
          className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
        />
      </div>
    </div>
  );
}

function Step2({
  data,
  update,
}: {
  data: PolicyFormData;
  update: (d: Partial<PolicyFormData>) => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-gray-700 mb-3">
          What personal data do you collect? *
        </p>
        <div className="space-y-3">
          {DATA_TYPES.map((dt) => (
            <Checkbox
              key={dt.id}
              checked={data.dataCollected.includes(dt.id)}
              onChange={() =>
                update({
                  dataCollected: toggleItem(data.dataCollected, dt.id),
                })
              }
              label={dt.label}
            />
          ))}
        </div>
      </div>
      <div className="space-y-3">
        <Checkbox
          checked={data.usesCookies}
          onChange={(v) => update({ usesCookies: v })}
          label="My website uses cookies"
          description="Including session cookies, preference cookies, or third-party cookies"
        />
        <Checkbox
          checked={data.usesAnalytics}
          onChange={(v) => update({ usesAnalytics: v })}
          label="My website uses analytics tracking"
          description="Google Analytics, Plausible, Mixpanel, or similar"
        />
      </div>
    </div>
  );
}

function Step3({
  data,
  update,
}: {
  data: PolicyFormData;
  update: (d: Partial<PolicyFormData>) => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-gray-700 mb-3">
          Payment Processors
        </p>
        <div className="space-y-2">
          {PAYMENT_PROCESSORS.map((p) => (
            <Checkbox
              key={p}
              checked={data.paymentProcessors.includes(p)}
              onChange={() =>
                update({
                  paymentProcessors: toggleItem(data.paymentProcessors, p),
                })
              }
              label={p}
            />
          ))}
        </div>
      </div>
      <div>
        <p className="text-sm font-medium text-gray-700 mb-3">
          Analytics Providers
        </p>
        <div className="space-y-2">
          {ANALYTICS_PROVIDERS.map((p) => (
            <Checkbox
              key={p}
              checked={data.analyticsProviders.includes(p)}
              onChange={() =>
                update({
                  analyticsProviders: toggleItem(data.analyticsProviders, p),
                })
              }
              label={p}
            />
          ))}
        </div>
      </div>
      <div>
        <p className="text-sm font-medium text-gray-700 mb-3">
          Advertising Services
        </p>
        <div className="space-y-2">
          {ADVERTISING_SERVICES.map((p) => (
            <Checkbox
              key={p}
              checked={data.advertisingServices.includes(p)}
              onChange={() =>
                update({
                  advertisingServices: toggleItem(data.advertisingServices, p),
                })
              }
              label={p}
            />
          ))}
        </div>
      </div>
      <div>
        <p className="text-sm font-medium text-gray-700 mb-3">
          Email Marketing Services
        </p>
        <div className="space-y-2">
          {EMAIL_MARKETING_SERVICES.map((p) => (
            <Checkbox
              key={p}
              checked={data.emailMarketingServices.includes(p)}
              onChange={() =>
                update({
                  emailMarketingServices: toggleItem(
                    data.emailMarketingServices,
                    p
                  ),
                })
              }
              label={p}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function Step4({
  data,
  update,
}: {
  data: PolicyFormData;
  update: (d: Partial<PolicyFormData>) => void;
}) {
  return (
    <div className="space-y-4">
      <p className="text-sm font-medium text-gray-700 mb-3">
        Which regions do you need to comply with? *
      </p>
      <div className="space-y-3">
        {COMPLIANCE_REGIONS.map((r) => (
          <Checkbox
            key={r.id}
            checked={data.complianceRegions.includes(r.id)}
            onChange={() =>
              update({
                complianceRegions: toggleItem(data.complianceRegions, r.id),
              })
            }
            label={r.label}
            description={r.description}
          />
        ))}
      </div>
      <p className="text-xs text-gray-500 mt-4">
        Not sure? Select all that apply. It&apos;s better to be over-compliant
        than under-compliant.
      </p>
    </div>
  );
}

export default function WizardForm() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<PolicyFormData>(defaultFormData);

  const update = (partial: Partial<PolicyFormData>) => {
    setData((prev) => ({ ...prev, ...partial }));
  };

  const canProceed = (): boolean => {
    switch (step) {
      case 0:
        return !!(
          data.websiteName &&
          data.websiteUrl &&
          data.country &&
          data.contactEmail
        );
      case 1:
        return data.dataCollected.length > 0;
      case 2:
        return true; // optional step
      case 3:
        return data.complianceRegions.length > 0;
      default:
        return false;
    }
  };

  const handleGenerate = () => {
    // Store form data in sessionStorage and navigate to result page
    sessionStorage.setItem("policycraft_data", JSON.stringify(data));
    router.push("/result");
  };

  const stepComponents = [
    <Step1 key={0} data={data} update={update} />,
    <Step2 key={1} data={data} update={update} />,
    <Step3 key={2} data={data} update={update} />,
    <Step4 key={3} data={data} update={update} />,
  ];

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Progress bar */}
      <div className="mb-8">
        <div className="flex justify-between mb-2">
          {STEP_TITLES.map((title, i) => (
            <span
              key={title}
              className={`text-xs font-medium ${
                i <= step ? "text-indigo-600" : "text-gray-400"
              }`}
            >
              {title}
            </span>
          ))}
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-indigo-600 rounded-full transition-all duration-300"
            style={{ width: `${((step + 1) / STEP_TITLES.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Step title */}
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Step {step + 1}: {STEP_TITLES[step]}
      </h2>

      {/* Step content */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        {stepComponents[step]}
      </div>

      {/* Navigation */}
      <div className="mt-6 flex justify-between">
        <button
          onClick={() => setStep((s) => s - 1)}
          disabled={step === 0}
          className="rounded-lg border border-gray-300 px-6 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Back
        </button>
        {step < STEP_TITLES.length - 1 ? (
          <button
            onClick={() => setStep((s) => s + 1)}
            disabled={!canProceed()}
            className="rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-indigo-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Next
          </button>
        ) : (
          <button
            onClick={handleGenerate}
            disabled={!canProceed()}
            className="rounded-lg bg-green-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-green-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Generate My Privacy Policy
          </button>
        )}
      </div>
    </div>
  );
}
