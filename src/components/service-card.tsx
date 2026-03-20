interface ServiceCardProps {
  title: string;
  description: string;
}

export function ServiceCard({ title, description }: ServiceCardProps) {
  return (
    <div className="rounded-2xl border border-[#D9E2F0] bg-white p-6 shadow-[0_8px_24px_rgba(31,42,120,0.06)] transition hover:shadow-[0_12px_32px_rgba(31,42,120,0.10)]">
      <h3 className="text-xl font-semibold text-[#111827]">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
    </div>
  );
}
