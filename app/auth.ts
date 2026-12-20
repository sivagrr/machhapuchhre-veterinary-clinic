import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { verifyAdminPassword } from "@/lib/admin-password";

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: process.env.AUTH_SECRET,
  trustHost: true,
  pages: { signIn: "/login" },
  session: { strategy: "jwt", maxAge: 60 * 60 * 8 },
  providers: [Credentials({
    credentials: { email: { label: "Email", type: "email" }, password: { label: "Password", type: "password" } },
    async authorize(credentials) {
      const email = typeof credentials.email === "string" ? credentials.email.trim().toLowerCase() : "";
      const password = typeof credentials.password === "string" ? credentials.password : "";
      const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
      const passwordHash = process.env.ADMIN_PASSWORD_HASH;
      if (!adminEmail || !passwordHash || !email || !password || email !== adminEmail) return null;
      if (!(await verifyAdminPassword(password, passwordHash))) return null;
      return { id: "clinic-admin", email: adminEmail, name: "Clinic administrator" };
    },
  })],
});

export async function isClinicAdmin() {
  const session = await auth();
  return Boolean(process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD_HASH && session?.user?.email?.toLowerCase() === process.env.ADMIN_EMAIL.toLowerCase());
}
