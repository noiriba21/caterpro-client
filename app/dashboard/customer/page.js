"use client";

import Link from "next/link";
import RoleGuard from "@/components/RoleGuard";
import { authClient } from "@/lib/auth-client";
import ServerCheck from "@/components/ServerCheck";

export default function CustomerDashboard() {
  const { data: session } = authClient.useSession();
  return (
    <RoleGuard allow={["customer"]}>
      <div className="mx-auto max-w-3xl p-10">
        <h1 className="font-display text-3xl font-semibold">Customer Dashboard</h1>
        <p className="mt-2">Welcome, {session?.user?.name}</p>
        <Link href="/" className="btn btn-outline mt-6">Back to Home</Link>
        <ServerCheck />
      </div>
    </RoleGuard>
  );
}