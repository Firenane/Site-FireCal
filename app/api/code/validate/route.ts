import { NextResponse } from "next/server";
import { adminDb } from "@/lib/firebaseAdmin";

const GENERIC_PROMO_CODES = (process.env.PROMO_CODES || "FIRECAL10").split(",").map((v) => v.trim().toUpperCase());

export async function POST(req: Request) {
  const { code } = await req.json();
  const normalized = (code || "").trim().toUpperCase();
  if (!normalized) return NextResponse.json({ valid: true, promoApplied: false });

  if (GENERIC_PROMO_CODES.includes(normalized)) {
    return NextResponse.json({ valid: true, promoApplied: true, type: "promo" });
  }

  const snap = await adminDb.collection("coaches").where("refCode", "==", normalized).limit(1).get();
  if (!snap.empty) {
    const coach = snap.docs[0];
    const data = coach.data();
    return NextResponse.json({
      valid: true,
      promoApplied: !!data.promoEnabled,
      type: "coach",
      coach: { coachId: coach.id, displayName: data.displayName, refCode: data.refCode }
    });
  }

  return NextResponse.json({ valid: false, message: "Code invalide. Vérifie le format ou contacte ton coach." }, { status: 400 });
}
