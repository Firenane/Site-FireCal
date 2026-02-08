"use client";
import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { clientAuth } from "@/lib/firebaseClient";

type AccountData = { email?: string; subscriptionStatus?: string; isPremium?: boolean; currentPlan?: string | null };

export default function AccountPage() {
  const [data, setData] = useState<AccountData>({});
  const [error, setError] = useState("");

  useEffect(() => {
    const unsub = onAuthStateChanged(clientAuth, async (user) => {
      if (!user) return;
      const idToken = await user.getIdToken();
      const res = await fetch("/api/account", { method: "POST", body: JSON.stringify({ idToken }) });
      const json = await res.json();
      setData(json);
    });
    return () => unsub();
  }, []);

  const openPortal = async () => {
    const user = clientAuth.currentUser;
    if (!user) return;
    const idToken = await user.getIdToken();
    const res = await fetch("/api/stripe/create-portal-session", { method: "POST", body: JSON.stringify({ idToken }) });
    const json = await res.json();
    if (!res.ok) setError(json.message);
    else window.location.href = json.url;
  };

  return (
    <div className="glass max-w-2xl space-y-4 p-8">
      <h1 className="text-3xl font-bold">Mon compte</h1>
      <p>Email: {data.email || "-"}</p>
      <p>Statut abonnement: {data.subscriptionStatus || "none"}</p>
      <p>Premium: {data.isPremium ? "Oui" : "Non"}</p>
      <p>Plan actuel: {data.currentPlan || "-"}</p>
      <button className="btn-fire" onClick={openPortal}>Gérer abonnement</button>
      {error && <p className="text-red-300">{error}</p>}
    </div>
  );
}
