import { TaqwaLoader } from "@/components/taqwa-loader";

/**
 * The site's single, global navigation loading boundary.
 *
 * This file sits above every route-group layout (storefront, dashboard,
 * admin), so while any destination streams it replaces the ENTIRE viewport —
 * header, content and footer included. No nested loading.js exists below it
 * for the storefront, which is what kept the persistent header/footer visible
 * and let the footer flash in underneath the old content-area loader during
 * navigation.
 *
 * Uses the site-wide TaqwaLoader (wordmark + gold hairline) so every loading
 * state shares one consistent brand language. It renders beneath the solid
 * BrandIntro sheet on the initial visit (z-100), so it never competes with the
 * intro; it is the loading state seen for every later navigation.
 */
export default function Loading() {
  return <TaqwaLoader />;
}
