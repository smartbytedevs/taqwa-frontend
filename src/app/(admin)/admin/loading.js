import { TaqwaLoader } from "@/components/taqwa-loader";

/**
 * Admin route loading state, rendered inside the persistent admin shell
 * (sidebar and header stay put) while the destination admin page streams. Uses
 * the same Taqwa brand language as the rest of the site. The BrandIntro never
 * appears in `/admin` (excluded by the root layout guard), so navigation here
 * shows only this loader.
 */
export default function AdminLoading() {
  return <TaqwaLoader className="min-h-[50vh]" />;
}
