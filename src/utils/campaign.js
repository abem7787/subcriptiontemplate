const KEYS = [
  "gclid",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
];
const STORAGE = "rat-campaign";

export function readCampaign() {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  const fromUrl = {};
  KEYS.forEach((key) => {
    const value = params.get(key);
    if (value) fromUrl[key] = value.slice(0, 120);
  });
  if (Object.keys(fromUrl).length) {
    sessionStorage.setItem(STORAGE, JSON.stringify(fromUrl));
    return fromUrl;
  }
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE) || "{}");
  } catch (error) {
    return {};
  }
}

export function campaignLabel(campaign) {
  const parts = Object.entries(campaign || {}).map(
    ([key, value]) => `${key}=${value}`
  );
  return parts.length ? parts.join(", ") : "direct";
}
