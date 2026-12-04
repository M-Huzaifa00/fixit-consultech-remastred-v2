import type { Metadata } from "next";
import CareersPage from "@/components/careers/CareersPage";
import { HIRING_ORG, ROLES, roleDescription } from "@/content/careers";

export const metadata: Metadata = {
  title: "Careers at FixIT Consul-Tech | Join Our Growing Team",
  description: "Grow your career with a team of accounting, bookkeeping, tax and finance professionals.",
};

/* One JobPosting per open role. datePosted, employmentType and baseSalary are left out on purpose
   until the client confirms them (see the placeholders on the page). */
const jobPostings = ROLES.map((r) => ({
  "@context": "https://schema.org",
  "@type": "JobPosting",
  title: r.title,
  description: roleDescription(r),
  hiringOrganization: { "@type": "Organization", name: HIRING_ORG.name },
  jobLocation: {
    "@type": "Place",
    address: {
      "@type": "PostalAddress",
      streetAddress: HIRING_ORG.address.street,
      addressLocality: HIRING_ORG.address.locality,
      addressRegion: HIRING_ORG.address.region,
      postalCode: HIRING_ORG.address.postalCode,
      addressCountry: HIRING_ORG.address.country,
    },
  },
}));

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        // Escaped so no value can close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostings).replace(/</g, "\\u003c") }}
      />
      <CareersPage />
    </>
  );
}
