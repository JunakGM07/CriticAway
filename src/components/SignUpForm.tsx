"use client";

import { useActionState } from "react";
import Link from "next/link";
import { signUp, type AuthResult } from "@/app/auth/actions";

const initial: AuthResult = { error: null };

export function SignUpForm() {
  const [state, action, pending] = useActionState(signUp, initial);

  return (
    <form action={action} className="auth-form">
      <label className="auth-field">
        <span>Display name</span>
        <input
          name="display_name"
          type="text"
          required
          minLength={1}
          maxLength={40}
          autoComplete="nickname"
          placeholder="How you'll appear on reviews"
        />
      </label>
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
          minLength={6}
          autoComplete="new-password"
          placeholder="At least 6 characters"
        />
      </label>
      {state.error ? <p className="auth-error">{state.error}</p> : null}
      <button type="submit" className="btn btn--primary" disabled={pending}>
        {pending ? "Creating account…" : "Create account"}
      </button>
      <p className="auth-switch">
        Already have an account? <Link href="/login">Log in</Link>
      </p>
    </form>
  );
}
