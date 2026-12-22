export const formatBDT = (n) => `৳${Number(n || 0).toLocaleString("en-US")}`;

// "2027-01-10" -> "10 Jan 2027"
export const formatDate = (s) => {
  if (!s) return "-";
  const [y, m, d] = String(s).slice(0, 10).split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
};

// ISO timestamp -> "22 Dec 2026, 03:15 PM"
export const formatDateTime = (iso) => {
  if (!iso) return "-";
  return new Date(iso).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};