"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { UtensilsCrossed } from "lucide-react";
import { getJson } from "@/lib/public-api";
import SectionHeading from "../SectionHeading";
import PackageCard from "../PackageCard";
import PackageSkeleton from "../PackageSkeleton";
import EmptyState from "../EmptyState";
import Reveal from "../Reveal";

export default function FeaturedPackages() {
  const [state, setState] = useState({ data: null, error: "" });

  useEffect(() => {
    getJson("/api/packages?featured=true&limit=6")
      .then((d) => setState({ data: d.packages, error: "" }))
      .catch((e) => setState({ data: null, error: e.message }));
  }, []);

  const loading = !state.data && !state.error;

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Featured"
        title="Popular catering packages"
        subtitle="Hand-picked menus from our verified catering partners."
      />

      <div className="mt-12">
        {loading && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <PackageSkeleton key={i} />
            ))}
          </div>
        )}

        {state.error && (
          <EmptyState
            icon={UtensilsCrossed}
            title="Could not load packages"
            text={state.error}
          />
        )}

        {state.data && state.data.length === 0 && (
          <EmptyState
            icon={UtensilsCrossed}
            title="No packages yet"
            text="Catering partners are preparing their menus. Please check back soon."
          />
        )}

        {state.data && state.data.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {state.data.map((pkg, i) => (
              <Reveal key={pkg._id} delay={i * 0.08} className="h-full">
                <PackageCard pkg={pkg} />
              </Reveal>
            ))}
          </div>
        )}
      </div>

      <div className="mt-12 text-center">
        <Link href="/packages" className="btn btn-outline btn-lg">
          View All Catering Packages
        </Link>
      </div>
    </section>
  );
}