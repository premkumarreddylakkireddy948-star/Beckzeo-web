import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function PrivacyPolicyPage() {
  useDocumentTitle(
    'Privacy Policy | BECKZEO',
    'Privacy Policy for the BECKZEO Phase I Brand Showcase website.',
  );

  return (
    <div className="bg-[#F5F0E8] pt-16 text-[#171717] sm:pt-20">
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#77736C] hover:text-[#171717]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return Home</span>
        </Link>

        <p className="mt-8 text-[11px] uppercase tracking-[0.3em] text-[#77736C]">Legal</p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl">PRIVACY POLICY</h1>
        <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[#77736C]">
          BECKZEO &mdash; Phase I Brand Showcase
        </p>

        <div className="mt-10 space-y-8 border-t border-[#171717]/15 pt-10 text-sm leading-relaxed text-[#77736C]">
          <section className="space-y-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-[#171717]">
              1. Scope of This Website
            </h2>
            <p>
              This website serves strictly as the Phase I brand preview and early-access showcase
              for BECKZEO. No online purchases, checkout transactions, or payment processing occur on
              this site.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-[#171717]">
              2. Information You Voluntarily Provide
            </h2>
            <p>
              If you submit your email address via our Early-Access waitlist or send an inquiry via
              our Contact form while a backend endpoint is connected, we collect only the details
              you submit (such as your name, email address, and message) solely to respond to your
              inquiry or notify you of our upcoming launch.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-[#171717]">
              3. Local Preview Storage
            </h2>
            <p>
              When the website is run without a live waitlist endpoint configured, early-access
              entries are stored only in your browser&apos;s local storage for demonstration and are
              never transmitted to third parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-[#171717]">
              4. Contact &amp; Data Requests
            </h2>
            <p>
              To request removal of any contact or early-access record once live services are
              enabled, please reach out via our{' '}
              <Link to="/contact" className="text-[#171717] underline underline-offset-4">
                Contact page
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

export function TermsPage() {
  useDocumentTitle(
    'Terms and Conditions | BECKZEO',
    'Terms and Conditions for using the BECKZEO Phase I Brand Showcase website.',
  );

  return (
    <div className="bg-[#F5F0E8] pt-16 text-[#171717] sm:pt-20">
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#77736C] hover:text-[#171717]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return Home</span>
        </Link>

        <p className="mt-8 text-[11px] uppercase tracking-[0.3em] text-[#77736C]">Legal</p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl">TERMS AND CONDITIONS</h1>
        <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[#77736C]">
          BECKZEO &mdash; Phase I Brand Showcase
        </p>

        <div className="mt-10 space-y-8 border-t border-[#171717]/15 pt-10 text-sm leading-relaxed text-[#77736C]">
          <section className="space-y-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-[#171717]">
              1. Informational Preview Only
            </h2>
            <p>
              All collection previews, lookbook photography, and brand descriptions presented on this
              Phase I website are for brand introduction and preview purposes only. They do not
              constitute an offer for sale, binding availability, or commercial pricing.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-[#171717]">
              2. Intellectual Property
            </h2>
            <p>
              The BECKZEO name, wordmark, monogram, editorial copy, and visual layouts belong to
              BECKZEO and may not be reproduced, redistributed, or used commercially without prior
              written consent.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-[#171717]">
              3. Collection &amp; Shipping Updates Prior to Launch
            </h2>
            <p>
              Silhouettes, styling, and shipping regions showcased during Phase I are subject to
              final confirmation ahead of the official BECKZEO launch.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

export function NotFoundPage() {
  useDocumentTitle('Page Not Found | BECKZEO');

  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center bg-[#F5F0E8] px-4 pt-16 text-center text-[#171717] sm:px-6 sm:pt-20">
      <p className="text-[11px] uppercase tracking-[0.32em] text-[#77736C]">404</p>
      <h1 className="mt-4 font-display text-4xl sm:text-5xl">PAGE NOT FOUND</h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-[#77736C]">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex min-h-[48px] items-center gap-2 bg-[#171717] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#F5F0E8] transition-colors hover:bg-[#77736C]"
      >
        Return to BECKZEO
      </Link>
    </div>
  );
}
