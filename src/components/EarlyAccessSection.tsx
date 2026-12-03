import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Info, AlertCircle, Loader2 } from 'lucide-react';
import { COMING_SOON_CONTENT } from '../config/content';
import { submitEarlyAccessEmail, validateEmail, type WaitlistResult } from '../services/forms';
import { useReveal } from '../hooks/useReveal';

export function EarlyAccessSection() {
  const { ref, isVisible } = useReveal();
  const [email, setEmail] = useState('');
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<WaitlistResult | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setResult(null);

    const validationError = validateEmail(email);
    if (validationError) {
      setFieldError(validationError);
      return;
    }

    setFieldError(null);
    setIsSubmitting(true);

    const response = await submitEarlyAccessEmail(email);
    setIsSubmitting(false);
    setResult(response);

    if (response.ok) {
      setEmail('');
    }
  };

  return (
    <section
      id="early-access"
      className="relative overflow-hidden bg-[#171717] py-24 text-[#F5F0E8] sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#C9B99F]/25"
      />

      <div
        ref={ref}
        className={`reveal-up mx-auto max-w-4xl px-6 text-center lg:px-10 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <p className="text-[11px] font-medium uppercase tracking-[0.34em] text-[#C9B99F]">
          {COMING_SOON_CONTENT.eyebrow}
        </p>

        <h2 className="mt-5 font-display text-4xl font-normal tracking-[0.04em] text-[#F5F0E8] sm:text-5xl md:text-6xl">
          {COMING_SOON_CONTENT.heading}
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#C9B99F]/90 sm:text-lg">
          {COMING_SOON_CONTENT.description}
        </p>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mx-auto mt-10 max-w-xl"
          aria-label="Early-access email registration"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
            <label htmlFor="early-access-email" className="sr-only">
              Email address
            </label>
            <input
              id="early-access-email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (fieldError) setFieldError(null);
              }}
              placeholder={COMING_SOON_CONTENT.emailPlaceholder}
              aria-invalid={Boolean(fieldError)}
              aria-describedby={fieldError ? 'early-access-error' : undefined}
              className="h-14 flex-1 border border-[#77736C]/60 bg-white/5 px-5 text-sm text-[#F5F0E8] placeholder:text-[#77736C] focus:border-[#C9B99F] focus:outline-none"
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="group inline-flex h-14 items-center justify-center gap-3 bg-[#F5F0E8] px-7 text-xs font-semibold uppercase tracking-[0.22em] text-[#171717] transition-colors duration-300 hover:bg-[#C9B99F] disabled:cursor-not-allowed disabled:opacity-65"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Joining...</span>
                </>
              ) : (
                <>
                  <span>{COMING_SOON_CONTENT.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </>
              )}
            </button>
          </div>

          {fieldError && (
            <p
              id="early-access-error"
              role="alert"
              className="mt-3 flex items-center justify-center gap-2 text-xs text-[#C9B99F]"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{fieldError}</span>
            </p>
          )}

          {result && (
            <div
              role="status"
              aria-live="polite"
              className={`mt-5 border px-5 py-4 text-left text-xs leading-relaxed ${
                result.mode === 'backend'
                  ? 'border-[#C9B99F]/50 bg-[#C9B99F]/10 text-[#F5F0E8]'
                  : result.mode === 'local-preview'
                    ? 'border-[#C9B99F]/40 bg-white/5 text-[#F5F0E8]'
                    : 'border-red-400/40 bg-red-950/30 text-red-200'
              }`}
            >
              <div className="flex items-start gap-3">
                {result.mode === 'backend' ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C9B99F]" />
                ) : result.mode === 'local-preview' ? (
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C9B99F]" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />
                )}
                <div>
                  <p className="font-medium text-[#F5F0E8]">{result.message}</p>
                  {result.mode === 'local-preview' && (
                    <p className="mt-1.5 text-[#77736C]">
                      Local development notice: To connect live subscriptions, set{' '}
                      <code className="text-[#C9B99F]">VITE_WAITLIST_ENDPOINT</code> in your{' '}
                      <code className="text-[#C9B99F]">.env</code> file.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </form>

        <p className="mt-6 text-[11px] uppercase tracking-[0.24em] text-[#77736C]">
          {COMING_SOON_CONTENT.footnote}
        </p>
      </div>
    </section>
  );
}
