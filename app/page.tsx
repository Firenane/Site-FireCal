import Link from "next/link";
import GlassCard from "@/components/GlassCard";

const features = ["Scan repas instantané", "Coach de progression", "Plans nutrition IA", "Suivi simple au quotidien"];

export default function HomePage() {
  return (
    <div className="space-y-20">
      <section className="grid items-center gap-10 py-16 md:grid-cols-2">
        <div>
          <p className="mb-3 text-orange-300">Nutrition augmentée par l'IA</p>
          <h1 className="text-5xl font-black leading-tight">Atteins tes objectifs sans compter chaque gramme.</h1>
          <p className="mt-4 text-zinc-300">FireCal analyse, simplifie et te motive avec une expérience premium ultra fluide.</p>
          <div className="mt-8 flex gap-4">
            <Link className="btn-fire" href="/signup">Essayer FireCal</Link>
            <Link className="rounded-full border border-white/20 px-6 py-3" href="/pricing">Voir les plans</Link>
          </div>
        </div>
        <GlassCard className="p-8">
          <div className="mx-auto h-[460px] w-[240px] rounded-[2.5rem] border border-white/20 bg-zinc-900 p-4 shadow-glow">
            <div className="h-full rounded-[2rem] bg-gradient-to-b from-orange-500/20 to-zinc-900 p-4">
              <div className="h-24 rounded-xl bg-white/10" />
              <div className="mt-4 h-20 rounded-xl bg-white/10" />
              <div className="mt-4 h-36 rounded-xl bg-white/10" />
            </div>
          </div>
        </GlassCard>
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        {features.map((f) => (
          <GlassCard key={f}><p className="font-medium">{f}</p></GlassCard>
        ))}
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {["1. Tu choisis ton plan", "2. Tu scans tes repas", "3. FireCal adapte ton rythme"].map((step) => (
          <GlassCard key={step}><p>{step}</p></GlassCard>
        ))}
      </section>

      <section className="glass p-8">
        <h2 className="text-3xl font-bold">Pourquoi FireCal ?</h2>
        <p className="mt-3 text-zinc-300">Une stack intelligente qui relie IA, coaching et progression visible chaque semaine.</p>
      </section>

      <section className="glass p-8">
        <h2 className="text-3xl font-bold">FAQ</h2>
        <div className="mt-4 space-y-3 text-zinc-300">
          <p><strong>Est-ce sans engagement ?</strong> Oui, résiliation depuis ton espace compte.</p>
          <p><strong>Paiement sécurisé ?</strong> Oui, traité via Stripe.</p>
        </div>
      </section>
    </div>
  );
}
