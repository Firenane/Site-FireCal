export default function Footer() {
  return (
    <footer className="mx-auto mt-20 max-w-6xl border-t border-white/10 px-4 py-10 text-sm text-zinc-400">
      <p>© {new Date().getFullYear()} FireCal · Paiements sécurisés via Stripe.</p>
    </footer>
  );
}
