/*
  Google Analytics for the website, through Google Tag Manager
  (petswap-community#200).

  Analytics only. Julia, 25 December: "Disable ad features, ad identifiers and
  automatic advertising events", behind the visitor's privacy choice, with
  "unfiltered URLs" kept out of events.

  So nothing from Google is requested until trackingAllowed() says yes, which
  is the same question the Meta Pixel asks. Opted out, sending Global Privacy
  Control, or storage we cannot read: Tag Manager is never loaded, and there is
  no "cookieless" version of it running instead.

  Tag Manager decides which tags run, and a tag added there does not go through
  a pull request. gtm/container.json is the one configuration agreed for it.
*/
import { trackingAllowed } from "./privacyChoice";

export const GTM_ID = "GTM-P5XZNMNG";
export const GA_ID = "G-8J7TZV8TN4";

type AnalyticsWindow = Window & { dataLayer?: unknown[] } & Record<string, unknown>;

/** The campaign tags worth keeping. Everything else in an address is dropped. */
const KEPT = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

/** An address with only its page and campaign tags: no other query, no hash. */
export function cleanAddress(href: string): string {
  try {
    const from = new URL(href);
    const kept = new URLSearchParams();
    for (const key of KEPT) {
      const value = from.searchParams.get(key);
      // A campaign name, not whatever somebody put there. An email address has an @.
      if (value && /^[\w .+-]{1,100}$/.test(value)) kept.set(key, value);
    }
    const query = kept.toString();
    return from.origin + from.pathname + (query ? `?${query}` : "");
  } catch {
    return "";
  }
}

/** Where the visitor came from: the site only, never the page or its query. */
export function cleanReferrer(referrer: string): string {
  try {
    return referrer ? new URL(referrer).origin + "/" : "";
  } catch {
    return "";
  }
}

/** gtag's own shape: Tag Manager reads commands only from an arguments object. */
function gtag(...command: unknown[]): void;
function gtag() {
  const w = window as unknown as AnalyticsWindow;
  // eslint-disable-next-line prefer-rest-params
  (w.dataLayer = w.dataLayer ?? []).push(arguments);
}

let started = false;

/** Load Tag Manager, once, if this visitor allows it. Whether it is running. */
export function startAnalytics(): boolean {
  if (!trackingAllowed()) return false;
  if (started) return true;
  started = true;
  // Before the container, so no tag in it can ever run without these.
  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "granted",
  });
  gtag("set", "ads_data_redaction", true);
  gtag("set", "allow_google_signals", false);
  gtag("set", "allow_ad_personalization_signals", false);
  const w = window as unknown as AnalyticsWindow;
  w.dataLayer!.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(script);
  return true;
}

/** One view of one page. Asks again every time, so a choice made since counts. */
export function trackPageView(): void {
  if (!startAnalytics()) return;
  const page = {
    page_location: cleanAddress(window.location.href),
    page_referrer: cleanReferrer(document.referrer),
    page_title: document.title,
    // Anything but the real site is marked, so it can be left out of reports.
    traffic_type: window.location.hostname === "thepetswap.com" ? undefined : "internal",
  };
  // For every event Google sends by itself too. Without this, its automatic
  // ones carry the whole address, ad click ids included.
  gtag("set", page);
  (window as unknown as AnalyticsWindow).dataLayer!.push({ event: "site_page_view", ...page });
}

/** Stop at once in this page, and take Google Analytics' cookies with it. */
export function stopAnalytics(): void {
  (window as unknown as AnalyticsWindow)[`ga-disable-${GA_ID}`] = true;
  const host = window.location.hostname;
  const domains = ["", `; domain=${host}`, `; domain=.${host}`];
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (!/^_ga(_|$)/.test(name)) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT${domain}`;
    }
  }
}
