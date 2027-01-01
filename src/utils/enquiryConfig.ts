/**
 * Central configuration for business enquiry channels.
 *
 * To activate direct WhatsApp Business links across all "Get More Information"
 * buttons and the footer WhatsApp link, set BUSINESS_WHATSAPP_NUMBER to the
 * full international number using digits only (e.g. "447700900123").
 */
export const BUSINESS_EMAIL = "anyaxis.official@gmail.com";

export const EMAIL_PREFILL_SUBJECT = "Website Project Enquiry";

export const BUSINESS_WHATSAPP_NUMBER = "916301680040";

export const WHATSAPP_PREFILL_MESSAGE =
  "Hello AXIS AGENT, I would like to get more information about your website design and development services.";

export const BUDGET_OPTIONS = [
  "Under $2,000",
  "$2,000 – $4,000",
  "$4,000 – $7,000",
  "$7,000+",
  "Not sure yet",
] as const;

export const TIMELINE_OPTIONS = [
  "Within 2 weeks",
  "2 – 4 weeks",
  "1 – 2 months",
  "2+ months",
  "Flexible",
] as const;

export function buildEmailHref(
  email: string = BUSINESS_EMAIL,
  subject: string = EMAIL_PREFILL_SUBJECT,
): string {
  const trimmed = email.trim();
  if (!subject.trim()) return `mailto:${trimmed}`;
  return `mailto:${trimmed}?subject=${encodeURIComponent(subject.trim())}`;
}

export function buildWhatsAppHref(
  phone: string = BUSINESS_WHATSAPP_NUMBER,
  message: string = WHATSAPP_PREFILL_MESSAGE,
): string | null {
  const digits = phone.replace(/\D/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function isExternalHref(href: string): boolean {
  return /^https?:\/\//i.test(href);
}
