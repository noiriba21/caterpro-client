"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { Pencil, Plus, Trash2, UtensilsCrossed, X } from "lucide-react";
import RoleGuard from "@/components/RoleGuard";
import EmptyState from "@/components/EmptyState";
import ConfirmDialog from "@/components/ConfirmDialog";
import { apiFetch } from "@/lib/api";
import { formatBDT } from "@/lib/format";

function PackageStatus({ status }) {
  const map = {
    active: ["Active", "bg-success/15 text-success"],
    inactive: ["Unavailable", "bg-secondary/25 text-base-content"],
    hidden: ["Hidden by admin", "bg-error/15 text-error"],
  };
  const [label, style] = map[status] || [status, "bg-base-200"];
  return (
    <span className={`inline-block whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${style}`}>
      {label}
    </span>
  );
}

function MenuModal({ pkg, onClose }) {
  const groups = {};
  (pkg.menuItems || []).forEach((m) => {
    (groups[m.category] = groups[m.category] || []).push(m);
  });

  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-neutral/60 p-4">
      <div className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-box bg-base-100 p-6 shadow-xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-semibold">{pkg.name}</h3>
            <p className="text-sm text-base-content/60">
              {pkg.menuItems?.length || 0} menu items
            </p>
          </div>
          <button className="btn btn-ghost btn-sm btn-square" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        {Object.keys(groups).map((cat) => (
          <div key={cat} className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">{cat}</p>
            <ul className="mt-2 space-y-2">
              {groups[cat].map((m) => (
                <li key={m.id} className="rounded-lg bg-base-200/60 p-3">
                  <p className="text-sm font-medium">{m.name}</p>
                  {m.description && (
                    <p className="text-xs text-base-content/60">{m.description}</p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function PackagesList() {
  const [state, setState] = useState({ data: null, error: "" });
  const [menuPkg, setMenuPkg] = useState(null);
  const [target, setTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(() => {
    return apiFetch("/api/manager/packages")
      .then((data) => setState({ data, error: "" }))
      .catch((e) => setState({ data: null, error: e.message }));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const loading = !state.data && !state.error;

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      const res = await apiFetch(`/api/manager/packages/${target._id}`, { method: "DELETE" });
      toast.success(res.message);
      setTarget(null);
      await load();
    } catch (e) {
      toast.error(e.message);
    }
    setDeleting(false);
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold">Manage Packages</h1>
          <p className="mt-1 text-base-content/70">
            Create and update your catering packages and their menus.
          </p>
        </div>
        <Link href="/dashboard/manager/packages/new" className="btn btn-primary">
          <Plus size={18} /> Add new package
        </Link>
      </div>

      <div className="mt-6">
        {loading && (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="skeleton h-20 w-full" />
            ))}
          </div>
        )}

        {state.error && <EmptyState title="Could not load packages" text={state.error} />}

        {state.data && state.data.length === 0 && (
          <EmptyState
            icon={UtensilsCrossed}
            title="No packages yet"
            text="Create your first catering package so customers can book it."
          >
            <Link href="/dashboard/manager/packages/new" className="btn btn-primary btn-sm">
              Create a package
            </Link>
          </EmptyState>
        )}

        {state.data && state.data.length > 0 && (
          <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100">
            <table className="table">
              <thead>
                <tr>
                  <th>Package</th>
                  <th>Price / person</th>
                  <th>Min guests</th>
                  <th>Menu</th>
                  <th>Bookings</th>
                  <th>Status</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {state.data.map((p) => (
                  <tr key={p._id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <img
                          src={p.image}
                          alt=""
                          className="h-12 w-16 shrink-0 rounded-lg bg-base-200 object-cover"
                        />
                        <div>
                          <p className="font-medium">{p.name}</p>
                          <p className="text-xs text-base-content/60">{p.categoryName}</p>
                        </div>
                      </div>
                    </td>
                    <td className="whitespace-nowrap font-semibold">{formatBDT(p.pricePerPerson)}</td>
                    <td>{p.minGuests}</td>
                    <td>
                      <button className="btn btn-ghost btn-sm" onClick={() => setMenuPkg(p)}>
                        View ({p.menuItems?.length || 0})
                      </button>
                    </td>
                    <td>{p.bookingCount}</td>
                    <td>
                      <PackageStatus status={p.status} />
                    </td>
                    <td>
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/dashboard/manager/packages/${p._id}/edit`}
                          className="btn btn-outline btn-sm"
                        >
                          <Pencil size={14} /> Edit
                        </Link>
                        <button
                          className="btn btn-outline btn-error btn-sm"
                          onClick={() => setTarget(p)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {menuPkg && <MenuModal pkg={menuPkg} onClose={() => setMenuPkg(null)} />}

      <ConfirmDialog
        open={!!target}
        title="Delete this package?"
        text={
          target?.bookingCount > 0
            ? `${target.name} has ${target.bookingCount} booking(s). It will be removed from the website, but past bookings stay safe.`
            : `${target?.name || "This package"} will be permanently deleted.`
        }
        confirmLabel="Yes, delete"
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setTarget(null)}
      />
    </div>
  );
}

export default function ManagerPackagesPage() {
  return (
    <RoleGuard allow={["manager"]}>
      <PackagesList />
    </RoleGuard>
  );
}