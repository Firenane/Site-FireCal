import { adminAuth } from "@/lib/firebaseAdmin";

export async function verifyToken(idToken: string) {
  return adminAuth.verifyIdToken(idToken);
}

export function isAdminEmail(email?: string | null) {
  return email === "athos0953@gmail.com";
}
