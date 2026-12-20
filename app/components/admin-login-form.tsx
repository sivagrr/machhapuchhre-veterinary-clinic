"use client";

import { useActionState } from "react";
import { loginAdmin } from "@/app/login/actions";

export function AdminLoginForm() {
  const [message, action, pending] = useActionState(loginAdmin, "");
  return <form action={action} aria-describedby="admin-login-status">
    <label htmlFor="admin-email">Admin email</label>
    <input id="admin-email" name="email" type="email" autoComplete="username" placeholder="Your admin email" required />
    <label htmlFor="admin-password">Password</label>
    <input id="admin-password" name="password" type="password" autoComplete="current-password" placeholder="Enter your password" required />
    <button type="submit" disabled={pending}>{pending ? "Signing in…" : "Sign in"}</button>
    <p className="admin-login-status" id="admin-login-status" role="status">{message || "Only the clinic administrator can access the editor."}</p>
  </form>;
}
