import { cn } from "@/lib/utils";

/** Small label above a section heading. */
export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("text-xs font-medium uppercase tracking-[0.2em] text-primary", className)}>{children}</p>;
}
