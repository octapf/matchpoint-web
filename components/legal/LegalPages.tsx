import Link from "next/link";
import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import {
  deleteAccountContent,
  privacyContent,
  type LegalSection,
  type Locale,
} from "@/lib/legal/content";
import {
  CONTACT_EMAIL,
  DATA_CONTROLLER,
  DELETE_ACCOUNT_PATH,
  PRIVACY_PATH,
  SITE_URL,
} from "@/lib/site";

const linkClass =
  "text-mp-yellow underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mp-yellow";

const buttonClass =
  "inline-flex min-h-11 items-center rounded-full bg-mp-yellow px-4 font-semibold text-mp-bg transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mp-yellow";

const secondaryButtonClass =
  "inline-flex min-h-11 items-center rounded-full border border-mp-border px-4 font-semibold text-mp-text transition-colors hover:bg-mp-surface-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mp-yellow";

export function privacyMetadata(locale: Locale): Metadata {
  const t = privacyContent[locale];
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: {
      canonical: PRIVACY_PATH[locale],
      languages: { es: PRIVACY_PATH.es, en: PRIVACY_PATH.en },
    },
  };
}

export function deleteAccountMetadata(locale: Locale): Metadata {
  const t = deleteAccountContent[locale];
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: {
      canonical: DELETE_ACCOUNT_PATH[locale],
      languages: { es: DELETE_ACCOUNT_PATH.es, en: DELETE_ACCOUNT_PATH.en },
    },
  };
}

function Section({ section }: { section: LegalSection }) {
  const List = section.ordered ? "ol" : "ul";
  // Los párrafos que terminan en «:» introducen la lista; el resto va después.
  const before = section.paragraphs?.filter((p) => p.endsWith(":")) ?? [];
  const after = section.paragraphs?.filter((p) => !p.endsWith(":")) ?? [];
  return (
    <section className="space-y-2">
      <h2 className="text-base font-semibold text-mp-text">{section.title}</h2>
      {before.map((p) => (
        <p key={p}>{p}</p>
      ))}
      {section.items ? (
        <List className={`space-y-1.5 pl-5 ${section.ordered ? "list-decimal" : "list-disc"}`}>
          {section.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </List>
      ) : null}
      {after.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </section>
  );
}

function Shell({
  locale,
  title,
  children,
}: {
  locale: Locale;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-mp-bg">
      <SiteHeader variant="detail" title={title} />
      <main
        id="main-content"
        lang={locale}
        className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6 lg:max-w-[42rem] lg:px-8"
        tabIndex={-1}
      >
        <div className="space-y-6 text-sm leading-relaxed text-mp-text-secondary">{children}</div>
      </main>
      <SiteFooter />
    </div>
  );
}

function Contact({
  title,
  websiteLabel,
  emailLabel,
}: {
  title: string;
  websiteLabel: string;
  emailLabel: string;
}) {
  return (
    <section>
      <h2 className="mb-2 text-base font-semibold text-mp-text">{title}</h2>
      <p>
        {DATA_CONTROLLER}
        <br />
        {websiteLabel} <a className={linkClass} href={SITE_URL}>{SITE_URL}</a>
        <br />
        {emailLabel} <a className={linkClass} href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>
    </section>
  );
}

export function PrivacyPage({ locale }: { locale: Locale }) {
  const t = privacyContent[locale];
  return (
    <Shell locale={locale} title={t.title}>
      <p className="flex flex-wrap items-center justify-between gap-2 text-mp-text-muted">
        <span>{t.lastUpdated}</span>
        <Link className={linkClass} href={t.otherLanguage.href} hrefLang={locale === "es" ? "en" : "es"}>
          {t.otherLanguage.label}
        </Link>
      </p>
      <p className="text-mp-text">{t.intro}</p>
      {t.sections.map((s) => (
        <Section key={s.title} section={s} />
      ))}
      <p>
        <strong className="text-mp-text">{t.policyUrl}</strong>
      </p>
      <Contact title={t.contactTitle} websiteLabel={t.websiteLabel} emailLabel={t.emailLabel} />
      <p>
        <Link className={secondaryButtonClass} href={DELETE_ACCOUNT_PATH[locale]}>
          {t.deleteAccountCta}
        </Link>
      </p>
    </Shell>
  );
}

export function DeleteAccountPage({ locale }: { locale: Locale }) {
  const t = deleteAccountContent[locale];
  return (
    <Shell locale={locale} title={t.title}>
      <p className="flex flex-wrap items-center justify-between gap-2 text-mp-text-muted">
        <span>{t.lastUpdated}</span>
        <Link className={linkClass} href={t.otherLanguage.href} hrefLang={locale === "es" ? "en" : "es"}>
          {t.otherLanguage.label}
        </Link>
      </p>
      <p className="text-mp-text">{t.intro}</p>
      <p>{t.quickActionText}</p>
      <div className="flex flex-wrap gap-3">
        <a
          className={buttonClass}
          href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(t.emailSubject)}`}
        >
          {t.emailCta}
        </a>
        <Link className={secondaryButtonClass} href={PRIVACY_PATH[locale]}>
          {t.privacyCta}
        </Link>
      </div>
      {t.sections.map((s) => (
        <Section key={s.title} section={s} />
      ))}
      <Contact title={t.contactTitle} websiteLabel={t.websiteLabel} emailLabel={t.emailLabel} />
    </Shell>
  );
}
