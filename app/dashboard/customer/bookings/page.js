"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { CalendarX } from "lucide-react";
import RoleGuard from "@/components/RoleGuard";
import EmptyState from "@/components/EmptyState";
import ConfirmDialog from "@/components/ConfirmDialog";
import { StatusBadge, PaymentBadge } from "@/components/StatusBadge";
import { apiFetch } from "@/lib/api";
import { formatBDT, formatDate } from "@/lib/format";

export default function MyBookingsPage() {
  const [state, setState] = useState({ data: null, error: "" });
  const [target, setTarget] = useState(null);
  const [cancelling, setCancelling] = useState(false);

  const load = useCallback(() => {
    return apiFetch("/api/bookings/my")
      .then((data) => setState({ data, error: "" }))
      .catch((e) => setState({ data: null, error: e.message }));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const loading = !state.data && !state.error;

  const confirmCancel = async () => {
    setCancelling(true);
    try {
      await apiFetch(`/api/bookings/${target._id}/cancel`, { method: "PATCH" });
      toast.success("Booking request cancelled");
      setTarget(null);
      await load();
    } catch (e) {
      toast.error(e.message);
    }
    setCancelling(false);
  };

  return (
    <RoleGuard allow={["customer"]}>
      <div>
        <h1 className="font-display text-3xl font-semibold">My Bookings</h1>
        <p className="mt-1 text-base-content/70">
          Track your catering requests and pay after your event is completed.
        </p>

        <div className="mt-6">
          {loading && (
            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="skeleton h-14 w-full" />
              ))}
            </div>
          )}

          {state.error && (
            <EmptyState title="Could not load bookings" text={state.error} />
          )}

          {state.data && state.data.length === 0 && (
            <EmptyState
              icon={CalendarX}
              title="No bookings yet"
              text="When you book a catering package, it will appear here."
            >
              <Link href="/packages" className="btn btn-primary btn-sm">
                Explore Catering Services
              </Link>
            </EmptyState>
          )}

          {state.data && state.data.length > 0 && (
            <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100">
              <table className="table">
                <thead>
                  <tr>
                    <th>Package</th>
                    <th>Event date</th>
                    <th>Guests</th>
                    <th>Total</th>
                    <th>Payment</th>
                    <th>Status</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {state.data.map((b) => (
                    <tr key={b._id}>
                      <td>
                        <p className="font-medium">{b.packageName}</p>
                        <p className="text-xs text-base-content/60">{b.eventType}</p>
                      </td>
                      <td className="whitespace-nowrap">{formatDate(b.eventDate)}</td>
                      <td>{b.guests}</td>
                      <td className="whitespace-nowrap font-semibold">
                        {formatBDT(b.totalAmount)}
                      </td>
                      <td>
                        <PaymentBadge booking={b} />
                      </td>
                      <td>
                        <StatusBadge status={b.status} />
                      </td>
                      <td>
                        <div className="flex justify-end gap-2">
                          <Link
                            href={`/dashboard/customer/bookings/${b._id}`}
                            className="btn btn-outline btn-sm"
                          >
                            View
                          </Link>
                          {b.status === "pending" && (
                            <button
                              className="btn btn-outline btn-error btn-sm"
                              onClick={() => setTarget(b)}
                            >
                              Cancel
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <ConfirmDialog
          open={!!target}
          title="Cancel this booking request?"
          text={`Your request for ${target?.packageName || "this package"} will be cancelled. This cannot be undone.`}
          confirmLabel="Yes, cancel it"
          loading={cancelling}
          onConfirm={confirmCancel}
          onCancel={() => setTarget(null)}
        />
      </div>
    </RoleGuard>
  );
}