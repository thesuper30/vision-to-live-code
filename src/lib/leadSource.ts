// Lead source / attribution tracking
// Captures UTM params + first/source URL + geolocation on first visit (sessionStorage),
// then merges with current page info at form submission time.

const STORAGE_KEY = "mrr_lead_source_v1";

interface StoredSource {
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_term: string | null;
  utm_content: string | null;
  first_url: string | null;
  source_url: string | null;
  ip_address: string | null;
  lead_city: string | null;
  lead_state: string | null;
  lead_country: string | null;
}

export interface LeadSource extends StoredSource {
  final_url: string | null;
  capture_form: string | null;
}

const fetchGeo = async (): Promise<Partial<StoredSource>> => {
  try {
    const res = await fetch("https://ipapi.co/json/");
    if (!res.ok) return {};
    const j = await res.json();
    return {
      ip_address: j.ip ?? null,
      lead_city: j.city ?? null,
      lead_state: j.region ?? null,
      lead_country: j.country_name ?? null,
    };
  } catch { return {}; }
};

/**
 * Capture UTM params + referrer + geo on app load. Persists in sessionStorage.
 * Re-captures UTMs whenever URL has them so a re-entry with new UTMs wins.
 */
export const captureLeadSource = async () => {
  if (typeof window === "undefined") return;

  const params = new URLSearchParams(window.location.search);
  const hasUtm = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"]
    .some((k) => params.get(k));

  const existingRaw = sessionStorage.getItem(STORAGE_KEY);
  const existing: StoredSource | null = existingRaw
    ? (() => { try { return JSON.parse(existingRaw) as StoredSource; } catch { return null; } })()
    : null;

  const hasGeo = !!existing?.ip_address;
  if (existing && !hasUtm && hasGeo) return;

  const referrer = document.referrer || null;
  const sameOriginRef =
    referrer && (() => {
      try { return new URL(referrer).origin === window.location.origin; }
      catch { return false; }
    })();

  const geo = hasGeo
    ? {
        ip_address: existing!.ip_address,
        lead_city: existing!.lead_city,
        lead_state: existing!.lead_state,
        lead_country: existing!.lead_country,
      }
    : await fetchGeo();

  const data: StoredSource = {
    utm_source: params.get("utm_source") ?? existing?.utm_source ?? null,
    utm_medium: params.get("utm_medium") ?? existing?.utm_medium ?? null,
    utm_campaign: params.get("utm_campaign") ?? existing?.utm_campaign ?? null,
    utm_term: params.get("utm_term") ?? existing?.utm_term ?? null,
    utm_content: params.get("utm_content") ?? existing?.utm_content ?? null,
    first_url: existing?.first_url ?? window.location.href,
    source_url: existing?.source_url ?? (sameOriginRef ? null : referrer),
    ip_address: geo.ip_address ?? null,
    lead_city: geo.lead_city ?? null,
    lead_state: geo.lead_state ?? null,
    lead_country: geo.lead_country ?? null,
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
    ip_address: stored?.ip_address ?? null,
    lead_city: stored?.lead_city ?? null,
    lead_state: stored?.lead_state ?? null,
    lead_country: stored?.lead_country ?? null,
    final_url: typeof window !== "undefined" ? window.location.href : null,
    capture_form: captureForm,
  };
};
