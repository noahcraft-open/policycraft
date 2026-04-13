export interface PolicyFormData {
  // Step 1: Basic Info
  websiteName: string;
  websiteUrl: string;
  businessType: "individual" | "company";
  companyName: string;
  country: string;
  contactEmail: string;

  // Step 2: Data Collection
  dataCollected: string[];
  usesCookies: boolean;
  usesAnalytics: boolean;

  // Step 3: Third-Party Services
  paymentProcessors: string[];
  analyticsProviders: string[];
  advertisingServices: string[];
  emailMarketingServices: string[];

  // Step 4: Compliance
  complianceRegions: string[];
}

export const defaultFormData: PolicyFormData = {
  websiteName: "",
  websiteUrl: "",
  businessType: "individual",
  companyName: "",
  country: "",
  contactEmail: "",
  dataCollected: [],
  usesCookies: false,
  usesAnalytics: false,
  paymentProcessors: [],
  analyticsProviders: [],
  advertisingServices: [],
  emailMarketingServices: [],
  complianceRegions: [],
};

export const DATA_TYPES = [
  { id: "name", label: "Full Name" },
  { id: "email", label: "Email Address" },
  { id: "phone", label: "Phone Number" },
  { id: "address", label: "Mailing Address" },
  { id: "payment", label: "Payment Information (credit card, etc.)" },
  { id: "location", label: "Location / IP Address" },
  { id: "device", label: "Device Information (browser, OS)" },
  { id: "usage", label: "Usage Data (pages visited, clicks)" },
  { id: "social", label: "Social Media Profiles" },
  { id: "dob", label: "Date of Birth" },
];

export const PAYMENT_PROCESSORS = [
  "Stripe",
  "PayPal",
  "Square",
  "Shopify Payments",
  "Other",
];

export const ANALYTICS_PROVIDERS = [
  "Google Analytics",
  "Plausible",
  "Fathom",
  "Mixpanel",
  "Hotjar",
  "Other",
];

export const ADVERTISING_SERVICES = [
  "Google Ads",
  "Facebook Pixel",
  "Twitter Ads",
  "LinkedIn Ads",
  "Other",
];

export const EMAIL_MARKETING_SERVICES = [
  "Mailchimp",
  "ConvertKit",
  "Sendgrid",
  "Brevo (Sendinblue)",
  "Other",
];

export const COMPLIANCE_REGIONS = [
  {
    id: "gdpr",
    label: "GDPR (European Union)",
    description: "General Data Protection Regulation — required if you have EU visitors",
  },
  {
    id: "ccpa",
    label: "CCPA (California, USA)",
    description:
      "California Consumer Privacy Act — required if you have California residents as users",
  },
  {
    id: "appi",
    label: "APPI (Japan)",
    description:
      "Act on the Protection of Personal Information — required for services targeting Japan",
  },
  {
    id: "pipeda",
    label: "PIPEDA (Canada)",
    description:
      "Personal Information Protection and Electronic Documents Act",
  },
];

export const COUNTRIES = [
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
  "France",
  "Japan",
  "India",
  "Brazil",
  "Netherlands",
  "Singapore",
  "South Korea",
  "Other",
];
