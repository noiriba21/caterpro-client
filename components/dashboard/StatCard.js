export default function StatCard({ icon: Icon, label, value, tone = "bg-primary/10 text-primary" }) {
  return (
    <div className="flex items-center gap-4 rounded-box border border-base-300 bg-base-100 p-5">
      <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${tone}`}>
        <Icon size={22} />
      </span>
      <div className="min-w-0">
        <p className="text-sm text-base-content/60">{label}</p>
        <p className="truncate font-display text-2xl font-semibold">{value}</p>
      </div>
    </div>
  );
}