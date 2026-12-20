"use server";

import { AuthError } from "next-auth";
import { signIn } from "@/auth";

export async function loginAdmin(_previous: string, formData: FormData): Promise<string> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return "Enter your email and password.";
  try {
    await signIn("credentials", { email, password, redirectTo: "/admin" });
  } catch (error) {
    if (error instanceof AuthError) return "The email or password was not accepted.";
    throw error;
  }
  return "";
}
