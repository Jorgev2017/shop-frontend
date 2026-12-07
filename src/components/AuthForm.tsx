"use client";

import Link from "next/link";
import { useActionState } from "react";
import { loginAction, registerAction } from "@/actions/auth";
import { inputClass } from "@/lib/ui";
import type { FormState } from "@/lib/types";
import { SubmitButton } from "./SubmitButton";

const initial: FormState = {};

function Field({ id, label, type = "text", autoComplete, errors }: {
  id: string; label: string; type?: string; autoComplete?: string; errors?: string[];
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">{label}</label>
      <input
        id={id}
        name={id}
        type={type}
        autoComplete={autoComplete}
        required
        aria-invalid={errors ? true : undefined}
        aria-describedby={errors ? `${id}-error` : undefined}
        className={inputClass}
      />
      {errors && <p id={`${id}-error`} className="mt-1 text-sm text-danger">{errors[0]}</p>}
    </div>
  );
}

export function AuthForm({ mode, next }: { mode: "login" | "register"; next: string }) {
  const [state, formAction] = useActionState(mode === "login" ? loginAction : registerAction, initial);
  const e = state.fieldErrors;

  return (
    <form action={formAction} className="space-y-4" noValidate>
      <input type="hidden" name="next" value={next} />
      {state.error && (
        <div role="alert" className="rounded-md border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger">
          {state.error}
        </div>
      )}
      {mode === "register" && <Field id="name" label="Nombre completo" autoComplete="name" errors={e?.name} />}
      <Field id="email" label="Correo electrónico" type="email" autoComplete="email" errors={e?.email} />
      <Field id="password" label="Contraseña" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} errors={e?.password} />
      {mode === "register" && (
        <Field id="password_confirmation" label="Confirmar contraseña" type="password" autoComplete="new-password" errors={e?.password_confirmation} />
      )}
      <SubmitButton pendingLabel={mode === "login" ? "Entrando…" : "Creando cuenta…"}>
        {mode === "login" ? "Iniciar sesión" : "Crear cuenta"}
      </SubmitButton>
      <p className="text-center text-sm text-ink/70">
        {mode === "login" ? (
          <>¿No tienes cuenta? <Link className="font-semibold text-accent hover:underline" href={`/register?next=${encodeURIComponent(next)}`}>Regístrate</Link></>
        ) : (
          <>¿Ya tienes cuenta? <Link className="font-semibold text-accent hover:underline" href={`/login?next=${encodeURIComponent(next)}`}>Inicia sesión</Link></>
        )}
      </p>
    </form>
  );
}
