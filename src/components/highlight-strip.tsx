interface HighlightStripProps {
  items: string[];
}

export function HighlightStrip({ items }: HighlightStripProps) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {items.map((item) => (
        <div
          key={item}
          className="rounded-2xl border border-[#D9E2F0] bg-white p-5 text-sm leading-7 text-slate-600 shadow-[0_8px_24px_rgba(31,42,120,0.05)]"
        >
          {item}
        </div>
      ))}
    </div>
  );
}
