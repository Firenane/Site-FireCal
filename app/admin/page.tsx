"use client";
import { useEffect, useState } from "react";
import { clientAuth } from "@/lib/firebaseClient";
import { onAuthStateChanged } from "firebase/auth";

export default function AdminPage() {
  const [items, setItems] = useState<any[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const unsub = onAuthStateChanged(clientAuth, async (user) => {
      if (!user) return setError("Connexion requise");
      const idToken = await user.getIdToken();
      const res = await fetch("/api/admin/list", { method: "POST", body: JSON.stringify({ idToken }) });
      const data = await res.json();
      if (!res.ok) return setError(data.message || "Accès refusé");
      setItems(data.items);
    });
    return () => unsub();
  }, []);

  const exportCsv = async () => {
    const user = clientAuth.currentUser;
    if (!user) return;
    const idToken = await user.getIdToken();
    window.open(`/api/admin/export?idToken=${encodeURIComponent(idToken)}`, "_blank");
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dashboard Admin</h1>
      <button className="btn-fire" onClick={exportCsv}>Exporter CSV</button>
      {error && <p className="text-red-300">{error}</p>}
      <div className="overflow-x-auto glass p-4">
        <table className="w-full text-sm">
          <thead><tr><th>Email</th><th>Coach</th><th>Plan</th><th>Statut</th><th>Montant</th></tr></thead>
          <tbody>
            {items.map((it) => (
              <tr key={it.id} className="border-t border-white/10"><td>{it.email}</td><td>{it.coachRefCode || "-"}</td><td>{it.planSelected}</td><td>{it.status}</td><td>{it.amount}€</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
