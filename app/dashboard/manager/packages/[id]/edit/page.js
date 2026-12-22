"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import RoleGuard from "@/components/RoleGuard";
import EmptyState from "@/components/EmptyState";
import PackageForm from "@/components/manager/PackageForm";
import { apiFetch } from "@/lib/api";

function EditContent() {
  const { id } = useParams();
  const [state, setState] = useState({ id: null, data: null, error: "" });

  useEffect(() => {
    apiFetch(`/api/manager/packages/${id}`)
      .then((data) => setState({ id, data, error: "" }))
      .catch((e) => setState({ id, data: null, error: e.message }));
  }, [id]);

  const loading = state.id !== id;

  return (
    <div className="max-w-4xl">
      <Link
        href="/dashboard/manager/packages"
        className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
      >
        <ArrowLeft size={16} /> Back to packages
      </Link>
      <h1 className="mt-4 mb-6 font-display text-3xl font-semibold">Edit package</h1>

      {loading && <div className="skeleton h-96 w-full" />}
      {!loading && state.error && (
        <EmptyState title="Package not found" text={state.error} />
      )}
      {!loading && state.data && <PackageForm mode="edit" initial={state.data} />}
    </div>
  );
}

export default function EditPackagePage() {
  return (
    <RoleGuard allow={["manager"]}>
      <EditContent />
    </RoleGuard>
  );
}