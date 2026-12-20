import { ChefHat } from "lucide-react";

export default function Logo({ light = false }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-content">
        <ChefHat size={20} />
      </span>
      <span
        className={`font-display text-xl font-semibold ${
          light ? "text-white" : "text-base-content"
        }`}
      >
        Cater<span className={light ? "text-secondary" : "text-primary"}>Pro</span>
      </span>
    </span>
  );
}