"use client";

import { X } from "lucide-react";
import { StatusBadge, PaymentBadge } from "@/components/StatusBadge";
import { formatBDT, formatDate, formatDateTime } from "@/lib/format";

function Info({ label, children }) {
  return (
    <div>
      <p className="text-xs text-base-content/60">{label}</p>
      <p className="font-medium">{children || "-"}</p>
    </div>
  );
}

export default function BookingDetailsModal({ booking: b, onClose }) {
  if (!b) return null;
  const snap = b.packageSnapshot || {};

  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-neutral/60 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-box bg-base-100 p-6 shadow-xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-2xl font-semibold">{b.packageName}</h3>
            <p className="text-sm text-base-content/60">
              Booking #{b._id.slice(-6).toUpperCase()}
            </p>
          </div>
          <button className="btn btn-ghost btn-square btn-sm" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <StatusBadge status={b.status} />
          <PaymentBadge booking={b} />
        </div>

        <h4 className="mt-6 text-sm font-semibold uppercase tracking-widest text-primary">Customer</h4>
        <div className="mt-2 grid gap-4 sm:grid-cols-3">
          <Info label="Name">{b.customerName}</Info>
          <Info label="Email">{b.customerEmail}</Info>
          <Info label="Phone">{b.customerPhone}</Info>
        </div>

        <h4 className="mt-6 text-sm font-semibold uppercase tracking-widest text-primary">Event</h4>
        <div className="mt-2 grid gap-4 sm:grid-cols-2">
          <Info label="Event type">{b.eventType}</Info>
          <Info label="Event date">{formatDate(b.eventDate)}</Info>
          <Info label="Location">{b.eventLocation}</Info>
          <Info label="Guests">{b.guests}</Info>
        </div>
        <div className="mt-3 rounded-lg bg-base-200 p-3 text-sm">
          <p className="text-xs text-base-content/60">Special instructions</p>
          <p>{b.specialInstructions || "None"}</p>
        </div>

        <h4 className="mt-6 text-sm font-semibold uppercase tracking-widest text-primary">
          Package and price
        </h4>
        <div className="mt-2 grid gap-4 sm:grid-cols-3">
          <Info label="Price per person">{formatBDT(b.pricePerPerson)}</Info>
          <Info label="Guests">{b.guests}</Info>
          <Info label="Total amount">{formatBDT(b.totalAmount)}</Info>
        </div>
        <p className="mt-2 text-xs text-base-content/60">
          Price is fixed by the package and cannot be changed per booking.
        </p>

        <p className="mt-4 text-sm font-medium">Included menu items</p>
        <ul className="mt-2 grid gap-2 sm:grid-cols-2">
          {(snap.menuItems || []).map((m) => (
            <li key={m.id} className="rounded-lg bg-base-200/60 p-3 text-sm">
              <p className="font-medium">{m.name}</p>
              <p className="text-xs text-base-content/60">{m.category}</p>
            </li>
          ))}
        </ul>

        <h4 className="mt-6 text-sm font-semibold uppercase tracking-widest text-primary">History</h4>
        <ul className="mt-2 space-y-2">
          {[...(b.statusHistory || [])].reverse().map((h, i) => (
            <li key={i} className="flex items-center justify-between text-sm">
              <StatusBadge status={h.status} />
              <span className="text-xs text-base-content/60">{formatDateTime(h.at)}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}