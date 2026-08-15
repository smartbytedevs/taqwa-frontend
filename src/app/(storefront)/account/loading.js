/**
 * Streaming fallback for the customer account area while a page's server data
 * (session, profile, recent orders) is being fetched.
 */
export default function AccountLoading() {
  return (
    <div aria-hidden="true" className="space-y-8">
      <div className="space-y-3">
        <div className="h-3 w-24 animate-pulse rounded-full bg-sand" />
        <div className="h-10 w-64 animate-pulse rounded-full bg-sand" />
        <div className="h-4 w-96 max-w-full animate-pulse rounded-full bg-sand" />
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-3 lg:col-span-2">
          <div className="h-6 w-36 animate-pulse rounded-full bg-sand" />
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-24 animate-pulse rounded-2xl bg-sand" />
          ))}
        </div>
        <div className="space-y-3">
          <div className="h-6 w-24 animate-pulse rounded-full bg-sand" />
          <div className="h-56 animate-pulse rounded-2xl bg-sand" />
        </div>
      </div>
    </div>
  );
}
