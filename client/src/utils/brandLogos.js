/**
 * Fallback logo URLs for known mobile brands (Samsung, Apple, Honor, Huawei).
 * Used when brand.logo_url is not set from the API.
 */
const BRAND_LOGO_URLS = {
  samsung:
    "https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg",
  apple:
    "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
  honor:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Honor_logo.svg/200px-Honor_logo.svg.png",
  huawei:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Huawei_Logo.svg/200px-Huawei_Logo.svg.png",
};

/**
 * Returns the logo URL for a brand. Prefers brand.logo_url from API;
 * otherwise uses fallback for known brands (case-insensitive match).
 * @param {{ name: string, logo_url?: string }} brand
 * @returns {string | null} URL to use, or null for placeholder icon
 */
export function getBrandLogoUrl(brand) {
  if (!brand) return null;
  if (brand.logo_url) return brand.logo_url;
  const key = brand.name?.trim().toLowerCase().replace(/\s+/g, "");
  return BRAND_LOGO_URLS[key] || null;
}
