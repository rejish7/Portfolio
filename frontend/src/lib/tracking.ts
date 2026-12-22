/**
 * Analytics helpers for the Australia landing page.
 *
 * Google Tag Manager (GTM-NZBWMFZ9, see src/app/layout.tsx) already loads
 * GA4 and the Meta Pixel site-wide, so this file must NOT inject a second
 * pixel. Events follow the existing site convention (see
 * FreeSEOReviewPage): push to window.dataLayer for GTM/GA4, and fire the
 * Meta `Lead` event directly on the GTM-loaded window.fbq.
 */

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
    fbq?: (...args: unknown[]) => void;
  }
}

export function trackEvent(eventName: string, data?: Record<string, string>) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...data,
  });
}

/**
 * Fired once, only after the quote form was confirmed submitted.
 * The direct fbq("track", "Lead") call reaches the GTM-loaded pixel.
 * Do not ALSO wire a GTM Meta Lead tag to the `australia_landing_lead`
 * dataLayer event, or the conversion will double-count — remove the fbq
 * call first if you move Lead handling into GTM.
 */
export function trackLead() {
  trackEvent("australia_landing_lead");
  if (typeof window === "undefined" || typeof window.fbq !== "function") return;

  const eventID =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

  window.fbq(
    "track",
    "Lead",
    { content_name: "Website Development Australia — Quote Request" },
    { eventID }
  );
}

export function trackCtaClick(label: string) {
  trackEvent("australia_landing_cta_click", { cta_label: label });
}

export function trackFormStart() {
  trackEvent("australia_landing_form_start");
}

export function trackFormSubmit() {
  trackEvent("australia_landing_form_submit");
}
