import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Login | Machhapuchhre Veterinary Clinic",
};

export default function LoginPage() {
  return (
    <main className="login-page shell">
      <p className="eyebrow">ACCOUNT ACCESS</p>
      <h1>Login is being prepared.</h1>
      <p>Account access will be available after the clinic&apos;s booking and staff tools are ready. There is no account to sign into yet.</p>
      <Link className="text-link" href="/">Return home <span aria-hidden="true">↗</span></Link>
    </main>
  );
}
