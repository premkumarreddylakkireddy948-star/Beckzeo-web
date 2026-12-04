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
      className="relative overflow-hidden bg-[#111111] py-16 text-[#F5F0E8] sm:py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#C9B99F]/25"
      />

      <div
        ref={ref}
        className={`reveal-up mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-10 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#C59B4A] sm:text-[11px] sm:tracking-[0.34em]">
          {COMING_SOON_CONTENT.eyebrow}
        </p>

        <h2 className="mt-4 font-display text-3xl font-normal tracking-[0.03em] text-[#F5F0E8] sm:mt-5 sm:text-5xl md:text-6xl">
          {COMING_SOON_CONTENT.heading}
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#C9B99F]/90 sm:mt-6 sm:text-base lg:text-lg">
          {COMING_SOON_CONTENT.description}
        </p>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mx-auto mt-8 max-w-xl sm:mt-10"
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
              className="h-12 w-full flex-1 border border-[#77736C]/60 bg-white/5 px-4 text-sm text-[#F5F0E8] placeholder:text-[#77736C] focus:border-[#C59B4A] focus:outline-none sm:h-14 sm:px-5"
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="group inline-flex h-12 w-full items-center justify-center gap-3 bg-[#F5F0E8] px-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#111111] transition-colors duration-300 hover:bg-[#C59B4A] disabled:cursor-not-allowed disabled:opacity-65 sm:h-14 sm:w-auto sm:px-7 sm:tracking-[0.22em]"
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
              className={`mt-5 border px-4 py-4 text-left text-xs leading-relaxed sm:px-5 ${
                result.mode === 'backend'
                  ? 'border-[#C59B4A]/50 bg-[#C59B4A]/10 text-[#F5F0E8]'
                  : result.mode === 'local-preview'
                    ? 'border-[#C9B99F]/40 bg-white/5 text-[#F5F0E8]'
                    : 'border-red-400/40 bg-red-950/30 text-red-200'
              }`}
            >
              <div className="flex items-start gap-3">
                {result.mode === 'backend' ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B4A]" />
                ) : result.mode === 'local-preview' ? (
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B4A]" />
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

        <p className="mt-6 text-[10px] uppercase tracking-[0.2em] text-[#77736C] sm:text-[11px] sm:tracking-[0.24em]">
          {COMING_SOON_CONTENT.footnote}
        </p>
      </div>
    </section>
  );
}
