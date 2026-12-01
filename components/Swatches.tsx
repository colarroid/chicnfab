"use client";

import { swatchColor } from "@/lib/colors";

// Round colour swatches: thin grey ring, black ring on the chosen one.
export default function Swatches({
  colors,
  value,
  onChange,
  max,
  size = "sm",
}: {
  colors: string[];
  value: string;
  onChange: (c: string) => void;
  max?: number;
  size?: "sm" | "md";
}) {
  const shown = max ? colors.slice(0, max) : colors;
  const extra = colors.length - shown.length;
  return (
    <div className={`swatches-row sw-${size}`} role="radiogroup" aria-label="Colour">
      {shown.map((c) => (
        <button
          key={c}
          type="button"
          role="radio"
          aria-checked={c === value}
          aria-label={`Available in ${c}`}
          title={c}
          className={`sw ${c === value ? "on" : ""}`}
          onClick={(e) => {
            e.preventDefault();
            onChange(c);
          }}
        >
          <span style={{ background: swatchColor(c) }} />
        </button>
      ))}
      {extra > 0 && <span className="sw-more">+{extra}</span>}
    </div>
  );
}
