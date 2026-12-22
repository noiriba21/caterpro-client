"use client";

import { useEffect } from "react";
import toast from "react-hot-toast";
import { apiFetch } from "@/lib/api";

function messageFor(b, prev) {
  const [prevStatus, prevPay] = prev.split("|");
  if (b.paymentStatus === "paid" && prevPay !== "paid") {
    return { type: "success", text: `Payment received for ${b.packageName}. Thank you!` };
  }
  if (b.status === prevStatus) return null;
  switch (b.status) {
    case "confirmed":
      return { type: "success", text: `Good news! Your booking for ${b.packageName} was accepted.` };
    case "rejected":
      return { type: "error", text: `Your booking for ${b.packageName} was declined.` };
    case "preparation":
      return { type: "info", text: `${b.packageName}: the caterer has started preparing.` };
    case "in_progress":
      return { type: "info", text: `${b.packageName}: catering service is in progress.` };
    case "completed":
      return { type: "success", text: `${b.packageName} is completed. You can pay now.` };
    default:
      return null;
  }
}

export default function BookingNotifier({ userId }) {
  useEffect(() => {
    let cancelled = false;
    const storageKey = `caterpro:statuses:${userId}`;

    apiFetch("/api/bookings/my")
      .then((bookings) => {
        if (cancelled) return;
        let prev = null;
        try {
          prev = JSON.parse(localStorage.getItem(storageKey) || "null");
        } catch {}

        const next = {};
        bookings.forEach((b) => {
          next[b._id] = `${b.status}|${b.paymentStatus}`;
          if (prev && prev[b._id] && prev[b._id] !== next[b._id]) {
            const msg = messageFor(b, prev[b._id]);
            if (msg?.type === "success") toast.success(msg.text, { duration: 6000 });
            else if (msg?.type === "error") toast.error(msg.text, { duration: 6000 });
            else if (msg) toast(msg.text, { duration: 6000 });
          }
        });

        try {
          localStorage.setItem(storageKey, JSON.stringify(next));
        } catch {}
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [userId]);

  return null;
}