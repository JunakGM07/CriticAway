"use client";

import { useActionState } from "react";
import Link from "next/link";
import { signIn, type AuthResult } from "@/app/auth/actions";

const initial: AuthResult = { error: null };

export function LoginForm() {
  const [state, action, pending] = useActionState(signIn, initial);

  return (
    <form action={action} className="auth-form">
      <label className="auth-field">
        <span>Email</span>
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@email.com"
        />
      </label>
      <label className="auth-field">
        <span>Password</span>
        <input
          name="password"
          type="password"
          required
          autoComplete="current-password"
          placeholder="Your password"
        />
      </label>
      {state.error ? <p className="auth-error">{state.error}</p> : null}
      <button type="submit" className="btn btn--primary" disabled={pending}>
        {pending ? "Logging in…" : "Log in"}
      </button>
      <p className="auth-switch">
        New here? <Link href="/signup">Create an account</Link>
      </p>
    </form>
  );
}
