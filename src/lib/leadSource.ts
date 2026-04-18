// Lead source / attribution tracking
// Captures UTM params + first/source URL on first visit (sessionStorage),
// then merges with current page info at form submission time.

const STORAGE_KEY = "mrr_lead_source_v1";

interface StoredSource {
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_term: string | null;
  utm_content: string | null;
  first_url: string | null;
  source_url: string | null; // referrer (e.g. https://www.google.com/)
}

export interface LeadSource extends StoredSource {
  final_url: string | null;
  capture_form: string | null;
}

/**
 * Capture UTM params + referrer on app load. Persists in sessionStorage so
 * navigation within the site doesn't overwrite the original landing data.
 */
export const captureLeadSource = () => {
  if (typeof window === "undefined") return;
  if (sessionStorage.getItem(STORAGE_KEY)) return; // already captured

  const params = new URLSearchParams(window.location.search);
  const referrer = document.referrer || null;
  const sameOriginRef =
    referrer && (() => {
      try { return new URL(referrer).origin === window.location.origin; }
      catch { return false; }
    })();

  const data: StoredSource = {
    utm_source: params.get("utm_source"),
    utm_medium: params.get("utm_medium"),
    utm_campaign: params.get("utm_campaign"),
    utm_term: params.get("utm_term"),
    utm_content: params.get("utm_content"),
    first_url: window.location.href,
    source_url: sameOriginRef ? null : referrer,
  };

  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const getLeadSource = (captureForm: string): LeadSource => {
  const stored = (() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as StoredSource) : null;
    } catch { return null; }
  })();

  return {
    utm_source: stored?.utm_source ?? null,
    utm_medium: stored?.utm_medium ?? null,
    utm_campaign: stored?.utm_campaign ?? null,
    utm_term: stored?.utm_term ?? null,
    utm_content: stored?.utm_content ?? null,
    first_url: stored?.first_url ?? null,
    source_url: stored?.source_url ?? null,
    final_url: typeof window !== "undefined" ? window.location.href : null,
    capture_form: captureForm,
  };
};
