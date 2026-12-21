import type { Dictionary } from "@/i18n/dictionaries/en";
import { repoUrl } from "@/lib/site";

export function SiteFooter({ footer }: { footer: Dictionary["footer"] }) {
  return (
    <footer className="border-t border-border py-10">
      <div className="container flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
        <p>
          <span lang="en" className="font-editorial text-base text-foreground">
            TrendWall
          </span>
          <span className="mx-2" aria-hidden>
            ·
          </span>
          {footer.partOf}
        </p>
        <a href={repoUrl} className="underline-offset-4 hover:text-foreground hover:underline">
          {footer.source}
        </a>
      </div>
    </footer>
  );
}
