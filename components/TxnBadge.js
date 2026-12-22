const STYLE = {
  pending: "bg-secondary/25 text-base-content",
  paid: "bg-success/15 text-success",
  failed: "bg-error/15 text-error",
  refunded: "bg-info/15 text-info",
};

export default function TxnBadge({ status }) {
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold capitalize ${
        STYLE[status] || "bg-base-200"
      }`}
    >
      {status}
    </span>
  );
}