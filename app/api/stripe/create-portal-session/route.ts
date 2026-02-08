import { NextResponse } from "next/server";
import { verifyToken } from "@/lib/auth";
import { adminDb } from "@/lib/firebaseAdmin";
import { stripe, stripeEnabled } from "@/lib/stripe";

export async function POST(req: Request) {
  const { idToken } = await req.json();
  const decoded = await verifyToken(idToken);
  const user = (await adminDb.collection("users").doc(decoded.uid).get()).data();
  if (!stripeEnabled) return NextResponse.json({ message: "Stripe non configuré" }, { status: 503 });
  if (!user?.stripeCustomerId) return NextResponse.json({ message: "Aucun client Stripe" }, { status: 400 });

  const portal = await stripe.billingPortal.sessions.create({
    customer: user.stripeCustomerId,
    return_url: `${process.env.NEXT_PUBLIC_BASE_URL}/account`
  });

  return NextResponse.json({ url: portal.url });
}
