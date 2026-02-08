export default function FlameLoader({ label = "Chargement..." }: { label?: string }) {
  return (
    <div className="inline-flex items-center gap-3 text-sm text-orange-200">
      <div className="flame-anim h-6 w-6 rounded-full bg-gradient-to-b from-orange-300 via-orange-500 to-red-500 shadow-glow" />
      <span>{label}</span>
    </div>
  );
}
