import { Truck } from "lucide-react";

/** Woordmerk met vrachtwagentje. */
export function Logo({ className = "text-lg" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-bold tracking-tight ${className}`}>
      <LogoMark className="h-[1.4em] w-[1.4em] shrink-0 text-brand-600" />
      <span>Jouw Ontruimbedrijf</span>
    </span>
  );
}

/** Alleen het vrachtwagentje (ingeklapte zijbalk). */
export function LogoMark({ className }: { className?: string }) {
  return <Truck aria-hidden="true" className={className} strokeWidth={1.9} />;
}
