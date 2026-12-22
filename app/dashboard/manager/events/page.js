"use client";

import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { PartyPopper } from "lucide-react";
import RoleGuard from "@/components/RoleGuard";
import EmptyState from "@/components/EmptyState";
import ConfirmDialog from "@/components/ConfirmDialog";
import BookingDetailsModal from "@/components/manager/BookingDetailsModal";
import { StatusBadge } from "@/components/StatusBadge";
import { apiFetch } from "@/lib/api";
import { formatBDT, formatDate } from "@/lib/format";

const TABS = [
  { key: "upcoming", label: "Upcoming", match: ["confirmed"] },
  { key: "ongoing", label: "Ongoing", match: ["preparation", "in_progress"] },
  { key: "completed", label: "Completed", match: ["completed"] },
];

const NEXT_STEP = {
  confirmed: { target: "preparation", label: "Start preparation" },
  preparation: { target: "in_progress", label: "Start service" },
  in_progress: { target: "completed", label: "Mark as completed" },
};

function Events() {
  const [state, setState] = useState({ data: null, error: "" });
  const [tab, setTab] = useState("upcoming");
  const [viewing, setViewing] = useState(null);
  const [step, setStep] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => {
    return apiFetch("/api/manager/bookings?group=events")
      .then((data) => setState({ data, error: "" }))
      .catch((e) => setState({ data: null, error: e.message }));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const loading = !state.data && !state.error;
  const current = TABS.find((t) => t.key === tab);
  const rows = (state.data || []).filter((b) => current.match.includes(b.status));
  const countFor = (t) => (state.data || []).filter((b) => t.match.includes(b.status)).length;

  const confirmStep = async () => {
    setBusy(true);
    try {
      await apiFetch(`/api/manager/bookings/${step._id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status: NEXT_STEP[step.status].target }),
      });
      toast.success("Event status updated");
      setStep(null);
      await load();
    } catch (e) {
      toast.error(e.message);
    }
    setBusy(false);
  };

  const isFinal = step && NEXT_STEP[step.status]?.target === "completed";

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold">Confirmed Events</h1>
      <p className="mt-1 text-base-content/70">
        Update event progress. Completing an event lets the customer pay.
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
        {state.error && <EmptyState title="Could not load events" text={state.error} />}

        {state.data && rows.length === 0 && (
          <EmptyState
            icon={PartyPopper}
            title="No events here"
            text="Events appear here after you accept booking requests."
          />
        )}

        {rows.length > 0 && (
          <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100">
            <table className="table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Date</th>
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
                      <p className="text-xs text-base-content/60">
                        {b.customerPhone || b.customerEmail}
                      </p>
                    </td>
                    <td className="whitespace-nowrap">{formatDate(b.eventDate)}</td>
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
                        {NEXT_STEP[b.status] && (
                          <button className="btn btn-primary btn-sm" onClick={() => setStep(b)}>
                            {NEXT_STEP[b.status].label}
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

      <BookingDetailsModal booking={viewing} onClose={() => setViewing(null)} />

      <ConfirmDialog
        open={!!step}
        title={step ? NEXT_STEP[step.status].label + "?" : ""}
        text={
          isFinal
            ? "After this, the customer can pay the full amount. You cannot undo it."
            : "The customer will see the updated progress."
        }
        confirmLabel="Yes, continue"
        confirmClass="btn-primary"
        loading={busy}
        onConfirm={confirmStep}
        onCancel={() => setStep(null)}
      />
    </div>
  );
}

export default function ManagerEventsPage() {
  return (
    <RoleGuard allow={["manager"]}>
      <Events />
    </RoleGuard>
  );
}