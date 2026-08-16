import { TaqwaLoader } from "@/components/taqwa-loader";

/**
 * Storefront navigation loading state, rendered inside the persistent
 * storefront layout (header and footer stay put) while the destination page
 * streams. The shared TaqwaLoader fills the content area so navigation feels
 * continuous without hiding the storefront chrome. It never replays the
 * BrandIntro.
 */
export default function StorefrontLoading() {
  return <TaqwaLoader className="min-h-[50vh]" />;
}
