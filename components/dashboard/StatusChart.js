"use client";

import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { STATUS_LABEL } from "../StatusBadge";

const COLORS = {
  pending: "#E8A33D",
  confirmed: "#3B7EA1",
  preparation: "#3F6B4F",
  in_progress: "#C2412D",
  completed: "#2E8B57",
  rejected: "#B3261E",
  cancelled: "#9C8F87",
};

export default function StatusChart({ data }) {
  const rows = (data || []).map((d) => ({
    name: STATUS_LABEL[d.status] || d.status,
    value: d.count,
    status: d.status,
  }));

  if (rows.length === 0) {
    return (
      <p className="grid h-64 place-items-center text-sm text-base-content/60">
        No data to show yet
      </p>
    );
  }

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={rows}
            dataKey="value"
            nameKey="name"
            innerRadius={55}
            outerRadius={85}
            paddingAngle={2}
          >
            {rows.map((r) => (
              <Cell key={r.status} fill={COLORS[r.status] || "#999999"} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}