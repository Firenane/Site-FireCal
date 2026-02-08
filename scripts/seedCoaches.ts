import { config } from "dotenv";
import { adminDb } from "../lib/firebaseAdmin";

config({ path: ".env.local" });

async function run() {
  const coaches = [
    { displayName: "Romain", refCode: "ROMAIN", promoEnabled: true },
    { displayName: "Coach Léa", refCode: "COACH-123", promoEnabled: false }
  ];

  for (const coach of coaches) {
    await adminDb.collection("coaches").add({ ...coach, createdAt: new Date() });
    console.log("Seeded", coach.refCode);
  }
}

run().catch(console.error);
