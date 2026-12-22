"use client";

import { useEffect, useState } from "react";
import {
  CalendarCheck,
  ClipboardList,
  Hourglass,
  PartyPopper,
  UtensilsCrossed,
  Wallet,
  Receipt,
} from "lucide-react";
import RoleGuard from "@/components/RoleGuard";
import StatCard from "@/components/dashboard/StatCard";
import StatusChart from "@/components/dashboard/StatusChart";
import RevenueChart from "@/components/dashboard/RevenueChart";
import { authClient } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api";
import { formatBDT } from "@/lib/format";

function Overview() {
  const { data: session } = authClient.useSession();
  const [state, setState] = useState({ stats: null, error: "" });

  useEffect(() => {
    apiFetch("/api/stats/manager")
      .then((stats) => setState({ stats, error: "" }))
      .catch((e) => setState({ stats: null, error: e.message }));
  }, []);

  const s = state.stats;
  const loading = !s && !state.error;
  const maxBookings = Math.max(1, ...(s?.popular || []).map((p) => p.bookings));

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold">
        Welcome, {session?.user?.name?.split(" ")[0] || "there"}
      </h1>
      <p className="mt-1 text-base-content/70">Your catering business at a glance.</p>

      {state.error && (
        <p className="mt-6 rounded-lg bg-error/10 p-3 text-sm text-error">{state.error}</p>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => <div key={i} className="skeleton h-24 w-full" />)
          : s && (
              <>
                <StatCard icon={UtensilsCrossed} label="Total Catering Packages" value={s.totalPackages} />
                <StatCard icon={ClipboardList} label="Total Booking Requests" value={s.totalRequests} tone="bg-secondary/25 text-base-content" />
                <StatCard icon={CalendarCheck} label="Confirmed Bookings" value={s.confirmed} tone="bg-info/15 text-info" />
                <StatCard icon={PartyPopper} label="Completed Events" value={s.completed} tone="bg-success/15 text-success" />
                <StatCard icon={Wallet} label="Total Revenue" value={formatBDT(s.revenue)} tone="bg-accent/15 text-accent" />
                <StatCard icon={Hourglass} label="Completed Events Awaiting Payment" value={s.awaitingPayment} tone="bg-secondary/25 text-base-content" />
              </>
            )}
      </div>

      {s && (
        <div className="mt-6 rounded-box border border-base-300 bg-base-100 p-5">
          <h2 className="font-display text-xl font-semibold">Payment and revenue overview</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <StatCard icon={Wallet} label="Total Revenue Received" value={formatBDT(s.revenue)} tone="bg-success/15 text-success" />
            <StatCard icon={Receipt} label="Successful Transactions" value={s.successfulTransactions} />
            <StatCard icon={Hourglass} label="Pending Payments" value={formatBDT(s.awaitingAmount)} tone="bg-secondary/25 text-base-content" />
          </div>
        </div>
      )}

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-box border border-base-300 bg-base-100 p-5">
          <h2 className="font-display text-xl font-semibold">Monthly revenue</h2>
          {s ? <RevenueChart data={s.monthlyRevenue} /> : <div className="skeleton mt-4 h-64 w-full" />}
        </div>
        <div className="rounded-box border border-base-300 bg-base-100 p-5">
          <h2 className="font-display text-xl font-semibold">Booking status</h2>
          {s ? <StatusChart data={s.byStatus} /> : <div className="skeleton mt-4 h-64 w-full" />}
        </div>
      </div>

      <div className="mt-6 rounded-box border border-base-300 bg-base-100 p-5">
        <h2 className="font-display text-xl font-semibold">Most popular packages</h2>
        {s && s.popular.length === 0 && (
          <p className="mt-3 text-sm text-base-content/70">No bookings yet.</p>
        )}
        <ul className="mt-4 space-y-4">
          {(s?.popular || []).map((p) => (
            <li key={p.name}>
              <div className="flex justify-between text-sm">
                <span className="font-medium">{p.name}</span>
                <span className="text-base-content/60">{p.bookings} bookings</span>
              </div>
              <div className="mt-1 h-2 rounded-full bg-base-200">
                <div
                  className="h-2 rounded-full bg-primary"
                  style={{ width: `${(p.bookings / maxBookings) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function ManagerOverviewPage() {
  return (
    <RoleGuard allow={["manager"]}>
      <Overview />
    </RoleGuard>
  );
}