"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Flag } from "lucide-react";
import RoleGuard from "@/components/RoleGuard";
import Modal from "@/components/Modal";
import BookingDetailsModal from "@/components/manager/BookingDetailsModal";
import DataState from "@/components/dashboard/DataState";
import { StatusBadge, PaymentBadge, STATUS_LABEL } from "@/components/StatusBadge";
import useApi from "@/lib/useApi";
import { apiFetch } from "@/lib/api";
import { formatBDT, formatDate } from "@/lib/format";

function Bookings() {
  const empty = { search: "", managerId: "", eventDate: "", paymentStatus: "", status: "" };
  const [f, setF] = useState(empty);
  const [applied, setApplied] = useState(empty);
  const [viewing, setViewing] = useState(null);
  const [action, setAction] = useState(null);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);

  const query = new URLSearchParams(Object.entries(applied).filter(([, v]) => v)).toString();
  const { data, error, loading, reload } = useApi(`/api/admin/bookings${query ? `?${query}` : ""}`);
  const managers = useApi("/api/admin/users?role=manager");

  const run = async (b, type, text = "") => {
    setBusy(true);
    try {
      await apiFetch(`/api/admin/bookings/${b._id}/admin`, {
        method: "PATCH",
        body: JSON.stringify({ action: type, note: text }),
      });
      toast.success("Booking updated");
      setAction(null);
      setNote("");
      reload();
    } catch (e) {
      toast.error(e.message);
    }
    setBusy(false);
  };

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold">All Bookings</h1>
      <p className="mt-1 text-base-content/70">Monitor every booking and handle reported or suspicious ones.</p>

      <form
        className="mt-6 grid gap-3 md:grid-cols-3 xl:grid-cols-6"
        onSubmit={(e) => {
          e.preventDefault();
          setApplied(f);
        }}
      >
        <input className="input w-full" placeholder="Customer name" value={f.search} onChange={set("search")} />
        <select className="select w-full" value={f.managerId} onChange={set("managerId")}>
          <option value="">All managers</option>
          {(managers.data || []).map((m) => (
            <option key={m._id} value={m._id}>
              {m.businessName || m.name}
            </option>
          ))}
        </select>
        <input type="date" className="input w-full" value={f.eventDate} onChange={set("eventDate")} />
        <select className="select w-full" value={f.paymentStatus} onChange={set("paymentStatus")}>
          <option value="">Any payment</option>
          <option value="paid">Paid</option>
          <option value="unpaid">Unpaid</option>
        </select>
        <select className="select w-full" value={f.status} onChange={set("status")}>
          <option value="">Any status</option>
          {Object.entries(STATUS_LABEL).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
        <div className="flex gap-2">
          <button className="btn btn-primary flex-1">Apply</button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              setF(empty);
              setApplied(empty);
            }}
          >
            Clear
          </button>
        </div>
      </form>

      <div className="mt-6">
        <DataState loading={loading} error={error} empty={data && data.length === 0} emptyTitle="No bookings found">
          <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100">
            <table className="table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Package / Manager</th>
                  <th>Event date</th>
                  <th>Total</th>
                  <th>Payment</th>
                  <th>Status</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {(data || []).map((b) => (
                  <tr key={b._id} className={b.flagged ? "bg-error/5" : ""}>
                    <td>
                      <p className="flex items-center gap-1 font-medium">
                        {b.customerName} {b.flagged && <Flag size={14} className="text-error" />}
                      </p>
                      <p className="text-xs text-base-content/60">{b.customerEmail}</p>
                    </td>
                    <td>
                      <p>{b.packageName}</p>
                      <p className="text-xs text-base-content/60">{b.businessName}</p>
                    </td>
                    <td className="whitespace-nowrap">{formatDate(b.eventDate)}</td>
                    <td className="whitespace-nowrap font-semibold">{formatBDT(b.totalAmount)}</td>
                    <td>
                      <PaymentBadge booking={b} />
                    </td>
                    <td>
                      <StatusBadge status={b.status} />
                    </td>
                    <td>
                      <div className="flex flex-wrap justify-end gap-2">
                        <button className="btn btn-outline btn-sm" onClick={() => setViewing(b)}>
                          Details
                        </button>
                        {b.flagged ? (
                          <button className="btn btn-outline btn-sm" onClick={() => run(b, "unflag")}>
                            Unflag
                          </button>
                        ) : (
                          <button className="btn btn-outline btn-sm" onClick={() => setAction({ b, type: "flag" })}>
                            Flag
                          </button>
                        )}
                        {["pending", "confirmed", "preparation", "in_progress"].includes(b.status) &&
                          b.paymentStatus === "unpaid" && (
                            <button
                              className="btn btn-outline btn-error btn-sm"
                              onClick={() => setAction({ b, type: "cancel" })}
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
        </DataState>
      </div>

      <BookingDetailsModal booking={viewing} onClose={() => setViewing(null)} />

      <Modal
        open={!!action}
        title={action?.type === "flag" ? "Flag this booking" : "Cancel this booking"}
        onClose={() => setAction(null)}
      >
        <p className="text-sm text-base-content/70">
          {action?.type === "flag"
            ? "Mark this booking as reported or suspicious. Add a short note for the record."
            : "The booking will be cancelled and the customer will see it as cancelled."}
        </p>
        <textarea
          rows={3}
          className="textarea mt-3 w-full"
          placeholder="Note (optional)"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
        <button
          className={`btn mt-4 w-full ${action?.type === "flag" ? "btn-primary" : "btn-error"}`}
          disabled={busy}
          onClick={() => run(action.b, action.type, note)}
        >
          {busy ? <span className="loading loading-spinner loading-sm" /> : "Confirm"}
        </button>
      </Modal>
    </div>
  );
}

export default function AdminBookingsPage() {
  return (
    <RoleGuard allow={["admin"]}>
      <Bookings />
    </RoleGuard>
  );
}