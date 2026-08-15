const DEFAULT_API_BASE_URL = "https://taqwa-backend.vercel.app/api/v1";
const DEFAULT_AUTH_BASE_URL = "https://www.taqwactg.com";
const DEFAULT_AUTH_BASE_PATH = "/api/auth";

function normalizeBaseUrl(value, fallback) {
  const url = value?.trim();
  if (!url) {
    return fallback;
  }
  return url.replace(/\/+$/, "");
}

export const env = {
  api: {
    baseUrl: normalizeBaseUrl(
      process.env.NEXT_PUBLIC_API_URL,
      DEFAULT_API_BASE_URL
    ),
  },
  auth: {
    // Server and client must agree on these values. baseUrl must be publicly
    // reachable by the browser so Better Auth cookies are stored for it.
    baseUrl: normalizeBaseUrl(
      process.env.BETTER_AUTH_URL,
      DEFAULT_AUTH_BASE_URL
    ),
    basePath: normalizeBaseUrl(
      process.env.BETTER_AUTH_BASE_PATH,
      DEFAULT_AUTH_BASE_PATH
    ),
  },
};
