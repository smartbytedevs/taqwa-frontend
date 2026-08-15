"use client";

import { ImageUploader } from "../../components/image-uploader";

/**
 * Measurement guide editor for the product form — IMAGE ONLY.
 *
 * Matches the backend measurementGuide contract (product.validation.js): the
 * guide is a single optional image stored in `measurementGuide.imageUrl`.
 * The backend now rejects `unit`/`fields`/`sizes` on write, so legacy
 * structured guides on old records are only read for their image (if any).
 *
 * `value` is the current image URL ("" when none); `onChange(url)` updates it.
 * An empty URL means the product is saved without a measurement guide.
 */
export function MeasurementGuideEditor({ value, onChange, disabled }) {
  return (
    <div className="space-y-2">
      <span className="text-sm font-medium text-mocha-deep">
        Size chart image (optional)
      </span>
      <p className="mt-0.5 text-xs text-muted">
        A diagram that shows how to take measurements. One image only.
      </p>
      <div className="mt-1.5">
        <ImageUploader
          mode="single"
          value={value}
          onChange={onChange}
          disabled={disabled}
        />
      </div>
    </div>
  );
}
