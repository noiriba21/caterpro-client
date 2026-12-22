"use client";

import Link from "next/link";
import RoleGuard from "@/components/RoleGuard";
import { authClient } from "@/lib/auth-client";

export default function ManagerDashboard() {
  const { data: session } = authClient.useSession();
  return (
    <RoleGuard allow={["manager"]}>
      <div className="mx-auto max-w-3xl p-10">
        <h1 className="font-display text-3xl font-semibold">Catering Manager Dashboard</h1>
        <p className="mt-2">Welcome, {session?.user?.name}</p>
        <Link href="/" className="btn btn-outline mt-6">Back to Home</Link>
      </div>
    </RoleGuard>
  );
}