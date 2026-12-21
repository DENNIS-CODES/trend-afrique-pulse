import type { TrendStatus } from "@/content/trends";
import { cn } from "@/lib/utils";

const styles: Record<TrendStatus, string> = {
  rising: "bg-primary text-primary-foreground",
  peaking: "bg-accent text-accent-foreground",
  cooling: "bg-muted text-foreground",
};

export function StatusBadge({ status, label }: { status: TrendStatus; label: string }) {
  return (
    <span className={cn("inline-block rounded-full px-2.5 py-1 text-xs font-medium", styles[status])}>{label}</span>
  );
}
