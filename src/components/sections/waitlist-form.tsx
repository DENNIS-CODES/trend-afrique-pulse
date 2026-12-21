"use client";

import { ArrowRight } from "lucide-react";
import { useActionState } from "react";
import { joinWaitlist, type WaitlistState } from "@/app/actions/join-waitlist";
import { buttonVariants } from "@/components/ui/button";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { cn } from "@/lib/utils";

const initialState: WaitlistState = { status: "idle" };

export function WaitlistForm({ t }: { t: Dictionary["waitlist"] }) {
  const [state, formAction, pending] = useActionState(joinWaitlist, initialState);
  const error = state.status === "error" ? t.errors[state.error] : null;

  if (state.status === "success") {
    return (
      <p role="status" className="mx-auto max-w-md rounded-2xl border border-primary/40 bg-primary/10 p-5 text-lg">
        {t.success}
      </p>
    );
  }

  return (
    <form action={formAction} noValidate className="mx-auto max-w-md text-start">
      <label htmlFor="waitlist-email" className="mb-2 block text-sm text-muted-foreground">
        {t.emailLabel}
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="waitlist-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          dir="ltr"
          required
          maxLength={254}
          placeholder={t.placeholder}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "waitlist-error" : undefined}
          className={cn(
            "h-12 flex-1 rounded-full border bg-muted px-5 text-base placeholder:text-muted-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            error ? "border-accent" : "border-border",
          )}
        />
        <button type="submit" disabled={pending} className={buttonVariants({ size: "lg" })}>
          {pending ? t.pending : t.submit}
          {!pending && <ArrowRight size={16} aria-hidden className="rtl:-scale-x-100" />}
        </button>
      </div>

      {/* Honeypot for bots; hidden from people and assistive tech. */}
      <div aria-hidden className="hidden">
        <label>
          Company
          <input name="company" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <p id="waitlist-error" role="alert" className="mt-3 min-h-6 text-sm text-accent">
        {error}
      </p>
    </form>
  );
}
