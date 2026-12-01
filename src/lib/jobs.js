import { jobs } from "@/content/jobs";
import { pick } from "@/lib/format";
import { site } from "@/lib/site";

export const findJob = (slug) => jobs.find((job) => job.slug === slug);

/**
 * `JobPosting` structured data, so an open vacancy can surface in Google Jobs.
 *
 * Lives next to the data rather than in the page, because both the detail page
 * and the metadata need it and neither should own it.
 */
export function jobSchema(job, locale, dict) {
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: pick(job.title, locale),
    description: [
      pick(job.lead, locale),
      `${dict.jobs.tasksTitle}: ${pick(job.tasks, locale).join("; ")}`,
      `${dict.jobs.profileTitle}: ${pick(job.profile, locale).join("; ")}`,
      `${dict.jobs.offerTitle}: ${pick(job.offer, locale).join("; ")}`,
    ].join(" "),
    employmentType: "FULL_TIME",
    hiringOrganization: {
      "@type": "Organization",
      name: site.legalName,
      sameAs: site.url,
      logo: `${site.url}/images/brand/nesta-logo.png`,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.street,
        postalCode: site.address.postalCode,
        addressLocality: site.address.city,
        addressCountry: site.address.country,
      },
    },
    directApply: true,
    datePosted: job.postedAt,
    validThrough: job.validThrough,
  };
}
