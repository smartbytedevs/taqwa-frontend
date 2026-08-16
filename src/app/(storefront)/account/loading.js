import { TaqwaLoader } from "@/components/taqwa-loader";

/**
 * Streaming fallback for the customer account area while a page's server data
 * (session, profile, recent orders) is being fetched. Renders inside the
 * persistent account layout (nav rail stays put) using the shared TaqwaLoader.
 */
export default function AccountLoading() {
  return <TaqwaLoader className="min-h-[50vh]" />;
}
