import { NextResponse } from "next/server";
import { verifyToken, isAdminEmail } from "@/lib/auth";
import { adminDb } from "@/lib/firebaseAdmin";

export async function GET(req: Request) {
  const token = new URL(req.url).searchParams.get("idToken") || "";
  const decoded = await verifyToken(token);
  if (!isAdminEmail(decoded.email)) return NextResponse.json({ message: "Interdit" }, { status: 403 });

  const referrals = await adminDb.collection("referrals").orderBy("createdAt", "desc").get();
  const rows = ["email,coachRefCode,plan,status,montant,date"];
  referrals.docs.forEach((doc) => {
    const d = doc.data();
    rows.push(`${d.email || ""},${d.coachRefCode || ""},${d.planSelected || ""},${d.status || ""},${d.amount || 0},${d.createdAt?.toDate?.()?.toISOString?.() || ""}`);
  });

  return new Response(rows.join("\n"), {
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition": "attachment; filename=firecal-referrals.csv"
    }
  });
}
