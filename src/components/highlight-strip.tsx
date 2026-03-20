interface HighlightStripProps {
  items: string[];
}

export function HighlightStrip({ items }: HighlightStripProps) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {items.map((item) => (
        <div
          key={item}
          className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm leading-7 text-slate-400"
        >
          {item}
        </div>
      ))}
    </div>
  );
}
