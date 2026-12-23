"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import RoleGuard from "@/components/RoleGuard";
import { apiFetch } from "@/lib/api";
import { formatBDT } from "@/lib/format";

function Result() {
  const sessionId = useSearchParams().get("session_id");
  const [state, setState] = useState({ data: null, error: "" });

  useEffect(() => {
    apiFetch("/api/payments/verify", { method: "POST", body: JSON.stringify({ sessionId }) })
      .then((data) => setState({ data, error: "" }))
      .catch((e) => setState({ data: null, error: e.message }));
  }, [sessionId]);

  if (state.error) return <p className="text-error">{state.error}</p>;
  if (!state.data) return <p>Verifying your payment...</p>;

  return (
    <div className="max-w-md rounded-box border border-base-300 bg-base-100 p-6">
      <h1 className="font-display text-2xl font-semibold text-success">Payment successful</h1>
      <p className="mt-2">
        {formatBDT(state.data.amount)} paid for {state.data.packageName}.
      </p>
      <Link href={`/dashboard/customer/bookings/${state.data.bookingId}`} className="btn btn-primary mt-4">
        View booking
      </Link>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <RoleGuard allow={["customer"]}>
      <Suspense fallback={<p>Loading...</p>}>
        <Result />
      </Suspense>
    </RoleGuard>
  );
}