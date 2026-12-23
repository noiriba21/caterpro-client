"use client";

import { useEffect, useState } from "react";
import RoleGuard from "@/components/RoleGuard";
import TxnBadge from "@/components/TxnBadge";
import { apiFetch } from "@/lib/api";
import { formatBDT, formatDateTime } from "@/lib/format";

function History() {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    apiFetch("/api/payments/my").then(setRows).catch((e) => setError(e.message));
  }, []);

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold">Payment History</h1>
      {error && <p className="mt-4 text-error">{error}</p>}
      {!rows && !error && <div className="skeleton mt-6 h-40 w-full" />}
      {rows?.length === 0 && <p className="mt-6">No payments yet.</p>}
      {rows?.length > 0 && (
        <div className="mt-6 overflow-x-auto rounded-box border border-base-300 bg-base-100">
          <table className="table">
            <thead>
              <tr><th>Package</th><th>Amount</th><th>Status</th><th>Date</th><th>Transaction</th></tr>
            </thead>
            <tbody>
              {rows.map((t) => (
                <tr key={t._id}>
                  <td>{t.packageName}</td>
                  <td>{formatBDT(t.amount)}</td>
                  <td><TxnBadge status={t.status} /></td>
                  <td>{formatDateTime(t.createdAt)}</td>
                  <td className="text-xs">{t.transactionId || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default function CustomerPaymentsPage() {
  return (
    <RoleGuard allow={["customer"]}>
      <History />
    </RoleGuard>
  );
}