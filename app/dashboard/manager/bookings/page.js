"use client";

import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { ClipboardList } from "lucide-react";
import RoleGuard from "@/components/RoleGuard";
import EmptyState from "@/components/EmptyState";
import ConfirmDialog from "@/components/ConfirmDialog";
import BookingDetailsModal from "@/components/manager/BookingDetailsModal";
import { StatusBadge } from "@/components/StatusBadge";
import { apiFetch } from "@/lib/api";
import { formatBDT, formatDate } from "@/lib/format";

const TABS = [
  { key: "pending", label: "Pending", match: ["pending"] },
  { key: "accepted", label: "Accepted", match: ["confirmed", "preparation", "in_progress"] },
  { key: "completed", label: "Completed", match: ["completed"] },
  { key: "closed", label: "Rejected / Cancelled", match: ["rejected", "cancelled"] },
  { key: "all", label: "All", match: null },
];

function Requests() {
  const [state, setState] = useState({ data: null, error: "" });
  const [tab, setTab] = useState("pending");
  const [viewing, setViewing] = useState(null);
  const [action, setAction] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => {
    return apiFetch("/api/manager/bookings")
      .then((data) => setState({ data, error: "" }))
      .catch((e) => setState({ data: null, error: e.message }));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const loading = !state.data && !state.error;
  const current = TABS.find((t) => t.key === tab);
  const rows = (state.data || []).filter((b) => !current.match || current.match.includes(b.status));
  const countFor = (t) =>
    (state.data || []).filter((b) => !t.match || t.match.includes(b.status)).length;

  const confirmAction = async () => {
    setBusy(true);
    try {
      await apiFetch(`/api/manager/bookings/${action.booking._id}/decision`, {
        method: "PATCH",
        body: JSON.stringify({ action: action.type }),
      });
      toast.success(action.type === "accept" ? "Booking accepted" : "Booking rejected");
      setAction(null);
      await load();
    } catch (e) {
      toast.error(e.message);
    }
    setBusy(false);
  };

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold">Booking Requests</h1>
      <p className="mt-1 text-base-content/70">
        Review customer requests and accept or reject them based on your availability.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`btn btn-sm ${tab === t.key ? "btn-primary" : "btn-outline"}`}
          >
            {t.label} ({countFor(t)})
          </button>
        ))}
      </div>

      <div className="mt-6">
        {loading && <div className="skeleton h-48 w-full" />}
        {state.error && <EmptyState title="Could not load requests" text={state.error} />}

        {state.data && rows.length === 0 && (
          <EmptyState
            icon={ClipboardList}
            title="Nothing here"
            text="No booking requests match this filter yet."
          />
        )}

        {rows.length > 0 && (
          <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100">
            <table className="table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Event</th>
                  <th>Location</th>
                  <th>Guests</th>
                  <th>Package</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((b) => (
                  <tr key={b._id}>
                    <td>
                      <p className="font-medium">{b.customerName}</p>
                      <p className="text-xs text-base-content/60">{b.customerEmail}</p>
                    </td>
                    <td className="whitespace-nowrap">
                      <p>{b.eventType}</p>
                      <p className="text-xs text-base-content/60">{formatDate(b.eventDate)}</p>
                    </td>
                    <td className="max-w-48 truncate">{b.eventLocation}</td>
                    <td>{b.guests}</td>
                    <td>{b.packageName}</td>
                    <td className="whitespace-nowrap font-semibold">{formatBDT(b.totalAmount)}</td>
                    <td>
                      <StatusBadge status={b.status} />
                    </td>
                    <td>
                      <div className="flex justify-end gap-2">
                        <button className="btn btn-outline btn-sm" onClick={() => setViewing(b)}>
                          Details
                        </button>
                        {b.status === "pending" && (
                          <>
                            <button
                              className="btn btn-success btn-sm"
                              onClick={() => setAction({ booking: b, type: "accept" })}
                            >
                              Accept
                            </button>
                            <button
                              className="btn btn-outline btn-error btn-sm"
                              onClick={() => setAction({ booking: b, type: "reject" })}
                            >
                              Reject
                            </button>
                          </>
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

      <BookingDetailsModal booking={viewing} onClose={() => setViewing(null)} />

      <ConfirmDialog
        open={!!action}
        title={action?.type === "accept" ? "Accept this booking?" : "Reject this booking?"}
        text={
          action?.type === "accept"
            ? `The booking from ${action?.booking.customerName} will be confirmed. No payment is needed at this stage.`
            : `The booking from ${action?.booking.customerName} will be rejected. This cannot be undone.`
        }
        confirmLabel={action?.type === "accept" ? "Yes, accept" : "Yes, reject"}
        confirmClass={action?.type === "accept" ? "btn-success" : "btn-error"}
        loading={busy}
        onConfirm={confirmAction}
        onCancel={() => setAction(null)}
      />
    </div>
  );
}

export default function ManagerBookingsPage() {
  return (
    <RoleGuard allow={["manager"]}>
      <Requests />
    </RoleGuard>
  );
}