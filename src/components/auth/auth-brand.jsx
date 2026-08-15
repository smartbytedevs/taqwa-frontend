"use client";

import { Divider } from "./floral-art";

/** ABAYA wordmark — a refined text treatment used atop the auth card. */
export function AuthBrand() {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <span className="font-display text-[2rem] leading-none tracking-[0.3em] text-ink">
        ABAYA
      </span>
      <span className="text-[0.62rem] font-semibold uppercase tracking-[0.45em] text-gold">
        Modest Elegance
      </span>
      <Divider className="w-44 text-gold" />
    </div>
  );
}

/** Title + subtitle pair for the auth card. */
export function AuthCardHeading({ title, subtitle }) {
  return (
    <div className="mt-7 flex flex-col items-center gap-2 text-center">
      <h1 className="font-display text-2xl text-ink">{title}</h1>
      <p className="text-sm leading-relaxed text-muted">{subtitle}</p>
    </div>
  );
}
