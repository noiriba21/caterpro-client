"use client";

import RoleGuard from "@/components/RoleGuard";
import UserManager from "@/components/admin/UserManager";

export default function AdminCustomersPage() {
  return (
    <RoleGuard allow={["admin"]}>
      <UserManager kind="customer" />
    </RoleGuard>
  );
}