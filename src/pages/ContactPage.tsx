import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  Package,
  Send,
  AlertTriangle,
} from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { InstagramAction } from '../components/InstagramAction';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import {
  submitContactMessage,
  validateContactForm,
  type ContactPayload,
  type ContactResult,
} from '../services/forms';

export function ContactPage() {
  useDocumentTitle(
    'Contact | BECKZEO',
    'Connect with BECKZEO (@beckzeo_com) for brand inquiries and Phase I showcase questions.',
  );

  const [form, setForm] = useState<ContactPayload>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactPayload, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<ContactResult | null>(null);

  const displayEmail = BRAND_CONFIG.contactEmail || BRAND_CONFIG.contactEmailPlaceholder;
  const isPlaceholderEmail = !BRAND_CONFIG.contactEmail;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitResult(null);

    const validationErrors = validateContactForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    const result = await submitContactMessage(form);
    setSubmitting(false);
    setSubmitResult(result);

    if (result.delivered) {
      setForm({ name: '', email: '', message: '' });
    }
  };

  return (
    <div className="bg-[#F5F0E8] pt-16 text-[#111111] sm:pt-20">
      {/* Header */}
      <section className="bg-[#111111] py-14 text-[#F5F0E8] sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#C59B4A] sm:text-[11px] sm:tracking-[0.32em]">
            Get in Touch
          </p>
          <h1 className="mt-3 font-display text-4xl font-normal tracking-[0.02em] sm:mt-4 sm:text-5xl lg:text-6xl">
            CONTACT BECKZEO
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#C9B99F]/90 sm:mt-5 sm:text-base">
            {BRAND_CONFIG.description} {BRAND_CONFIG.promise} Connect with us directly via Instagram
            or send an inquiry below.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:gap-14 sm:px-6 lg:grid-cols-12 lg:px-10">
          {/* Contact Details Sidebar */}
          <aside className="space-y-8 lg:col-span-5 lg:space-y-10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#77736C]">
                Direct Channels
              </p>
              <h2 className="mt-3 font-display text-3xl text-[#111111]">
                START A CONVERSATION
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#77736C]">
                This is our Phase I brand showcase. Reach out on our official Instagram for direct
                brand inquiries.
              </p>
            </div>

            <div className="space-y-6 border-t border-[#111111]/15 pt-8">
              <div className="flex items-start gap-4">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#111111]" strokeWidth={1.6} />
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#77736C]">
                    Email Address
                  </p>
                  {isPlaceholderEmail ? (
                    <div className="mt-1">
                      <p className="break-all text-sm font-medium text-[#111111]">{displayEmail}</p>
                      <p className="mt-1 text-xs text-[#77736C]">
                        Placeholder email — configure{' '}
                        <code className="text-[#111111]">VITE_CONTACT_EMAIL</code> in{' '}
                        <code className="text-[#111111]">.env</code>.
                      </p>
                    </div>
                  ) : (
                    <a
                      href={`mailto:${displayEmail}`}
                      className="mt-1 inline-block break-all text-sm font-medium text-[#111111] underline decoration-[#C59B4A] underline-offset-4 hover:text-[#77736C]"
                    >
                      {displayEmail}
                    </a>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Package className="mt-0.5 h-5 w-5 shrink-0 text-[#111111]" strokeWidth={1.6} />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#77736C]">
                    Shipping Information
                  </p>
                  <p className="mt-1 text-sm text-[#77736C]">{BRAND_CONFIG.shippingNotice}</p>
                </div>
              </div>

              <div className="pt-2">
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#77736C]">
                  Official Instagram
                </p>
                <InstagramAction
                  variant="button"
                  label={`Message ${BRAND_CONFIG.instagramHandle}`}
                  className="group inline-flex min-h-[48px] w-full items-center justify-center border border-[#111111] bg-[#FFFFFF] px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#F5F0E8] sm:w-auto"
                />
              </div>

              <div className="border-t border-[#111111]/12 pt-5">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#77736C]">
                  Founders
                </p>
                <div className="flex flex-wrap gap-4 text-sm">
                  {BRAND_CONFIG.founders.map((founder) => (
                    <a
                      key={founder.handle}
                      href={founder.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center font-medium text-[#111111] underline decoration-[#C59B4A] underline-offset-4 hover:text-[#C59B4A]"
                    >
                      {founder.handle}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Contact Form */}
          <div className="border border-[#111111]/15 bg-[#FFFFFF] p-5 sm:p-8 lg:col-span-7 lg:p-10">
            <h2 className="font-display text-3xl text-[#111111]">SEND A MESSAGE</h2>
            <p className="mt-2 text-sm text-[#77736C]">
              All fields are required. Messages are only confirmed as delivered once verified by a
              connected backend endpoint.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[11px] font-semibold uppercase tracking-[0.24em] text-[#111111]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, name: e.target.value }));
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className="mt-2 h-12 w-full border border-[#111111]/20 bg-[#F5F0E8]/40 px-4 text-sm text-[#111111] placeholder:text-[#77736C]/70 focus:border-[#111111] focus:bg-[#FFFFFF] focus:outline-none"
                />
                {errors.name && (
                  <p
                    id="contact-name-error"
                    role="alert"
                    className="mt-2 flex items-center gap-1.5 text-xs text-red-700"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[11px] font-semibold uppercase tracking-[0.24em] text-[#111111]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, email: e.target.value }));
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="name@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className="mt-2 h-12 w-full border border-[#111111]/20 bg-[#F5F0E8]/40 px-4 text-sm text-[#111111] placeholder:text-[#77736C]/70 focus:border-[#111111] focus:bg-[#FFFFFF] focus:outline-none"
                />
                {errors.email && (
                  <p
                    id="contact-email-error"
                    role="alert"
                    className="mt-2 flex items-center gap-1.5 text-xs text-red-700"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] font-semibold uppercase tracking-[0.24em] text-[#111111]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Tell us about your inquiry..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="mt-2 w-full resize-y border border-[#111111]/20 bg-[#F5F0E8]/40 p-4 text-sm text-[#111111] placeholder:text-[#77736C]/70 focus:border-[#111111] focus:bg-[#FFFFFF] focus:outline-none"
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-2 flex items-center gap-1.5 text-xs text-red-700"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-3 bg-[#111111] px-8 text-xs font-semibold uppercase tracking-[0.24em] text-[#F5F0E8] transition-colors hover:bg-[#C59B4A] hover:text-[#111111] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Submit</span>
                    <Send className="h-4 w-4" />
                  </>
                )}
              </button>

              {submitResult && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`border p-4 text-sm leading-relaxed ${
                    submitResult.delivered
                      ? 'border-emerald-700/30 bg-emerald-50 text-emerald-950'
                      : 'border-[#C59B4A]/50 bg-[#F5F0E8] text-[#111111]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {submitResult.delivered ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                    ) : (
                      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#77736C]" />
                    )}
                    <div>
                      <p className="font-medium">{submitResult.message}</p>
                      {!submitResult.delivered && !BRAND_CONFIG.contactEndpoint && (
                        <p className="mt-1.5 text-xs text-[#77736C]">
                          Connect a form endpoint via{' '}
                          <code className="text-[#111111]">VITE_CONTACT_ENDPOINT</code> in{' '}
                          <code className="text-[#111111]">.env</code>.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
