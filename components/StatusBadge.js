export const STATUS_LABEL = {
  pending: "Pending",
  confirmed: "Confirmed",
  preparation: "Preparation",
  in_progress: "In Progress",
  completed: "Completed",
  rejected: "Rejected",
  cancelled: "Cancelled",
};

const STYLE = {
  pending: "bg-secondary/25 text-base-content",
  confirmed: "bg-info/15 text-info",
  preparation: "bg-accent/15 text-accent",
  in_progress: "bg-primary/15 text-primary",
  completed: "bg-success/15 text-success",
  rejected: "bg-error/15 text-error",
  cancelled: "bg-error/15 text-error",
};

export function StatusBadge({ status }) {
  return (
    <span
      className={`inline-block whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
        STYLE[status] || "bg-base-200"
      }`}
    >
      {STATUS_LABEL[status] || status}
    </span>
  );
}

export function PaymentBadge({ booking }) {
  if (booking.paymentStatus === "paid") {
    return (
      <span className="inline-block rounded-full bg-success/15 px-3 py-1 text-xs font-semibold text-success">
        Paid
      </span>
    );
  }
  if (booking.status === "completed") {
    return (
      <span className="inline-block whitespace-nowrap rounded-full bg-secondary/25 px-3 py-1 text-xs font-semibold">
        Awaiting Payment
      </span>
    );
  }
  if (booking.status === "rejected" || booking.status === "cancelled") {
    return <span className="text-xs text-base-content/50">-</span>;
  }
  return <span className="text-xs text-base-content/60">Unpaid</span>;
}