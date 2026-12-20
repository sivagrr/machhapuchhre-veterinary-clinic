import type { Metadata } from "next";
import Link from "next/link";
import { AdminLoginForm } from "@/components/admin-login-form";

export const metadata: Metadata = {
  title: "Admin login | Machhapuchhre Veterinary Clinic",
};

export default function LoginPage() {
  return (
    <main className="admin-login-page">
      <div className="shell admin-login-layout">
        <div className="admin-login-intro">
          <p className="eyebrow">ADMIN ACCESS</p>
          <h1>Manage the clinic website.</h1>
          <p>This sign-in is reserved for the clinic administrator. Public visitors can read the blog without an account.</p>
          <Link href="/">Return to the website</Link>
        </div>
        <section className="admin-login-card" aria-labelledby="admin-login-heading">
          <span className="admin-login-badge">ADMIN ONLY</span>
          <h2 id="admin-login-heading">Sign in</h2>
          <p>Sign in to write and publish clinic blog posts.</p>
          <AdminLoginForm />
          <p className="admin-login-help">There is no public registration. Administrator access is created privately.</p>
        </section>
      </div>
    </main>
  );
}
