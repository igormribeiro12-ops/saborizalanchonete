"use client";

import { motion } from "framer-motion";
import { useId } from "react";

export default function VariantPills({
  label,
  options,
  value,
  onChange,
  size = "md",
  invalid = false,
  layoutGroup,
}: {
  label: string;
  options: readonly string[];
  value: string | null;
  onChange: (v: string) => void;
  size?: "sm" | "md";
  invalid?: boolean;
  layoutGroup?: string;
}) {
  const groupId = useId();
  const layoutId = `pill-${layoutGroup ?? groupId}`;
  return (
    <div role="radiogroup" aria-label={label} aria-invalid={invalid || undefined} className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const active = value === opt;
        return (
          <button
            key={opt}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt)}
            className={`relative rounded-full border transition-colors duration-300 ${
              size === "sm" ? "px-3 py-1.5 text-[11px]" : "px-4 py-2.5 text-xs"
            } ${
              active
                ? "border-cafe text-creme"
                : invalid
                  ? "border-caramelo text-cafe hover:border-cafe"
                  : "border-linha text-cafe hover:border-cafe"
            }`}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                className="absolute inset-0 rounded-full bg-cafe"
                transition={{ type: "spring", stiffness: 420, damping: 36 }}
              />
            )}
            <span className="relative">{opt}</span>
          </button>
        );
      })}
    </div>
  );
}
