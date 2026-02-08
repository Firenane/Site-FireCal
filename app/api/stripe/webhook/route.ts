import Stripe from "stripe";
import { headers } from "next/headers";
import { stripe } from "@/lib/stripe";
import { adminDb } from "@/lib/firebaseAdmin";

function statusPremium(status?: string) {
  return status === "active" || status === "trialing";
}

export async function POST(req: Request) {
  const body = await req.text();
  const sig = headers().get("stripe-signature") || "";
  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET || "");
  } catch {
    return new Response("Invalid signature", { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const m = session.metadata || {};
    const uid = m.uid;
    if (uid) {
      await adminDb.collection("users").doc(uid).set({
        email: m.email,
        stripeCustomerId: session.customer,
        stripeSubscriptionId: session.subscription,
        subscriptionStatus: "active",
        currentPlan: m.planSelected,
        isPremium: true,
        coachId: m.coachId || null,
        coachRefCode: m.coachRefCode || null,
        promoApplied: m.promoApplied === "true",
        lastPaymentAt: new Date()
      }, { merge: true });

      await adminDb.collection("referrals").doc(session.id).set({
        uid,
        email: m.email,
        coachId: m.coachId || null,
        coachRefCode: m.coachRefCode || null,
        planSelected: m.planSelected,
        promoApplied: m.promoApplied === "true",
        stripeCheckoutSessionId: session.id,
        stripeSubscriptionId: String(session.subscription || ""),
        amount: (session.amount_total || 0) / 100,
        currency: session.currency || "eur",
        paidAt: new Date(),
        status: "active"
      }, { merge: true });
    }
  }

  if (event.type === "customer.subscription.updated" || event.type === "customer.subscription.deleted") {
    const sub = event.data.object as Stripe.Subscription;
    const userSnap = await adminDb.collection("users").where("stripeSubscriptionId", "==", sub.id).limit(1).get();
    if (!userSnap.empty) {
      const uid = userSnap.docs[0].id;
      await adminDb.collection("users").doc(uid).set({
        subscriptionStatus: sub.status,
        isPremium: statusPremium(sub.status),
        currentPlan: userSnap.docs[0].data().currentPlan || null
      }, { merge: true });
    }
  }

  return new Response("ok", { status: 200 });
}
