"use client";

import RoleGuard from "@/components/RoleGuard";
import UserManager from "@/components/admin/UserManager";

export default function AdminManagersPage() {
  return (
    <RoleGuard allow={["admin"]}>
      <UserManager kind="manager" />
    </RoleGuard>
  );
}