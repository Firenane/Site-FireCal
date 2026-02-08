import { NextResponse } from "next/server";
import { checkoutSchema } from "@/lib/zodSchemas";
import { verifyToken } from "@/lib/auth";
import { adminDb } from "@/lib/firebaseAdmin";
import { getPriceId } from "@/lib/pricing";
import { stripe, stripeEnabled } from "@/lib/stripe";
import { upsertUser } from "@/lib/firestore";

const promoCodes = (process.env.PROMO_CODES || "FIRECAL10").split(",").map((v) => v.trim().toUpperCase());

export async function POST(req: Request) {
  const payload = checkoutSchema.parse(await req.json());
  const decoded = await verifyToken(payload.idToken);
  const email = decoded.email || "";
  await upsertUser(decoded.uid, email);

  let promoApplied = false;
  let coachId: string | null = null;
  let coachRefCode: string | null = null;
  const code = payload.code?.trim().toUpperCase();

  if (code) {
    if (promoCodes.includes(code)) promoApplied = true;
    else {
      const coachSnap = await adminDb.collection("coaches").where("refCode", "==", code).limit(1).get();
      if (coachSnap.empty) return NextResponse.json({ message: "Code invalide" }, { status: 400 });
      const coach = coachSnap.docs[0];
      const data = coach.data();
      coachId = coach.id;
      coachRefCode = data.refCode;
      promoApplied = !!data.promoEnabled;
    }
  }

  if (!stripeEnabled) {
    return NextResponse.json({ message: "Stripe non configuré", demoMode: true }, { status: 503 });
  }

  const price = getPriceId(payload.planSelected, promoApplied);
  if (!price) return NextResponse.json({ message: "Price ID manquant" }, { status: 500 });

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/success`,
    cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/cancel`,
    customer_email: email,
    line_items: [{ price, quantity: 1 }],
    metadata: {
      uid: decoded.uid,
      email,
      planSelected: payload.planSelected,
      promoApplied: String(promoApplied),
      coachId: coachId || "",
      coachRefCode: coachRefCode || ""
    }
  });

  await adminDb.collection("referrals").doc(session.id).set({
    uid: decoded.uid,
    email,
    coachId,
    coachRefCode,
    planSelected: payload.planSelected,
    promoApplied,
    stripeCheckoutSessionId: session.id,
    stripeSubscriptionId: null,
    amount: 0,
    currency: "eur",
    createdAt: new Date(),
    paidAt: null,
    status: "pending"
  }, { merge: true });

  return NextResponse.json({ url: session.url });
}
