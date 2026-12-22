"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  BadgeCheck,
  Info,
  MapPin,
  Phone,
  Users,
  Utensils,
} from "lucide-react";
import { getJson } from "@/lib/public-api";
import { formatBDT } from "@/lib/format";
import EmptyState from "@/components/EmptyState";

const ORDER = ["Appetizer", "Main Course", "Dessert", "Beverage"];

export default function PackageDetailsPage() {
  const { id } = useParams();
  const [state, setState] = useState({ id: null, data: null, error: "" });
  const [active, setActive] = useState(0);

  useEffect(() => {
    let cancelled = false;
    getJson(`/api/packages/${id}`)
      .then((data) => {
        if (!cancelled) setState({ id, data, error: "" });
      })
      .catch((e) => {
        if (!cancelled) setState({ id, data: null, error: e.message });
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  const loading = state.id !== id;
  const pkg = state.data;

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <div className="skeleton aspect-[16/10] w-full" />
            <div className="skeleton h-8 w-2/3" />
            <div className="skeleton h-4 w-full" />
            <div className="skeleton h-4 w-5/6" />
          </div>
          <div className="skeleton h-72 w-full" />
        </div>
      </div>
    );
  }

  if (state.error || !pkg) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20">
        <EmptyState
          title="Package not found"
          text={state.error || "This package is not available."}
        >
          <Link href="/packages" className="btn btn-primary btn-sm">
            Browse all packages
          </Link>
        </EmptyState>
      </div>
    );
  }

  const images = [...new Set([pkg.image, ...(pkg.images || [])].filter(Boolean))];

  const groups = {};
  (pkg.menuItems || []).forEach((m) => {
    const key = m.category || "Other";
    if (!groups[key]) groups[key] = [];
    groups[key].push(m);
  });
  const rank = (n) => (ORDER.indexOf(n) === -1 ? 99 : ORDER.indexOf(n));
  const groupNames = Object.keys(groups).sort((a, b) => rank(a) - rank(b));

  const business = pkg.manager?.businessName || pkg.businessName;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/packages"
        className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
      >
        <ArrowLeft size={16} /> Back to all packages
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-3">
        {/* Left: details */}
        <div className="lg:col-span-2">
          <div className="overflow-hidden rounded-box bg-base-200">
            {images[active] && (
              <img
                src={images[active]}
                alt={pkg.name}
                className="aspect-[16/10] w-full object-cover"
              />
            )}
          </div>
          {images.length > 1 && (
            <div className="mt-3 flex gap-3">
              {images.map((src, i) => (
                <button
                  key={src}
                  onClick={() => setActive(i)}
                  className={`h-16 w-24 overflow-hidden rounded-lg border-2 ${
                    active === i ? "border-primary" : "border-transparent"
                  }`}
                >
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}

          <span className="mt-8 inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
            {pkg.categoryName || pkg.category}
          </span>
          <h1 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
            {pkg.name}
          </h1>
          <p className="mt-4 leading-relaxed text-base-content/80">
            {pkg.description}
          </p>

          {pkg.additionalInfo && (
            <div className="mt-6 flex gap-3 rounded-box bg-base-200 p-4">
              <Info size={20} className="mt-0.5 shrink-0 text-accent" />
              <p className="text-sm text-base-content/80">{pkg.additionalInfo}</p>
            </div>
          )}

          {/* Menu */}
          <h2 className="mt-12 font-display text-2xl font-semibold">
            What is included in the menu
          </h2>
          <p className="mt-1 text-sm text-base-content/70">
            {pkg.menuItems?.length || 0} items in this package
          </p>

          {groupNames.length === 0 && (
            <p className="mt-4 text-base-content/70">
              The menu for this package has not been added yet.
            </p>
          )}

          {groupNames.map((name) => (
            <div key={name} className="mt-6">
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
                {name}
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {groups[name].map((m) => (
                  <div
                    key={m.id}
                    className="flex h-full gap-4 rounded-box border border-base-300 bg-base-100 p-4"
                  >
                    {m.image ? (
                      <img
                        src={m.image}
                        alt={m.name}
                        className="h-20 w-20 shrink-0 rounded-xl object-cover"
                      />
                    ) : (
                      <span className="grid h-20 w-20 shrink-0 place-items-center rounded-xl bg-base-200 text-base-content/40">
                        <Utensils size={26} />
                      </span>
                    )}
                    <div className="min-w-0">
                      <h4 className="font-semibold">{m.name}</h4>
                      <p className="mt-1 text-sm text-base-content/70">
                        {m.description}
                      </p>
                      <span className="mt-2 inline-block rounded-full bg-base-200 px-2 py-0.5 text-xs">
                        {m.category}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Right: price + business */}
        <aside>
          <div className="space-y-5 lg:sticky lg:top-24">
            <div className="rounded-box border border-base-300 bg-base-100 p-6">
              <p className="text-sm text-base-content/60">Price per person</p>
              <p className="mt-1 text-4xl font-bold text-primary">
                {formatBDT(pkg.pricePerPerson)}
              </p>
              <ul className="mt-5 space-y-3 text-sm">
                <li className="flex items-center gap-2">
                  <Users size={16} className="text-accent" />
                  Minimum {pkg.minGuests} guests
                </li>
                <li className="flex items-center gap-2">
                  <BadgeCheck size={16} className="text-accent" />
                  Fixed price, no hidden charges
                </li>
                <li className="flex items-center gap-2">
                  <BadgeCheck size={16} className="text-accent" />
                  Pay only after the event is completed
                </li>
              </ul>
              <a href="#book" className="btn btn-primary btn-lg mt-6 w-full">
                Book This Package
              </a>
            </div>

            <div className="rounded-box border border-base-300 bg-base-100 p-6">
              <p className="text-sm text-base-content/60">Catering partner</p>
              <h3 className="mt-1 font-display text-xl font-semibold">{business}</h3>
              {pkg.manager?.businessDescription && (
                <p className="mt-2 text-sm text-base-content/70">
                  {pkg.manager.businessDescription}
                </p>
              )}
              <ul className="mt-4 space-y-2 text-sm text-base-content/80">
                {pkg.manager?.businessAddress && (
                  <li className="flex items-center gap-2">
                    <MapPin size={15} className="text-accent" />
                    {pkg.manager.businessAddress}
                  </li>
                )}
                {pkg.manager?.businessPhone && (
                  <li className="flex items-center gap-2">
                    <Phone size={15} className="text-accent" />
                    {pkg.manager.businessPhone}
                  </li>
                )}
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}