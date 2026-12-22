import { SearchX } from "lucide-react";

export default function EmptyState({ title, text, icon: Icon = SearchX, children }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center rounded-box border border-dashed border-base-300 px-6 py-14 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-full bg-base-200 text-base-content/60">
        <Icon size={26} />
      </span>
      <h3 className="mt-4 font-display text-xl font-semibold">{title}</h3>
      {text && <p className="mt-2 text-sm text-base-content/70">{text}</p>}
      {children && <div className="mt-5">{children}</div>}
    </div>
  );
}