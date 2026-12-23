"use client";

import { useState } from "react";
import { Hourglass, Receipt, Wallet } from "lucide-react";
import RoleGuard from "@/components/RoleGuard";
import TxnBadge from "@/components/TxnBadge";
import TxnModal from "@/components/TxnModal";
import StatCard from "@/components/dashboard/StatCard";
import DataState from "@/components/dashboard/DataState";
import useApi from "@/lib/useApi";
import { formatBDT, formatDate, formatDateTime } from "@/lib/format";

function Transactions() {
  const [status, setStatus] = useState("");
  const [viewing, setViewing] = useState(null);
  const { data, error, loading } = useApi(`/api/admin/transactions${status ? `?status=${status}` : ""}`);

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold">Transactions</h1>
      <p className="mt-1 text-base-content/70">Every payment on the platform, verified by the server.</p>

      <div className="mt-6">
        <DataState loading={loading} error={error}>
          {data && (
            <>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard icon={Wallet} label="Total Platform Revenue" value={formatBDT(data.revenue)} tone="bg-success/15 text-success" />
                <StatCard icon={Receipt} label="Successful" value={data.counts.paid} />
                <StatCard icon={Hourglass} label="Pending / Failed" value={`${data.counts.pending} / ${data.counts.failed}`} tone="bg-secondary/25 text-base-content" />
                <StatCard icon={Receipt} label="Refunded" value={data.counts.refunded} tone="bg-info/15 text-info" />
              </div>

              <div className="mt-6 flex items-center gap-3">
                <label className="text-sm font-medium">Filter by status</label>
                <select className="select select-sm w-40" value={status} onChange={(e) => setStatus(e.target.value)}>
                  <option value="">All</option>
                  <option value="paid">Successful</option>
                  <option value="pending">Pending</option>
                  <option value="failed">Failed</option>
                  <option value="refunded">Refunded</option>
                </select>
              </div>

              {data.transactions.length === 0 ? (
                <p className="mt-4 text-sm text-base-content/70">No transactions found.</p>
              ) : (
                <div className="mt-4 overflow-x-auto rounded-box border border-base-300 bg-base-100">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Customer</th>
                        <th>Catering manager</th>
                        <th>Amount</th>
                        <th>Method</th>
                        <th>Status</th>
                        <th>Date</th>
                        <th />
                      </tr>
                    </thead>
                    <tbody>
                      {data.transactions.map((t) => (
                        <tr key={t._id}>
                          <td>{t.customerName}</td>
                          <td>{t.managerName}</td>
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

              <h2 className="mt-10 font-display text-xl font-semibold">
                Completed bookings with pending customer payment
              </h2>
              {data.awaiting.length === 0 ? (
                <p className="mt-3 text-sm text-base-content/70">No bookings are waiting for payment.</p>
              ) : (
                <div className="mt-3 overflow-x-auto rounded-box border border-base-300 bg-base-100">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Customer</th>
                        <th>Package</th>
                        <th>Manager</th>
                        <th>Event date</th>
                        <th>Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.awaiting.map((b) => (
                        <tr key={b._id}>
                          <td>{b.customerName}</td>
                          <td>{b.packageName}</td>
                          <td>{b.businessName}</td>
                          <td className="whitespace-nowrap">{formatDate(b.eventDate)}</td>
                          <td className="font-semibold">{formatBDT(b.totalAmount)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}
        </DataState>
      </div>

      <TxnModal txn={viewing} onClose={() => setViewing(null)} />
    </div>
  );
}

export default function AdminTransactionsPage() {
  return (
    <RoleGuard allow={["admin"]}>
      <Transactions />
    </RoleGuard>
  );
}