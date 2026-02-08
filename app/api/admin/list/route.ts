import { NextResponse } from "next/server";
import { verifyToken, isAdminEmail } from "@/lib/auth";
import { adminDb } from "@/lib/firebaseAdmin";

export async function POST(req: Request) {
  const { idToken } = await req.json();
  const decoded = await verifyToken(idToken);
  if (!isAdminEmail(decoded.email)) return NextResponse.json({ message: "Interdit" }, { status: 403 });
  const refs = await adminDb.collection("referrals").orderBy("createdAt", "desc").get();
  return NextResponse.json({ items: refs.docs.map((d) => ({ id: d.id, ...d.data() })) });
}
