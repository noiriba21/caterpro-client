"use client";

import { Suspense } from "react";
import RoleGuard from "@/components/RoleGuard";
import PackagesExplorer from "@/components/PackagesExplorer";
import PackageSkeleton from "@/components/PackageSkeleton";

export default function CustomerPackagesPage() {
  return (
    <RoleGuard allow={["customer"]}>
      <div>
        <h1 className="font-display text-3xl font-semibold">Explore Catering Packages</h1>
        <p className="mt-1 mb-6 text-base-content/70">
          Pick a package, view its full menu and send a booking request.
        </p>
        <Suspense
          fallback={
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <PackageSkeleton key={i} />
              ))}
            </div>
          }
        >
          <PackagesExplorer />
        </Suspense>
      </div>
    </RoleGuard>
  );
}