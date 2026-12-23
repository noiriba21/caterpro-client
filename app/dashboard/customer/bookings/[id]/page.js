"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import toast from "react-hot-toast";
import { ArrowLeft, CalendarDays, Info, MapPin, Users, Utensils } from "lucide-react";
import RoleGuard from "@/components/RoleGuard";
import EmptyState from "@/components/EmptyState";
import ConfirmDialog from "@/components/ConfirmDialog";
import { StatusBadge, PaymentBadge, STATUS_LABEL } from "@/components/StatusBadge";
import { apiFetch } from "@/lib/api";
import { formatBDT, formatDate, formatDateTime } from "@/lib/format";
import PayButton from "@/components/PayButton";

const STEPS = ["pending", "confirmed", "preparation", "in_progress", "completed"];

function Row({ icon: Icon, label, children }) {
  return (
    <div className="flex gap-3">
      <Icon size={18} className="mt-0.5 shrink-0 text-accent" />
      <div>
        <p className="text-xs text-base-content/60">{label}</p>
        <p className="font-medium">{children}</p>
      </div>
    </div>
  );
}

function Details() {
  const { id } = useParams();
  const [state, setState] = useState({ id: null, data: null, error: "" });
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [cancelling, setCancelling] = useState(false);

  const load = useCallback(() => {
    return apiFetch(`/api/bookings/${id}`)
      .then((data) => setState({ id, data, error: "" }))
      .catch((e) => setState({ id, data: null, error: e.message }));
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  const loading = state.id !== id;
  const b = state.data;

  const confirmCancel = async () => {
    setCancelling(true);
    try {
      await apiFetch(`/api/bookings/${id}/cancel`, { method: "PATCH" });
      toast.success("Booking request cancelled");
      setConfirmOpen(false);
      await load();
    } catch (e) {
      toast.error(e.message);
    }
    setCancelling(false);
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="skeleton h-10 w-1/2" />
        <div className="skeleton h-24 w-full" />
        <div className="skeleton h-72 w-full" />
      </div>
    );
  }

  if (state.error || !b) {
    return (
      <EmptyState title="Booking not found" text={state.error || "This booking is not available."}>
        <Link href="/dashboard/customer/bookings" className="btn btn-primary btn-sm">
          Back to my bookings
        </Link>
      </EmptyState>
    );
  }

  const snap = b.packageSnapshot || {};
  const closed = b.status === "rejected" || b.status === "cancelled";
  const current = STEPS.indexOf(b.status);

  return (
    <div>
      <Link
        href="/dashboard/customer/bookings"
        className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
      >
        <ArrowLeft size={16} /> Back to my bookings
      </Link>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold">{b.packageName}</h1>
          <p className="mt-1 text-sm text-base-content/60">
            Booking #{b._id.slice(-6).toUpperCase()}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <StatusBadge status={b.status} />
          {b.status === "pending" && (
            <button
              className="btn btn-outline btn-error btn-sm"
              onClick={() => setConfirmOpen(true)}
            >
              Cancel request
            </button>
          )}
        </div>
      </div>

      {/* Progress */}
      <div className="mt-6 rounded-box border border-base-300 bg-base-100 p-5">
        <h2 className="mb-4 font-display text-lg font-semibold">Event progress</h2>
        {closed ? (
          <div role="alert" className="alert alert-error alert-soft">
            <span>
              This booking was {b.status === "rejected" ? "declined by the caterer" : "cancelled"}.
            </span>
          </div>
        ) : (
          <ul className="steps steps-vertical w-full sm:steps-horizontal">
            {STEPS.map((s, i) => (
              <li key={s} className={`step ${i <= current ? "step-primary" : ""}`}>
                {STATUS_LABEL[s]}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {/* Package */}
          <div className="overflow-hidden rounded-box border border-base-300 bg-base-100">
            <div className="grid sm:grid-cols-3">
              {snap.image && (
                <img
                  src={snap.image}
                  alt={snap.name}
                  className="h-full min-h-40 w-full object-cover sm:col-span-1"
                />
              )}
              <div className="p-5 sm:col-span-2">
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                  {snap.categoryName || snap.category}
                </p>
                <h2 className="mt-1 font-display text-xl font-semibold">{snap.name}</h2>
                <p className="mt-2 text-sm text-base-content/70">{snap.shortDescription}</p>
                <p className="mt-3 text-sm">
                  Provided by <span className="font-semibold">{b.businessName}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Event details */}
          <div className="rounded-box border border-base-300 bg-base-100 p-5">
            <h2 className="mb-4 font-display text-lg font-semibold">Event details</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Row icon={CalendarDays} label="Event date">{formatDate(b.eventDate)}</Row>
              <Row icon={Users} label="Number of guests">{b.guests}</Row>
              <Row icon={MapPin} label="Event location">{b.eventLocation}</Row>
              <Row icon={Info} label="Event type">{b.eventType}</Row>
            </div>
            <div className="mt-4 rounded-lg bg-base-200 p-3 text-sm">
              <p className="text-xs text-base-content/60">Special instructions</p>
              <p>{b.specialInstructions || "None"}</p>
            </div>
          </div>

          {/* Menu */}
          <div className="rounded-box border border-base-300 bg-base-100 p-5">
            <h2 className="mb-4 font-display text-lg font-semibold">Included menu items</h2>
            {(snap.menuItems || []).length === 0 ? (
              <p className="text-sm text-base-content/70">No menu items were listed.</p>
            ) : (
              <ul className="grid gap-3 sm:grid-cols-2">
                {snap.menuItems.map((m) => (
                  <li key={m.id} className="flex items-start gap-3 rounded-lg bg-base-200/60 p-3">
                    <Utensils size={16} className="mt-1 shrink-0 text-accent" />
                    <div>
                      <p className="text-sm font-medium">{m.name}</p>
                      <p className="text-xs text-base-content/60">{m.category}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="space-y-6">
          {/* Price */}
          <div className="rounded-box border border-base-300 bg-base-100 p-5">
            <h2 className="mb-4 font-display text-lg font-semibold">Price summary</h2>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-base-content/70">Price per person</dt>
                <dd className="font-medium">{formatBDT(b.pricePerPerson)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-base-content/70">Guests</dt>
                <dd className="font-medium">{b.guests}</dd>
              </div>
              <div className="flex justify-between border-t border-base-300 pt-3 text-base">
                <dt className="font-semibold">Total amount</dt>
                <dd className="font-display text-xl font-semibold text-primary">
                  {formatBDT(b.totalAmount)}
                </dd>
              </div>
            </dl>
          </div>

          {/* Payment */}
          <div className="rounded-box border border-base-300 bg-base-100 p-5">
            <h2 className="mb-3 font-display text-lg font-semibold">Payment</h2>
            <PaymentBadge booking={b} />
            {b.paymentStatus === "paid" ? (
              <p className="mt-3 text-sm text-base-content/70">
                Transaction: {b.transactionId || "-"}
              </p>
            ) : b.status === "completed" ? (
              <p className="mt-3 text-sm text-base-content/70">
                Your event is completed. You can now pay the full amount.
              </p>
            ) : (
              <p className="mt-3 text-sm text-base-content/70">
                Payment opens after the caterer marks your event as Completed.
              </p>
            )}
            {b.status === "completed" && b.paymentStatus !== "paid" && <PayButton bookingId={b._id} />}
          </div>

          {/* History */}
          <div className="rounded-box border border-base-300 bg-base-100 p-5">
            <h2 className="mb-3 font-display text-lg font-semibold">Status history</h2>
            <ul className="space-y-3">
              {[...(b.statusHistory || [])].reverse().map((h, i) => (
                <li key={i} className="flex items-center justify-between gap-3 text-sm">
                  <StatusBadge status={h.status} />
                  <span className="text-xs text-base-content/60">{formatDateTime(h.at)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Cancel this booking request?"
        text="Your request will be cancelled. This cannot be undone."
        confirmLabel="Yes, cancel it"
        loading={cancelling}
        onConfirm={confirmCancel}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}

export default function BookingDetailsPage() {
  return (
    <RoleGuard allow={["customer"]}>
      <Details />
    </RoleGuard>
  );
}