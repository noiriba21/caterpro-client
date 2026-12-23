"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { apiFetch } from "@/lib/api";

export default function PayButton({ bookingId }) {
  const [loading, setLoading] = useState(false);

  const pay = async () => {
    setLoading(true);
    try {
      const { url } = await apiFetch("/api/payments/checkout", {
        method: "POST",
        body: JSON.stringify({ bookingId }),
      });
      window.location.href = url;
    } catch (e) {
      toast.error(e.message);
      setLoading(false);
    }
  };

  return (
    <button className="btn btn-primary mt-4 w-full" onClick={pay} disabled={loading}>
      {loading ? <span className="loading loading-spinner loading-sm" /> : "Pay Now"}
    </button>
  );
}