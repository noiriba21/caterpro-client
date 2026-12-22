"use client";

import { useEffect, useState } from "react";
import { Hourglass, Receipt, Wallet, X } from "lucide-react";
import RoleGuard from "@/components/RoleGuard";
import EmptyState from "@/components/EmptyState";
import TxnBadge from "@/components/TxnBadge";
import StatCard from "@/components/dashboard/StatCard";
import { apiFetch } from "@/lib/api";
import { formatBDT, formatDate, formatDateTime } from "@/lib/format";

function TxnModal({ txn, onClose }) {
  if (!txn) return null;
  const rows = [
    ["Transaction ID", txn.transactionId],
    ["Customer", txn.customerName],
    ["Package", txn.packageName],
    ["Amount", formatBDT(txn.amount)],
    ["Method", txn.method],
    ["Created", formatDateTime(txn.createdAt)],
    ["Paid at", txn.paidAt ? formatDateTime(txn.paidAt) : "-"],
  ];
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-neutral/60 p-4">
      <div className="w-full max-w-md rounded-box bg-base-100 p-6 shadow-xl">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl font-semibold">Transaction details</h3>
          <button className="btn btn-ghost btn-square btn-sm" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>
        <div className="mt-3">
          <TxnBadge status={txn.status} />
        </div>
        <dl className="mt-4 space-y-3 text-sm">
          {rows.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4">
              <dt className="text-base-content/60">{k}</dt>
              <dd className="break-all text-right font-medium">{v || "-"}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

function Payments() {
  const [state, setState] = useState({ data: null, error: "" });
  const [viewing, setViewing] = useState(null);

  useEffect(() => {
    apiFetch("/api/manager/payments")
      .then((data) => setState({ data, error: "" }))
      .catch((e) => setState({ data: null, error: e.message }));
  }, []);

  const loading = !state.data && !state.error;
  const d = state.data;

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold">Payments and Revenue</h1>
      <p className="mt-1 text-base-content/70">
        Customers pay after you mark an event as completed. Payment status is verified by the server.
      </p>

      {state.error && (
        <p className="mt-6 rounded-lg bg-error/10 p-3 text-sm text-error">{state.error}</p>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => <div key={i} className="skeleton h-24 w-full" />)
          : d && (
              <>
                <StatCard icon={Wallet} label="Total Revenue Received" value={formatBDT(d.totals.received)} tone="bg-success/15 text-success" />
                <StatCard icon={Receipt} label="Successful Transactions" value={d.totals.successful} />
                <StatCard icon={Hourglass} label="Pending Payments" value={formatBDT(d.totals.pending)} tone="bg-secondary/25 text-base-content" />
                <StatCard icon={Hourglass} label="Bookings Awaiting Payment" value={d.totals.awaitingCount} tone="bg-secondary/25 text-base-content" />
              </>
            )}
      </div>

      {d && (
        <>
          <h2 className="mt-10 font-display text-xl font-semibold">
            Completed bookings awaiting customer payment
          </h2>
          {d.awaiting.length === 0 ? (
            <p className="mt-3 text-sm text-base-content/70">No bookings are waiting for payment.</p>
          ) : (
            <div className="mt-3 overflow-x-auto rounded-box border border-base-300 bg-base-100">
              <table className="table">
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Package</th>
                    <th>Event date</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {d.awaiting.map((b) => (
                    <tr key={b._id}>
                      <td>{b.customerName}</td>
                      <td>{b.packageName}</td>
                      <td className="whitespace-nowrap">{formatDate(b.eventDate)}</td>
                      <td className="font-semibold">{formatBDT(b.totalAmount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <h2 className="mt-10 font-display text-xl font-semibold">Transactions</h2>
          {d.transactions.length === 0 ? (
            <div className="mt-3">
              <EmptyState
                icon={Receipt}
                title="No transactions yet"
                text="Payments will appear here once customers pay for completed events."
              />
            </div>
          ) : (
            <div className="mt-3 overflow-x-auto rounded-box border border-base-300 bg-base-100">
              <table className="table">
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Amount</th>
                    <th>Method</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {d.transactions.map((t) => (
                    <tr key={t._id}>
                      <td>{t.customerName}</td>
                      <td className="font-semibold">{formatBDT(t.amount)}</td>
                      <td className="capitalize">{t.method}</td>
                      <td>
                        <TxnBadge status={t.status} />
                      </td>
                      <td className="whitespace-nowrap">{formatDateTime(t.createdAt)}</td>
                      <td className="text-right">
                        <button className="btn btn-outline btn-sm" onClick={() => setViewing(t)}>
                          Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      <TxnModal txn={viewing} onClose={() => setViewing(null)} />
    </div>
  );
}

export default function ManagerPaymentsPage() {
  return (
    <RoleGuard allow={["manager"]}>
      <Payments />
    </RoleGuard>
  );
}