import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-bold text-orange-300">FireCal</Link>
        <div className="flex gap-5 text-sm text-zinc-300">
          <Link href="/pricing">Tarifs</Link>
          <Link href="/login">Connexion</Link>
          <Link href="/signup" className="btn-fire px-4 py-2">Essayer FireCal</Link>
        </div>
      </nav>
    </header>
  );
}
