"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CalendarCheck,
  ClipboardList,
  Clock,
  Hourglass,
  PartyPopper,
  Wallet,
} from "lucide-react";
import RoleGuard from "@/components/RoleGuard";
import StatCard from "@/components/dashboard/StatCard";
import StatusChart from "@/components/dashboard/StatusChart";
import { StatusBadge } from "@/components/StatusBadge";
import { authClient } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api";
import { formatBDT, formatDate } from "@/lib/format";

function Overview() {
  const { data: session } = authClient.useSession();
  const [state, setState] = useState({ stats: null, bookings: null, error: "" });

  useEffect(() => {
    Promise.all([apiFetch("/api/stats/customer"), apiFetch("/api/bookings/my")])
      .then(([stats, bookings]) => setState({ stats, bookings, error: "" }))
      .catch((e) => setState({ stats: null, bookings: null, error: e.message }));
  }, []);

  const loading = !state.stats && !state.error;
  const s = state.stats;
  const firstName = session?.user?.name?.split(" ")[0] || "there";

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold">Welcome back, {firstName}</h1>
      <p className="mt-1 text-base-content/70">
        Here is a quick look at your catering bookings.
      </p>

      {state.error && (
        <p className="mt-6 rounded-lg bg-error/10 p-3 text-sm text-error">{state.error}</p>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="skeleton h-24 w-full" />
            ))
          : s && (
              <>
                <StatCard icon={ClipboardList} label="Total Bookings" value={s.total} />
                <StatCard
                  icon={Clock}
                  label="Pending Requests"
                  value={s.pending}
                  tone="bg-secondary/25 text-base-content"
                />
                <StatCard
                  icon={CalendarCheck}
                  label="Confirmed Bookings"
                  value={s.confirmed}
                  tone="bg-info/15 text-info"
                />
                <StatCard
                  icon={PartyPopper}
                  label="Completed Events"
                  value={s.completed}
                  tone="bg-success/15 text-success"
                />
                <StatCard
                  icon={Hourglass}
                  label="Awaiting Payment"
                  value={s.awaitingPayment}
                  tone="bg-secondary/25 text-base-content"
                />
                <StatCard
                  icon={Wallet}
                  label="Total Amount Paid"
                  value={formatBDT(s.totalPaid)}
                  tone="bg-accent/15 text-accent"
                />
              </>
            )}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="rounded-box border border-base-300 bg-base-100 p-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold">Recent bookings</h2>
            <Link href="/dashboard/customer/bookings" className="text-sm font-medium text-primary hover:underline">
              View all
            </Link>
          </div>

          {state.bookings && state.bookings.length === 0 && (
            <div className="py-10 text-center">
              <p className="text-base-content/70">You have not made any bookings yet.</p>
              <Link href="/packages" className="btn btn-primary btn-sm mt-4">
                Explore Catering Services
              </Link>
            </div>
          )}

          <ul className="mt-3 divide-y divide-base-300">
            {(state.bookings || []).slice(0, 5).map((b) => (
              <li key={b._id}>
                <Link
                  href={`/dashboard/customer/bookings/${b._id}`}
                  className="flex flex-wrap items-center justify-between gap-3 py-3 hover:bg-base-200/50"
                >
                  <div>
                    <p className="font-medium">{b.packageName}</p>
                    <p className="text-xs text-base-content/60">
                      {formatDate(b.eventDate)} · {b.guests} guests · {formatBDT(b.totalAmount)}
                    </p>
                  </div>
                  <StatusBadge status={b.status} />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-box border border-base-300 bg-base-100 p-5">
          <h2 className="font-display text-xl font-semibold">Booking status</h2>
          {s ? <StatusChart data={s.byStatus} /> : <div className="skeleton mt-4 h-64 w-full" />}
        </div>
      </div>
    </div>
  );
}

export default function CustomerOverviewPage() {
  return (
    <RoleGuard allow={["customer"]}>
      <Overview />
    </RoleGuard>
  );
}