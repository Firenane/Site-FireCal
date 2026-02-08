import { adminDb } from "@/lib/firebaseAdmin";

export async function upsertUser(uid: string, email: string) {
  await adminDb.collection("users").doc(uid).set(
    {
      email,
      createdAt: new Date(),
      stripeCustomerId: null,
      stripeSubscriptionId: null,
      subscriptionStatus: "none",
      currentPlan: null,
      isPremium: false,
      coachId: null,
      coachRefCode: null,
      promoApplied: false,
      lastPaymentAt: null
    },
    { merge: true }
  );
}
