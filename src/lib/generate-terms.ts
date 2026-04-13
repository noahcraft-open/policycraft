import { PolicyFormData } from "./types";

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

export function generateTermsOfService(data: PolicyFormData): string {
  const entity = entityName(data);
  const date = today();
  const sections: string[] = [];

  sections.push(`# Terms of Service for ${data.websiteName}\n`);
  sections.push(`**Last updated:** ${date}\n`);

  sections.push(`## 1. Agreement to Terms

By accessing or using ${data.websiteName} ("the Service"), available at [${data.websiteUrl}](${data.websiteUrl}), you agree to be bound by these Terms of Service ("Terms"). If you do not agree with any part of these Terms, you may not access the Service.

These Terms apply to all visitors, users, and others who access or use the Service.`);

  sections.push(`## 2. Description of Service

${data.websiteName} is operated by ${entity}. The Service provides its features and functionality "as is" and "as available" without warranty of any kind.`);

  sections.push(`## 3. User Accounts

If you create an account with us, you are responsible for maintaining the confidentiality of your account and password, and for restricting access to your computer. You agree to accept responsibility for all activities that occur under your account.

You must provide accurate, complete, and current information when creating an account. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account.`);

  sections.push(`## 4. Intellectual Property

The Service and its original content, features, and functionality are owned by ${entity} and are protected by international copyright, trademark, patent, trade secret, and other intellectual property laws.

You may not reproduce, distribute, modify, create derivative works of, publicly display, publicly perform, republish, download, store, or transmit any of the material on our Service without prior written consent, except as permitted by these Terms.`);

  sections.push(`## 5. User Content

If you post, upload, or otherwise make available any content through the Service ("User Content"), you retain ownership of your User Content. However, by making User Content available, you grant us a non-exclusive, worldwide, royalty-free license to use, reproduce, modify, and display your User Content solely for the purpose of operating and providing the Service.

You represent and warrant that you own or have the necessary rights to post your User Content and that it does not violate any third party's rights.`);

  sections.push(`## 6. Prohibited Uses

You agree not to use the Service:

- In any way that violates any applicable law or regulation
- To transmit any advertising or promotional material without our prior written consent
- To impersonate or attempt to impersonate ${entity}, an employee, another user, or any other person or entity
- To engage in any conduct that restricts or inhibits anyone's use or enjoyment of the Service
- To introduce any viruses, trojan horses, worms, or other malicious or technologically harmful material
- To attempt to gain unauthorized access to any part of the Service, other accounts, or any server, computer, or database connected to the Service`);

  if (data.paymentProcessors.length > 0) {
    sections.push(`## 7. Payments and Billing

Certain features of the Service may require payment. You agree to provide accurate and complete billing information. All payments are processed securely through our third-party payment processor(s): ${data.paymentProcessors.join(", ")}.

All fees are non-refundable unless otherwise stated or required by applicable law. We reserve the right to change our pricing at any time, with reasonable notice provided to existing subscribers.`);
  }

  const limitationSection = data.paymentProcessors.length > 0 ? 8 : 7;

  sections.push(`## ${limitationSection}. Limitation of Liability

To the maximum extent permitted by applicable law, ${entity} shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, use, goodwill, or other intangible losses, resulting from:

- Your access to or use of (or inability to access or use) the Service
- Any conduct or content of any third party on the Service
- Any content obtained from the Service
- Unauthorized access, use, or alteration of your transmissions or content`);

  sections.push(`## ${limitationSection + 1}. Disclaimer of Warranties

The Service is provided on an "AS IS" and "AS AVAILABLE" basis. ${entity} makes no warranties, expressed or implied, and hereby disclaims all warranties including, without limitation, implied warranties of merchantability, fitness for a particular purpose, and non-infringement.

We do not warrant that the Service will function uninterrupted, secure, or available at any particular time or location, or that any defects or errors will be corrected.`);

  sections.push(`## ${limitationSection + 2}. Termination

We may terminate or suspend your access to the Service immediately, without prior notice or liability, for any reason, including if you breach these Terms.

Upon termination, your right to use the Service will immediately cease. All provisions of these Terms which by their nature should survive termination shall survive.`);

  if (data.complianceRegions.includes("gdpr")) {
    sections.push(`## ${limitationSection + 3}. Governing Law

These Terms shall be governed by and construed in accordance with the laws of ${data.country || "the applicable jurisdiction"}, without regard to its conflict of law provisions. For users in the European Union, nothing in these Terms affects your rights under mandatory consumer protection legislation in your country of residence.`);
  } else {
    sections.push(`## ${limitationSection + 3}. Governing Law

These Terms shall be governed by and construed in accordance with the laws of ${data.country || "the applicable jurisdiction"}, without regard to its conflict of law provisions.`);
  }

  sections.push(`## ${limitationSection + 4}. Changes to Terms

We reserve the right to modify or replace these Terms at any time. If a revision is material, we will try to provide at least 30 days' notice prior to any new terms taking effect.

By continuing to access or use our Service after revisions become effective, you agree to be bound by the revised Terms.`);

  sections.push(`## ${limitationSection + 5}. Contact Us

If you have any questions about these Terms, please contact us:

- **Email:** [${data.contactEmail}](mailto:${data.contactEmail})
- **Website:** [${data.websiteUrl}](${data.websiteUrl})`);

  sections.push(`---

*These terms of service were generated by [PolicyCraft](https://policycraft.vercel.app) on ${date}.*`);

  return sections.join("\n\n");
}
