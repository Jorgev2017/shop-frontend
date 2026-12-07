"use client";

import { useFormStatus } from "react-dom";
import { btnPrimary } from "@/lib/ui";

export function SubmitButton({ children, pendingLabel = "Procesando…" }: { children: React.ReactNode; pendingLabel?: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} aria-busy={pending} className={`${btnPrimary} w-full`}>
      {pending ? pendingLabel : children}
    </button>
  );
}
