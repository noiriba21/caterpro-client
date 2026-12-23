"use client";

import { X } from "lucide-react";

export default function Modal({ open, title, onClose, children, wide = false }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-neutral/60 p-4">
      <div
        className={`max-h-[90vh] w-full overflow-y-auto rounded-box bg-base-100 p-6 shadow-xl ${
          wide ? "max-w-3xl" : "max-w-md"
        }`}
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <h3 className="font-display text-xl font-semibold">{title}</h3>
          <button className="btn btn-ghost btn-square btn-sm" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}