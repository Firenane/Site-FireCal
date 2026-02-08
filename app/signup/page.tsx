"use client";
import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { clientAuth } from "@/lib/firebaseClient";
import { useRouter } from "next/navigation";
import FlameLoader from "@/components/FlameLoader";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  return (
    <form className="glass mx-auto max-w-md space-y-4 p-8" onSubmit={async (e) => {
      e.preventDefault(); setLoading(true); setError("");
      try { await createUserWithEmailAndPassword(clientAuth, email, password); router.push("/account"); }
      catch { setError("Création impossible. Utilise un mot de passe plus fort."); }
      finally { setLoading(false); }
    }}>
      <h1 className="text-2xl font-bold">Créer un compte</h1>
      <input className="w-full rounded-xl bg-white/5 p-3" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <input className="w-full rounded-xl bg-white/5 p-3" type="password" placeholder="Mot de passe" value={password} onChange={(e) => setPassword(e.target.value)} required />
      <button className="btn-fire w-full" disabled={loading}>{loading ? <FlameLoader label="Création..." /> : "Créer mon compte"}</button>
      {error && <p className="text-sm text-red-300">{error}</p>}
    </form>
  );
}
