export default function BarList({ rows, unit = "bookings" }) {
  if (!rows.length) return <p className="mt-3 text-sm text-base-content/70">No data yet.</p>;
  const max = Math.max(1, ...rows.map((r) => r.value));
  return (
    <ul className="mt-4 space-y-4">
      {rows.map((r) => (
        <li key={r.name}>
          <div className="flex justify-between text-sm">
            <span className="font-medium">{r.name}</span>
            <span className="text-base-content/60">
              {r.value} {unit}
            </span>
          </div>
          <div className="mt-1 h-2 rounded-full bg-base-200">
            <div className="h-2 rounded-full bg-primary" style={{ width: `${(r.value / max) * 100}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}