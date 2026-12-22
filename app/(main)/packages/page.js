import { Suspense } from "react";
import PackagesExplorer from "@/components/PackagesExplorer";
import PackageSkeleton from "@/components/PackageSkeleton";


export const metadata = { title: "Catering Services | CaterPro" };

export default function PackagesPage() {
  return (
    <div>
      <section className="bg-neutral py-14 text-neutral-content">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-secondary">
            Catering services
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold">
            Find the perfect catering package
          </h1>
          <p className="mt-3 max-w-2xl text-neutral-content/70">
            Search, filter and compare packages from verified catering partners.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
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
    </div>
  );
}