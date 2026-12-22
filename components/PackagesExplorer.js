"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { Search } from "lucide-react";
import { getJson } from "@/lib/public-api";
import PackageCard from "./PackageCard";
import PackageSkeleton from "./PackageSkeleton";
import EmptyState from "./EmptyState";

const LIMIT = 6;

export default function PackagesExplorer() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const qs = searchParams.toString();

  const category = searchParams.get("category") || "";
  const sort = searchParams.get("sort") || "";
  const page = Number(searchParams.get("page")) || 1;

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") || "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") || "");
  const [categories, setCategories] = useState([]);
  const [state, setState] = useState({ key: null, data: null, error: "" });

  useEffect(() => {
    getJson("/api/categories")
      .then(setCategories)
      .catch(() => setCategories([]));
  }, []);

  // Every change in the URL asks the BACKEND for fresh results
  useEffect(() => {
    let cancelled = false;
    const params = new URLSearchParams(qs);
    params.set("limit", String(LIMIT));
    getJson(`/api/packages?${params.toString()}`)
      .then((data) => {
        if (!cancelled) setState({ key: qs, data, error: "" });
      })
      .catch((e) => {
        if (!cancelled) setState({ key: qs, data: null, error: e.message });
      });
    return () => {
      cancelled = true;
    };
  }, [qs]);

  const loading = state.key !== qs;
  const data = state.data;

  const update = (patch) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(patch).forEach(([k, v]) => {
      if (v === "" || v == null) params.delete(k);
      else params.set(k, v);
    });
    if (!("page" in patch)) params.delete("page");
    const q = params.toString();
    router.replace(q ? `${pathname}?${q}` : pathname, { scroll: false });
  };

  const applyFilters = (e) => {
    e.preventDefault();
    if (minPrice && maxPrice && Number(minPrice) > Number(maxPrice)) {
      return toast.error("Minimum price cannot be higher than maximum price");
    }
    update({ search: search.trim(), minPrice, maxPrice });
  };

  const clearFilters = () => {
    setSearch("");
    setMinPrice("");
    setMaxPrice("");
    router.replace(pathname, { scroll: false });
  };

  const goToPage = (p) => {
    update({ page: p === 1 ? "" : String(p) });
    document.getElementById("results")?.scrollIntoView({ behavior: "smooth" });
  };

  const hasFilters = !!(
    searchParams.get("search") ||
    category ||
    sort ||
    searchParams.get("minPrice") ||
    searchParams.get("maxPrice")
  );

  const countText = loading
    ? "Loading packages..."
    : state.error
    ? ""
    : `${data?.total ?? 0} catering package${data?.total === 1 ? "" : "s"} available`;

  return (
    <div>
      <form
        onSubmit={applyFilters}
        className="rounded-box border border-base-300 bg-base-100 p-4 sm:p-5"
      >
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-12">
          <label className="input w-full lg:col-span-4">
            <Search size={16} className="opacity-60" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by package name"
            />
          </label>

          <select
            className="select w-full lg:col-span-2"
            value={category}
            onChange={(e) => update({ category: e.target.value })}
            aria-label="Filter by category"
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c._id} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>

          <input
            type="number"
            min="0"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            placeholder="Min price"
            className="input w-full lg:col-span-2"
          />
          <input
            type="number"
            min="0"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder="Max price"
            className="input w-full lg:col-span-2"
          />

          <select
            className="select w-full lg:col-span-2"
            value={sort}
            onChange={(e) => update({ sort: e.target.value })}
            aria-label="Sort packages"
          >
            <option value="">Newest first</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-medium text-base-content/70">{countText}</p>
          <div className="flex gap-2">
            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="btn btn-ghost btn-sm"
              >
                Clear filters
              </button>
            )}
            <button type="submit" className="btn btn-primary btn-sm">
              Apply
            </button>
          </div>
        </div>
      </form>

      <div id="results" className="mt-8 scroll-mt-24">
        {loading && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <PackageSkeleton key={i} />
            ))}
          </div>
        )}

        {!loading && state.error && (
          <EmptyState title="Could not load packages" text={state.error} />
        )}

        {!loading && data && data.packages.length === 0 && (
          <EmptyState
            title="No packages found"
            text="Try changing or clearing your filters."
          >
            {hasFilters && (
              <button onClick={clearFilters} className="btn btn-primary btn-sm">
                Clear filters
              </button>
            )}
          </EmptyState>
        )}

        {!loading && data && data.packages.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.packages.map((pkg) => (
              <PackageCard key={pkg._id} pkg={pkg} />
            ))}
          </div>
        )}

        {!loading && data && data.totalPages > 1 && (
          <div className="mt-10 flex justify-center">
            <div className="join">
              <button
                className="join-item btn"
                disabled={page <= 1}
                onClick={() => goToPage(page - 1)}
              >
                «
              </button>
              {Array.from({ length: data.totalPages }).map((_, i) => (
                <button
                  key={i}
                  className={`join-item btn ${page === i + 1 ? "btn-primary" : ""}`}
                  onClick={() => goToPage(i + 1)}
                >
                  {i + 1}
                </button>
              ))}
              <button
                className="join-item btn"
                disabled={page >= data.totalPages}
                onClick={() => goToPage(page + 1)}
              >
                »
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}