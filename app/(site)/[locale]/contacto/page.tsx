import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { dictionaries } from "@/content/dictionaries";
import { site } from "@/content/site";
import { isLocale, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = dictionaries[locale];
  return pageMetadata({
    locale,
    path: "/contacto",
    title: dict.nav.contact,
    description: dict.contact.lead,
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = dictionaries[locale];
  const c = dict.contact;

  return (
    <>
      <section className="shell pt-36 md:pt-44">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="eyebrow">{c.eyebrow}</p>
            <h1 className="mt-6 font-display text-[clamp(46px,7.6vw,116px)] leading-[0.92]">
              {c.title}
            </h1>
          </div>
          <p className="max-w-md text-[16px] leading-[1.75] text-ink/60 lg:pb-3">{c.lead}</p>
        </div>
      </section>

      <section className="shell grid gap-14 pb-[clamp(80px,10vw,140px)] pt-14 md:pt-20 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
        <div>
          <p className="eyebrow">{c.detailsTitle}</p>
          <dl className="mt-7 divide-y divide-line border-y border-line">
            <div className="py-4">
              <dt className="eyebrow">{c.emailLabel}</dt>
              <dd className="mt-1.5 text-[15px]">
                <a href={`mailto:${site.email}`} className="transition-colors hover:text-clay">
                  {site.email}
                </a>
              </dd>
            </div>
            <div className="py-4">
              <dt className="eyebrow">{c.phoneLabel}</dt>
              <dd className="mt-1.5 text-[15px]">
                <a href={`tel:${site.phoneHref}`} className="transition-colors hover:text-clay">
                  {site.phone}
                </a>
              </dd>
            </div>
            <div className="py-4">
              <dt className="eyebrow">{c.addressLabel}</dt>
              <dd className="mt-1.5 text-[15px] leading-relaxed">
                {site.address}
                <br />
                {site.city}
              </dd>
            </div>
            <div className="py-4">
              <dt className="eyebrow">{c.hoursLabel}</dt>
              <dd className="mt-1.5 text-[15px]">{site.hours}</dd>
            </div>
          </dl>

          <p className="mt-7 max-w-sm text-[13.5px] leading-[1.75] text-ink/55">{c.note}</p>

          <div className="mt-12">
            {c.faq.map((item) => (
              <details key={item.q} className="group border-t border-line py-5 last:border-b">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-[21px] leading-snug [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span className="relative h-3.5 w-3.5 shrink-0" aria-hidden="true">
                    <span className="absolute left-0 top-1/2 h-px w-3.5 -translate-y-1/2 bg-ink" />
                    <span className="absolute left-1/2 top-0 h-3.5 w-px -translate-x-1/2 bg-ink transition-all duration-300 group-open:rotate-90 group-open:opacity-0" />
                  </span>
                </summary>
                <p className="mt-3 max-w-lg text-[14px] leading-[1.75] text-ink/60">{item.a}</p>
              </details>
            ))}
          </div>
        </div>

        <div className="h-fit border border-line bg-paper p-6 md:p-10">
          <ContactForm dict={dict} />
        </div>
      </section>
    </>
  );
}
