"use client";

import { CalendarCheck, ChefHat, Hourglass, PartyPopper, UtensilsCrossed, Users, Wallet } from "lucide-react";
import RoleGuard from "@/components/RoleGuard";
import StatCard from "@/components/dashboard/StatCard";
import StatusChart from "@/components/dashboard/StatusChart";
import RevenueChart from "@/components/dashboard/RevenueChart";
import BarList from "@/components/dashboard/BarList";
import DataState from "@/components/dashboard/DataState";
import useApi from "@/lib/useApi";
import { formatBDT } from "@/lib/format";

function Overview() {
  const { data: s, error, loading } = useApi("/api/admin/stats");

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold">Admin Overview</h1>
      <p className="mt-1 text-base-content/70">Platform-wide numbers, calculated on the server.</p>

      <div className="mt-6">
        <DataState loading={loading} error={error}>
          {s && (
            <>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard icon={Users} label="Registered Customers" value={s.customers} />
                <StatCard icon={ChefHat} label="Catering Managers" value={s.managers} tone="bg-accent/15 text-accent" />
                <StatCard icon={UtensilsCrossed} label="Catering Packages" value={s.packages} tone="bg-secondary/25 text-base-content" />
                <StatCard icon={CalendarCheck} label="Total Bookings" value={s.totalBookings} tone="bg-info/15 text-info" />
                <StatCard icon={PartyPopper} label="Completed Events" value={s.completed} tone="bg-success/15 text-success" />
                <StatCard icon={Wallet} label="Total Revenue Received" value={formatBDT(s.revenue)} tone="bg-success/15 text-success" />
                <StatCard icon={Hourglass} label="Awaiting Payment" value={`${s.awaitingCount} · ${formatBDT(s.awaitingAmount)}`} tone="bg-secondary/25 text-base-content" />
              </div>

              <div className="mt-8 grid gap-6 lg:grid-cols-2">
                <div className="rounded-box border border-base-300 bg-base-100 p-5">
                  <h2 className="font-display text-xl font-semibold">Monthly revenue</h2>
                  <RevenueChart data={s.monthlyRevenue} />
                </div>
                <div className="rounded-box border border-base-300 bg-base-100 p-5">
                  <h2 className="font-display text-xl font-semibold">Booking status</h2>
                  <StatusChart data={s.byStatus} />
                </div>
                <div className="rounded-box border border-base-300 bg-base-100 p-5">
                  <h2 className="font-display text-xl font-semibold">Bookings per catering manager</h2>
                  <BarList rows={s.perManager} />
                </div>
                <div className="rounded-box border border-base-300 bg-base-100 p-5">
                  <h2 className="font-display text-xl font-semibold">Most popular packages</h2>
                  <BarList rows={s.popular} />
                </div>
              </div>
            </>
          )}
        </DataState>
      </div>
    </div>
  );
}

export default function AdminOverviewPage() {
  return (
    <RoleGuard allow={["admin"]}>
      <Overview />
    </RoleGuard>
  );
}