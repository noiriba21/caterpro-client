"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import RoleGuard from "@/components/RoleGuard";
import PackageForm from "@/components/manager/PackageForm";

export default function NewPackagePage() {
  return (
    <RoleGuard allow={["manager"]}>
      <div className="max-w-4xl">
        <Link
          href="/dashboard/manager/packages"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft size={16} /> Back to packages
        </Link>
        <h1 className="mt-4 mb-6 font-display text-3xl font-semibold">Create new package</h1>
        <PackageForm mode="create" />
      </div>
    </RoleGuard>
  );
}