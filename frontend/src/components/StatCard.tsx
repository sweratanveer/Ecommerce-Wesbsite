export default function StatCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: string | number;
  icon?: string;
}) {
  return (
    <div className="card-dark p-5 flex items-center justify-between">
      <div>
        <p className="text-charcoal-300 text-xs uppercase tracking-wide">{label}</p>
        <p className="text-2xl font-serif text-gold-500 mt-1">{value}</p>
      </div>
      {icon && <span className="text-3xl opacity-60">{icon}</span>}
    </div>
  );
}
