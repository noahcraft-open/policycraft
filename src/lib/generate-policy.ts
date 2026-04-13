import { PolicyFormData, DATA_TYPES } from "./types";

function today(): string {
  return new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function entityName(data: PolicyFormData): string {
  if (data.businessType === "company" && data.companyName) {
    return data.companyName;
  }
  return `the operator of ${data.websiteName}`;
}

function dataTypeLabels(ids: string[]): string[] {
  return ids.map(
    (id) => DATA_TYPES.find((dt) => dt.id === id)?.label ?? id
  );
}

function bulletList(items: string[]): string {
  return items.map((item) => `- ${item}`).join("\n");
}

export function generatePrivacyPolicy(data: PolicyFormData): string {
  const entity = entityName(data);
  const collected = dataTypeLabels(data.dataCollected);
  const date = today();

  const sections: string[] = [];

  // Title
  sections.push(`# Privacy Policy for ${data.websiteName}\n`);
  sections.push(`**Last updated:** ${date}\n`);

  // Introduction
  sections.push(`## 1. Introduction

Welcome to ${data.websiteName} ("we," "us," or "our"). ${entity} is committed to protecting your personal information and your right to privacy. This Privacy Policy explains what information we collect, how we use it, and what rights you have in relation to it.

This policy applies to all information collected through our website ([${data.websiteUrl}](${data.websiteUrl})) and any related services, sales, marketing, or events (collectively, the "Services").

**Please read this privacy policy carefully.** By using our Services, you agree to the collection and use of information in accordance with this policy.`);

  // Information We Collect
  sections.push(`## 2. Information We Collect

We collect the following types of personal information:

${bulletList(collected)}`);

  if (data.usesCookies) {
    sections.push(`We also collect information automatically through cookies and similar tracking technologies. See the "Cookies" section below for more details.`);
  }

  if (data.usesAnalytics) {
    sections.push(`Additionally, we collect usage data through analytics services, which may include pages visited, time spent on pages, referring URLs, and other interaction data.`);
  }

  // How We Use Your Information
  sections.push(`## 3. How We Use Your Information

We use the information we collect for the following purposes:

- To provide and maintain our Services
- To notify you about changes to our Services
- To provide customer support
- To gather analysis or valuable information so that we can improve our Services
- To monitor the usage of our Services
- To detect, prevent, and address technical issues`);

  if (data.paymentProcessors.length > 0) {
    sections.push(`- To process payments and transactions`);
  }

  if (data.emailMarketingServices.length > 0) {
    sections.push(`- To send you marketing and promotional communications (with your consent where required by law)`);
  }

  // Third-Party Services
  const thirdParties: string[] = [
    ...data.paymentProcessors,
    ...data.analyticsProviders,
    ...data.advertisingServices,
    ...data.emailMarketingServices,
  ];

  if (thirdParties.length > 0) {
    sections.push(`## 4. Third-Party Services

We use the following third-party service providers to help us operate our Services:

${bulletList(thirdParties)}

These third parties have access to your personal information only to perform specific tasks on our behalf and are obligated not to disclose or use it for any other purpose. Each of these services has its own privacy policy governing how they handle your data.`);
  }

  // Cookies
  if (data.usesCookies) {
    sections.push(`## ${thirdParties.length > 0 ? "5" : "4"}. Cookies and Tracking Technologies

We use cookies and similar tracking technologies to track activity on our Services and hold certain information.

Cookies are files with a small amount of data that are sent to your browser from a website and stored on your device. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.

**Types of cookies we use:**

- **Essential cookies:** Required for the operation of our website
- **Preference cookies:** Used to remember your preferences and settings
- **Analytics cookies:** Used to track how you use our website${data.advertisingServices.length > 0 ? "\n- **Advertising cookies:** Used to serve you relevant advertisements" : ""}

You can manage your cookie preferences through your browser settings. Note that disabling certain cookies may affect the functionality of our Services.`);
  }

  // Data Retention
  const nextSection = (() => {
    let n = 4;
    if (thirdParties.length > 0) n++;
    if (data.usesCookies) n++;
    return n;
  })();

  sections.push(`## ${nextSection}. Data Retention

We will retain your personal information only for as long as is necessary for the purposes set out in this Privacy Policy. We will retain and use your information to the extent necessary to comply with our legal obligations, resolve disputes, and enforce our policies.`);

  // Data Security
  sections.push(`## ${nextSection + 1}. Data Security

The security of your personal information is important to us. We use commercially acceptable means to protect your personal data, but remember that no method of transmission over the Internet or method of electronic storage is 100% secure.`);

  // GDPR Section
  if (data.complianceRegions.includes("gdpr")) {
    sections.push(`## ${nextSection + 2}. Your Rights Under GDPR (European Economic Area)

If you are a resident of the European Economic Area (EEA), you have certain data protection rights under the General Data Protection Regulation (GDPR):

- **Right of access** — You have the right to request copies of your personal data.
- **Right to rectification** — You have the right to request that we correct any information you believe is inaccurate.
- **Right to erasure** — You have the right to request that we erase your personal data, under certain conditions.
- **Right to restrict processing** — You have the right to request that we restrict the processing of your personal data, under certain conditions.
- **Right to data portability** — You have the right to request that we transfer the data we have collected to another organization, or directly to you, under certain conditions.
- **Right to object** — You have the right to object to our processing of your personal data, under certain conditions.

To exercise any of these rights, please contact us at [${data.contactEmail}](mailto:${data.contactEmail}). We will respond to your request within 30 days.

**Legal basis for processing (GDPR):** We process your personal data based on one or more of the following legal bases: your consent, the performance of a contract, compliance with a legal obligation, or our legitimate interests.`);
  }

  // CCPA Section
  if (data.complianceRegions.includes("ccpa")) {
    const sectionNum = data.complianceRegions.includes("gdpr")
      ? nextSection + 3
      : nextSection + 2;
    sections.push(`## ${sectionNum}. Your Rights Under CCPA (California)

If you are a California resident, you have the following rights under the California Consumer Privacy Act (CCPA):

- **Right to know** — You have the right to know what personal information we collect, use, disclose, and sell.
- **Right to delete** — You have the right to request that we delete your personal information, subject to certain exceptions.
- **Right to opt-out** — You have the right to opt out of the sale of your personal information. **We do not sell your personal information.**
- **Right to non-discrimination** — We will not discriminate against you for exercising any of your CCPA rights.

To exercise any of these rights, please contact us at [${data.contactEmail}](mailto:${data.contactEmail}). We will verify your identity before processing your request and respond within 45 days.`);
  }

  // APPI Section
  if (data.complianceRegions.includes("appi")) {
    let sectionNum = nextSection + 2;
    if (data.complianceRegions.includes("gdpr")) sectionNum++;
    if (data.complianceRegions.includes("ccpa")) sectionNum++;
    sections.push(`## ${sectionNum}. Your Rights Under APPI (Japan)

If you are a resident of Japan, you have rights under the Act on the Protection of Personal Information (APPI):

- **Right to disclosure** — You may request disclosure of your personal information that we hold.
- **Right to correction** — You may request correction, addition, or deletion of your personal information if it is inaccurate.
- **Right to cessation** — You may request that we cease using or providing your personal information to third parties under certain circumstances.

To exercise these rights, please contact us at [${data.contactEmail}](mailto:${data.contactEmail}).`);
  }

  // PIPEDA Section
  if (data.complianceRegions.includes("pipeda")) {
    let sectionNum = nextSection + 2;
    if (data.complianceRegions.includes("gdpr")) sectionNum++;
    if (data.complianceRegions.includes("ccpa")) sectionNum++;
    if (data.complianceRegions.includes("appi")) sectionNum++;
    sections.push(`## ${sectionNum}. Your Rights Under PIPEDA (Canada)

If you are a Canadian resident, you have rights under the Personal Information Protection and Electronic Documents Act (PIPEDA):

- **Right to access** — You may request access to your personal information held by us.
- **Right to challenge accuracy** — You may challenge the accuracy and completeness of your personal information and have it amended as appropriate.
- **Right to withdraw consent** — You may withdraw your consent to the collection, use, or disclosure of your personal information at any time, subject to legal or contractual restrictions.

To exercise these rights, please contact us at [${data.contactEmail}](mailto:${data.contactEmail}).`);
  }

  // Children's Privacy
  sections.push(`## Children's Privacy

Our Services are not intended for use by children under the age of 13 (or 16 in the EEA). We do not knowingly collect personal information from children. If we become aware that we have collected personal data from a child without verification of parental consent, we will take steps to remove that information.`);

  // Changes to This Policy
  sections.push(`## Changes to This Privacy Policy

We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.

We encourage you to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.`);

  // Contact
  sections.push(`## Contact Us

If you have any questions about this Privacy Policy, please contact us:

- **Email:** [${data.contactEmail}](mailto:${data.contactEmail})
- **Website:** [${data.websiteUrl}](${data.websiteUrl})`);

  // Footer
  sections.push(`---

*This privacy policy was generated by [PolicyCraft](https://policycraft.vercel.app) on ${date}.*`);

  return sections.join("\n\n");
}
