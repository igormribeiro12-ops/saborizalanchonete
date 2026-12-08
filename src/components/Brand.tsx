import type { SVGProps } from "react";

export function LanchoneteTag({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-sans uppercase ${className}`}>
      <span aria-hidden="true">♡</span>
      <span>Lanchonete</span>
      <span aria-hidden="true">♡</span>
    </span>
  );
}

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function HeartRule({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`flex items-center gap-3 text-caramelo ${className}`}>
      <span className="h-px flex-1 bg-linha" />
      <span className="text-xs">♡</span>
      <span className="h-px flex-1 bg-linha" />
    </span>
  );
}
