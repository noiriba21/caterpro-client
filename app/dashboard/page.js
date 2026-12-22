"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

const destination = {
  admin: "/dashboard/admin",
  manager: "/dashboard/manager",
  customer: "/dashboard/customer",
};

export default function DashboardRedirect() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    if (isPending) return;
    if (!session) return router.replace("/login");
    router.replace(destination[session.user.role] || destination.customer);
  }, [isPending, session, router]);

  return (
    <div className="grid min-h-screen place-items-center">
      <span className="loading loading-spinner loading-lg text-primary" />
    </div>
  );
}