"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function RoleGuard({ allow, children }) {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const role = session?.user?.role || "customer";
  const allowed = !!session && allow.includes(role);

  useEffect(() => {
    if (isPending) return; // wait, so a page refresh does not bounce to /login
    if (!session) router.replace("/login");
    else if (!allow.includes(role)) router.replace("/unauthorized");
  }, [isPending, session, role, allow, router]);

  if (isPending || !allowed) {
    return (
      <div className="grid min-h-[60vh] place-items-center">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  return children;
}