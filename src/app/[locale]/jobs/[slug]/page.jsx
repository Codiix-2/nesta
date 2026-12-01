import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { jobs } from "@/content/jobs";
import { getDictionary, localePath } from "@/i18n";
import { locales } from "@/i18n/config";
import { pick } from "@/lib/format";
import { findJob, jobSchema } from "@/lib/jobs";
import { buildMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return locales.flatMap((locale) => jobs.map((job) => ({ locale, slug: job.slug })));
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const job = findJob(slug);
  if (!job) return {};

  const base = await buildMetadata({
    locale,
    pageKey: "jobs",
    path: `/jobs/${slug}`,
    image: "/images/dishes/nesta-13.jpg",
  });

  // A vacancy needs its own title and description, not the overview's.
  return {
    ...base,
    title: `${pick(job.title, locale)} | NESTA`,
    description: pick(job.lead, locale).slice(0, 180),
    openGraph: { ...base.openGraph, title: `${pick(job.title, locale)} | NESTA` },
  };
}

function Bullets({ title, items, icon }) {
  return (
    <section>
      <h2 className="eyebrow flex items-center gap-2">
        <Icon name={icon} size={15} className="text-gold" />
        {title}
      </h2>
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li key={item} className="text-slate flex items-start gap-3 text-sm leading-relaxed">
            <Icon name="check" size={15} className="text-gold mt-1 shrink-0" strokeWidth={2} />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

/**
 * One vacancy, in full.
 *
 * The overview used to print every vacancy end to end, which meant a visitor
 * met a wall of bullet lists before knowing whether the job was even for them.
 * The overview now summarises and this page carries the detail, which is also
 * what lets the posting have its own title, description and shareable URL.
 */
export default async function JobDetailPage({ params }) {
  const { locale, slug } = await params;
  const job = findJob(slug);
  if (!job) notFound();

  const dict = await getDictionary(locale);
  const applyBody = dict.jobs.applyBody
    .replace("{email}", site.email)
    .replace("{phone}", site.phone.display);

  const facts = [
    { icon: "calendar", label: dict.jobs.startsTitle, value: pick(job.starts, locale) },
    { icon: "check", label: dict.jobs.contractTitle, value: pick(job.contract, locale) },
    { icon: "clock", label: dict.jobs.hoursTitle, value: pick(job.hours, locale) },
  ];

  return (
    <>
      <PageHero
        priority
        image="/images/dishes/nesta-13.jpg"
        eyebrow={dict.jobs.eyebrow}
        title={pick(job.title, locale)}
        lede={pick(job.lead, locale)}
      />

      <section className="section">
        <div className="shell shell-narrow">
          <Reveal>
            <Link href={localePath(locale, "/jobs")} className="link-gold">
              <Icon name="arrowRight" size={13} className="rotate-180" />
              {dict.jobs.backToJobs}
            </Link>
          </Reveal>

          <Reveal className="border-gold/40 mt-8 border-t pt-8">
            <dl className="grid gap-6 sm:grid-cols-3">
              {facts.map((fact) => (
                <div key={fact.label} className="flex items-start gap-3">
                  <Icon name={fact.icon} size={17} className="text-gold mt-0.5 shrink-0" />
                  <div>
                    <dt className="text-slate text-[0.625rem] font-bold tracking-[0.18em] uppercase">
                      {fact.label}
                    </dt>
                    <dd className="text-charcoal mt-1 text-sm">{fact.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </Reveal>

          <div className="mt-14 space-y-12">
            <Reveal>
              <Bullets title={dict.jobs.tasksTitle} items={pick(job.tasks, locale)} icon="plate" />
            </Reveal>
            <Reveal>
              <Bullets
                title={dict.jobs.profileTitle}
                items={pick(job.profile, locale)}
                icon="users"
              />
            </Reveal>
            <Reveal>
              <Bullets
                title={dict.jobs.offerTitle}
                items={pick(job.offer, locale)}
                icon="sparkle"
              />
            </Reveal>
          </div>

          <Reveal className="border-gold mt-16 border-t pt-10">
            <h2 className="display-md text-ink">{dict.jobs.applyTitle}</h2>
            <p className="text-slate mt-4 max-w-xl text-sm leading-relaxed">{applyBody}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent(
                  `${pick(job.title, locale)} - NESTA`,
                )}`}
                className="btn btn-gold"
              >
                <Icon name="mail" size={15} />
                {dict.jobs.applyCta}
              </a>
              <a href={site.phone.href} className="btn btn-outline">
                <Icon name="phone" size={15} />
                {site.phone.display}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger -- JSON-LD has no other delivery mechanism.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobSchema(job, locale, dict)) }}
      />
    </>
  );
}
