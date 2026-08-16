import { TaqwaLoader } from "@/components/taqwa-loader";

/**
 * Streaming fallback for every route below the root layout while its server
 * data is being fetched. Uses the site-wide TaqwaLoader (wordmark + gold
 * hairline) so every loading boundary shares one consistent brand language.
 * Renders beneath the solid BrandIntro sheet on the initial visit (z-100), so
 * it never competes with the intro; it is the loading state seen for later
 * navigation and for non-storefront routes.
 */
export default function Loading() {
  return <TaqwaLoader />;
}
