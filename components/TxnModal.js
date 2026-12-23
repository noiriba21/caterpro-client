"use client";

import Modal from "./Modal";
import TxnBadge from "./TxnBadge";
import { formatBDT, formatDateTime } from "@/lib/format";

export default function TxnModal({ txn, onClose }) {
  if (!txn) return null;
  const rows = [
    ["Transaction ID", txn.transactionId],
    ["Customer", `${txn.customerName} (${txn.customerEmail})`],
    ["Catering manager", txn.managerName],
    ["Package", txn.packageName],
    ["Amount", formatBDT(txn.amount)],
    ["Method", txn.method],
    ["Created", formatDateTime(txn.createdAt)],
    ["Paid at", txn.paidAt ? formatDateTime(txn.paidAt) : "-"],
  ];
  return (
    <Modal open title="Transaction details" onClose={onClose}>
      <TxnBadge status={txn.status} />
      <dl className="mt-4 space-y-3 text-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4">
            <dt className="text-base-content/60">{k}</dt>
            <dd className="break-all text-right font-medium">{v || "-"}</dd>
          </div>
        ))}
      </dl>
    </Modal>
  );
}