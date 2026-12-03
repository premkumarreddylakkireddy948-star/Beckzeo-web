import { BRAND_CONFIG } from '../config/brand';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LOCAL_WAITLIST_STORAGE_KEY = 'beckzeo_early_access_emails';

export function validateEmail(email: string): string | null {
  const trimmed = email.trim();
  if (!trimmed) {
    return 'Please enter your email address.';
  }
  if (trimmed.length > 254 || !EMAIL_REGEX.test(trimmed)) {
    return 'Please enter a valid email address (for example, name@domain.com).';
  }
  return null;
}

export interface WaitlistResult {
  ok: boolean;
  mode: 'backend' | 'local-preview' | 'error';
  message: string;
}

export async function submitEarlyAccessEmail(rawEmail: string): Promise<WaitlistResult> {
  const email = rawEmail.trim().toLowerCase();
  const validationError = validateEmail(email);
  if (validationError) {
    return { ok: false, mode: 'error', message: validationError };
  }

  if (BRAND_CONFIG.waitlistEndpoint) {
    try {
      const response = await fetch(BRAND_CONFIG.waitlistEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          email,
          brand: BRAND_CONFIG.name,
          source: 'phase-1-early-access',
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        return {
          ok: false,
          mode: 'error',
          message: `Subscription could not be completed (server returned ${response.status}). Please try again shortly.`,
        };
      }

      return {
        ok: true,
        mode: 'backend',
        message: 'You are on the BECKZEO early-access list. We will notify you ahead of our Phase I launch.',
      };
    } catch {
      return {
        ok: false,
        mode: 'error',
        message: 'Network error while connecting to our waitlist service. Please verify your connection and try again.',
      };
    }
  }

  // Transparent local preview mode when no backend endpoint is configured.
  try {
    const existingRaw = window.localStorage.getItem(LOCAL_WAITLIST_STORAGE_KEY);
    const existing: string[] = existingRaw ? (JSON.parse(existingRaw) as string[]) : [];
    const alreadySaved = existing.includes(email);
    if (!alreadySaved) {
      window.localStorage.setItem(LOCAL_WAITLIST_STORAGE_KEY, JSON.stringify([...existing, email]));
    }

    return {
      ok: true,
      mode: 'local-preview',
      message: alreadySaved
        ? 'This email is already saved in local preview storage. Configure VITE_WAITLIST_ENDPOINT to enable live server registration.'
        : 'Saved in local preview storage. No live backend endpoint (VITE_WAITLIST_ENDPOINT) is connected yet, so this was not sent to a remote server.',
    };
  } catch {
    return {
      ok: false,
      mode: 'error',
      message: 'Unable to store locally because browser storage is restricted, and no live waitlist endpoint is configured.',
    };
  }
}

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

export interface ContactResult {
  ok: boolean;
  delivered: boolean;
  message: string;
}

export function validateContactForm(payload: ContactPayload): Partial<Record<keyof ContactPayload, string>> {
  const errors: Partial<Record<keyof ContactPayload, string>> = {};

  if (!payload.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (payload.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  const emailErr = validateEmail(payload.email);
  if (emailErr) {
    errors.email = emailErr;
  }

  if (!payload.message.trim()) {
    errors.message = 'Please enter a message.';
  } else if (payload.message.trim().length < 10) {
    errors.message = 'Please write at least 10 characters so our team can assist properly.';
  }

  return errors;
}

export async function submitContactMessage(payload: ContactPayload): Promise<ContactResult> {
  if (!BRAND_CONFIG.contactEndpoint) {
    return {
      ok: false,
      delivered: false,
      message:
        'Message was not delivered because no live contact backend (VITE_CONTACT_ENDPOINT) is connected in this Phase I preview build. Please configure VITE_CONTACT_ENDPOINT in .env to enable live delivery.',
    };
  }

  try {
    const response = await fetch(BRAND_CONFIG.contactEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: payload.name.trim(),
        email: payload.email.trim(),
        message: payload.message.trim(),
        brand: BRAND_CONFIG.name,
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      return {
        ok: false,
        delivered: false,
        message: `Delivery failed (server responded with status ${response.status}). Your message was not delivered.`,
      };
    }

    return {
      ok: true,
      delivered: true,
      message: 'Thank you. Your message has been delivered to the BECKZEO team.',
    };
  } catch {
    return {
      ok: false,
      delivered: false,
      message: 'Could not reach the contact backend. Your message was not delivered—please try again later.',
    };
  }
}
