/** Row of headline result pills, shown under a case study hero description. */
export function StatPills({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <ul className="mx-auto mt-7 flex max-w-3xl flex-wrap justify-center gap-3">
      {stats.map((s) => (
        <li
          key={s.label}
          className="flex items-center gap-2 rounded-full border border-gold/40 bg-white/[0.04] px-4 py-2 text-sm"
        >
          <span className="font-bold text-gold">{s.value}</span>
          <span className="text-foreground/80">{s.label}</span>
        </li>
      ))}
    </ul>
  );
}
