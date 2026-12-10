import { services } from './services';

// Third-party services used for lead capture and analytics.
// All values are public (they end up in the browser) and are read from
// environment variables at build time. See .env.example.

/** Web3Forms access key: emails form submissions to the owner (free tier). */
export const WEB3FORMS_ACCESS_KEY: string = import.meta.env.PUBLIC_WEB3FORMS_ACCESS_KEY ?? '';

/** Full Cal.com booking URL, e.g. https://cal.com/zaksontech/30min (free plan). */
export const CAL_BOOKING_URL: string = import.meta.env.PUBLIC_CAL_BOOKING_URL ?? '';

/** Cloudflare Web Analytics beacon token (free, cookie-less). */
export const CF_ANALYTICS_TOKEN: string = import.meta.env.PUBLIC_CF_ANALYTICS_TOKEN ?? '';

/** Options for the form's "What do you need help with?" list, taken from the service lines. */
export const CONSULTATION_TOPICS = [...services.map((s) => s.title), 'Something else'];

// GUESS: currency and ranges are placeholders.
export const BUDGET_RANGES = [
  'Not sure yet',
  'Under $5k',
  '$5k–$20k',
  '$20k–$50k',
  '$50k+',
] as const;
