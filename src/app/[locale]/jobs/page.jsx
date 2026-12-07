import Link from "next/link";
import Framed from "@/components/Framed";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { SectionHeading } from "@/components/Section";
import { jobs } from "@/content/jobs";
import { getDictionary, localePath } from "@/i18n";
import { pick } from "@/lib/format";
import { buildMetadata } from "@/lib/metadata";
import { hasOpenJobs } from "@/lib/nav";
import { site } from "@/lib/site";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return buildMetadata({
    locale,
    pageKey: "jobs",
    path: "/jobs",
    image: "/images/dishes/nesta-13.jpg",
  });
}

/**
 * One vacancy, summarised.
 *
 * Enough to decide whether to read on: the title, when it starts, the contract,
 * and the opening paragraph. The bullet lists live on the vacancy's own page.
 */
function VacancyCard({ job, locale, dict }) {
  const facts = [
    { icon: "calendar", value: pick(job.starts, locale) },
    { icon: "check", value: pick(job.contract, locale) },
    { icon: "clock", value: pick(job.hours, locale) },
  ];

  return (
    <article className="border-gold/40 border-t pt-8">
      <h3 className="display-md text-ink">{pick(job.title, locale)}</h3>

      <ul className="mt-5 flex flex-wrap gap-x-7 gap-y-2">
        {facts.map((fact) => (
          <li key={fact.value} className="text-slate flex items-center gap-2 text-sm">
            <Icon name={fact.icon} size={15} className="text-gold shrink-0" />
            {fact.value}
          </li>
        ))}
      </ul>

      <p className="text-slate mt-6 max-w-2xl text-[0.9375rem] leading-relaxed">
        {pick(job.lead, locale)}
      </p>

      <Link href={localePath(locale, `/jobs/${job.slug}`)} className="btn btn-gold mt-8">
        {dict.jobs.viewVacancy}
        <Icon name="arrowRight" size={15} />
      </Link>
    </article>
  );
}

export default async function JobsPage({ params }) {
  // No vacancy means no page: the nav entry and the sitemap entry are gone at
  // the same moment, so this only catches a bookmark or an old external link.
  if (!hasOpenJobs()) notFound();

  const { locale } = await params;
  const dict = await getDictionary(locale);

  return (
    <>
      <PageHero
        priority
        image="/images/dishes/nesta-13.jpg"
        eyebrow={dict.jobs.eyebrow}
        title={dict.jobs.title}
        lede={dict.jobs.intro}
      />

      <section className="section">
        <div className="shell shell-narrow">
          <SectionHeading eyebrow={dict.jobs.eyebrow} title={dict.jobs.openTitle} as="h2" />

          <div className="mt-12 space-y-12">
            {jobs.map((job) => (
              <Reveal key={job.id}>
                <VacancyCard job={job} locale={locale} dict={dict} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why here. On bone rather than ink: a black slab at the foot of a
          short page made the whole thing feel heavier than the job. */}
      <section className="section bg-bone">
        <div className="shell grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <SectionHeading eyebrow={dict.jobs.eyebrow} title={dict.jobs.aboutTitle} as="h2" />
            <ul className="mt-7 space-y-3">
              {dict.jobs.perks.map((perk) => (
                <li
                  key={perk}
                  className="text-charcoal flex items-start gap-3 text-sm leading-relaxed"
                >
                  <Icon
                    name="check"
                    size={16}
                    className="text-gold mt-0.5 shrink-0"
                    strokeWidth={2}
                  />
                  {perk}
                </li>
              ))}
            </ul>

            <p className="text-slate mt-8 text-sm leading-relaxed">
              {dict.jobs.applyBody
                .replace("{email}", site.email)
                .replace("{phone}", site.phone.display)}
            </p>
          </div>

          <Reveal>
            <Framed src="/images/brand/griet-kayes.jpg" alt="Griet & Kayes" aspect="aspect-[4/3]" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
