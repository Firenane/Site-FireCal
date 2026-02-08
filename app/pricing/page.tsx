"use client";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { onAuthStateChanged } from "firebase/auth";
import { clientAuth } from "@/lib/firebaseClient";
import FlameLoader from "@/components/FlameLoader";
import { PRICE_TABLE } from "@/lib/pricing";

type Plan = "monthly" | "9mo" | "year";

export default function PricingPage() {
  const { register, getValues } = useForm<{ code: string }>();
  const [plan, setPlan] = useState<Plan>("monthly");
  const [promo, setPromo] = useState(false);
  const [coachName, setCoachName] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const price = useMemo(() => PRICE_TABLE[plan], [plan]);

  const verifyCode = async () => {
    setLoading(true); setMessage(""); setCoachName(null);
    const res = await fetch("/api/code/validate", { method: "POST", body: JSON.stringify({ code: getValues("code") }) });
    const data = await res.json();
    if (!res.ok) { setPromo(false); setMessage(data.message || "Code invalide"); setLoading(false); return; }
    setPromo(!!data.promoApplied);
    if (data.coach?.displayName) setCoachName(data.coach.displayName);
    setMessage("Code validé.");
    setLoading(false);
  };

  const checkout = async () => {
    setLoading(true); setMessage("");
    const user = clientAuth.currentUser || await new Promise<typeof clientAuth.currentUser>((resolve) => onAuthStateChanged(clientAuth, resolve, () => resolve(null)));
    if (!user) { setMessage("Connecte-toi avant de continuer."); setLoading(false); return; }
    const idToken = await user.getIdToken();
    const res = await fetch("/api/checkout/create-session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ planSelected: plan, code: getValues("code"), idToken })
    });
    const data = await res.json();
    if (!res.ok) { setMessage(data.message || "Erreur checkout"); setLoading(false); return; }
    window.location.href = data.url;
  };

  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-black">Choisis ton plan</h1>
      <div className="grid gap-4 md:grid-cols-3">
        {(["monthly", "9mo", "year"] as Plan[]).map((p) => (
          <button key={p} onClick={() => setPlan(p)} className={`glass p-5 text-left ${plan === p ? "border-orange-400" : ""}`}>
            <p className="font-semibold">{p === "monthly" ? "Mensuel" : p === "9mo" ? "6 mois" : "Annuel"}</p>
          </button>
        ))}
      </div>
      <div className="glass max-w-xl space-y-4 p-6">
        <input {...register("code")} placeholder="Code promo ou coach" className="w-full rounded-xl bg-white/5 p-3" />
        <button className="rounded-full border border-white/20 px-4 py-2" onClick={verifyCode}>Vérifier code</button>
        {coachName && <p className="inline-block rounded-full bg-orange-500/20 px-3 py-1 text-sm">Coach : {coachName}</p>}
        <p className="text-2xl font-bold">{promo ? <><span className="mr-2 text-zinc-400 line-through">{price.full.toFixed(2)} €</span>{price.promo.toFixed(2)} €</> : `${price.full.toFixed(2)} €`}</p>
        <button className="btn-fire" onClick={checkout} disabled={loading}>{loading ? <FlameLoader label="Préparation du checkout..." /> : "Continuer"}</button>
        {message && <p className="text-sm text-zinc-300">{message}</p>}
      </div>
    </div>
  );
}
