import { NextResponse } from "next/server";
import { verifyToken } from "@/lib/auth";
import { adminDb } from "@/lib/firebaseAdmin";

export async function POST(req: Request) {
  const { idToken } = await req.json();
  const decoded = await verifyToken(idToken);
  const data = (await adminDb.collection("users").doc(decoded.uid).get()).data();
  return NextResponse.json({ email: decoded.email, ...data });
}
