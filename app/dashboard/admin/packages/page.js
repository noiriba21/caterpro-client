"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Star } from "lucide-react";
import RoleGuard from "@/components/RoleGuard";
import Modal from "@/components/Modal";
import ConfirmDialog from "@/components/ConfirmDialog";
import DataState from "@/components/dashboard/DataState";
import useApi from "@/lib/useApi";
import { apiFetch } from "@/lib/api";
import { formatBDT } from "@/lib/format";

const STYLE = {
  active: "bg-success/15 text-success",
  inactive: "bg-secondary/25",
  hidden: "bg-error/15 text-error",
};

function ManageModal({ pkg, onClose, onSaved }) {
  const [f, setF] = useState({
    name: pkg.name,
    shortDescription: pkg.shortDescription,
    pricePerPerson: String(pkg.pricePerPerson),
    minGuests: String(pkg.minGuests),
    isFeatured: !!pkg.isFeatured,
    status: pkg.status,
  });
  const [saving, setSaving] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiFetch(`/api/admin/packages/${pkg._id}`, {
        method: "PATCH",
        body: JSON.stringify({
          ...f,
          pricePerPerson: Number(f.pricePerPerson),
          minGuests: Number(f.minGuests),
        }),
      });
      toast.success("Package updated");
      onSaved();
    } catch (err) {
      toast.error(err.message);
      setSaving(false);
    }
  };

  return (
    <Modal open title={pkg.name} onClose={onClose} wide>
      <p className="text-sm text-base-content/60">
        By {pkg.businessName} · {pkg.categoryName}
      </p>
      <form onSubmit={save} className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="mb-1 block text-sm font-medium">Name</label>
          <input className="input w-full" value={f.name} onChange={set("name")} />
        </div>
        <div className="sm:col-span-2">
          <label className="mb-1 block text-sm font-medium">Short description</label>
          <input className="input w-full" value={f.shortDescription} onChange={set("shortDescription")} />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Price per person</label>
          <input type="number" min="1" className="input w-full" value={f.pricePerPerson} onChange={set("pricePerPerson")} />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Minimum guests</label>
          <input type="number" min="1" className="input w-full" value={f.minGuests} onChange={set("minGuests")} />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Visibility</label>
          <select className="select w-full" value={f.status} onChange={set("status")}>
            <option value="active">Visible</option>
            <option value="hidden">Hidden by admin</option>
            <option value="inactive" disabled>
              Unavailable (set by manager)
            </option>
          </select>
        </div>
        <label className="flex cursor-pointer items-center gap-3 pt-6">
          <input
            type="checkbox"
            className="checkbox checkbox-primary"
            checked={f.isFeatured}
            onChange={(e) => setF({ ...f, isFeatured: e.target.checked })}
          />
          <span className="text-sm font-medium">Show on home page (featured)</span>
        </label>
        <div className="sm:col-span-2">
          <button className="btn btn-primary" disabled={saving}>
            {saving ? <span className="loading loading-spinner loading-sm" /> : "Save changes"}
          </button>
        </div>
      </form>

      <h4 className="mt-8 text-sm font-semibold uppercase tracking-widest text-primary">Description</h4>
      <p className="mt-2 text-sm text-base-content/80">{pkg.description}</p>

      <h4 className="mt-6 text-sm font-semibold uppercase tracking-widest text-primary">
        Menu items ({pkg.menuItems?.length || 0})
      </h4>
      <ul className="mt-2 grid gap-2 sm:grid-cols-2">
        {(pkg.menuItems || []).map((m) => (
          <li key={m.id} className="rounded-lg bg-base-200/60 p-3 text-sm">
            <p className="font-medium">{m.name}</p>
            <p className="text-xs text-base-content/60">{m.category}</p>
          </li>
        ))}
      </ul>
    </Modal>
  );
}

function Packages() {
  const [f, setF] = useState({ search: "", status: "", category: "" });
  const [applied, setApplied] = useState(f);
  const [managing, setManaging] = useState(null);
  const [removing, setRemoving] = useState(null);
  const [busy, setBusy] = useState(false);

  const query = new URLSearchParams(Object.entries(applied).filter(([, v]) => v)).toString();
  const { data, error, loading, reload } = useApi(`/api/admin/packages${query ? `?${query}` : ""}`);
  const cats = useApi("/api/categories");

  const toggleVisibility = async (p) => {
    try {
      await apiFetch(`/api/admin/packages/${p._id}`, {
        method: "PATCH",
        body: JSON.stringify({ status: p.status === "hidden" ? "active" : "hidden" }),
      });
      toast.success(p.status === "hidden" ? "Package is visible again" : "Package hidden");
      reload();
    } catch (e) {
      toast.error(e.message);
    }
  };

  const confirmRemove = async () => {
    setBusy(true);
    try {
      const r = await apiFetch(`/api/admin/packages/${removing._id}`, { method: "DELETE" });
      toast.success(r.message);
      setRemoving(null);
      reload();
    } catch (e) {
      toast.error(e.message);
    }
    setBusy(false);
  };

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold">All Packages</h1>
      <p className="mt-1 text-base-content/70">Review, update, hide or remove packages across the platform.</p>

      <form
        className="mt-6 grid gap-3 md:grid-cols-4"
        onSubmit={(e) => {
          e.preventDefault();
          setApplied(f);
        }}
      >
        <input
          className="input w-full"
          placeholder="Search by package name"
          value={f.search}
          onChange={(e) => setF({ ...f, search: e.target.value })}
        />
        <select className="select w-full" value={f.category} onChange={(e) => setF({ ...f, category: e.target.value })}>
          <option value="">All categories</option>
          {(cats.data || []).map((c) => (
            <option key={c._id} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
        <select className="select w-full" value={f.status} onChange={(e) => setF({ ...f, status: e.target.value })}>
          <option value="">All visibility</option>
          <option value="active">Visible</option>
          <option value="inactive">Unavailable</option>
          <option value="hidden">Hidden</option>
        </select>
        <button className="btn btn-primary">Apply filters</button>
      </form>

      <div className="mt-6">
        <DataState loading={loading} error={error} empty={data && data.length === 0} emptyTitle="No packages found">
          <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100">
            <table className="table">
              <thead>
                <tr>
                  <th>Package</th>
                  <th>Manager</th>
                  <th>Price / person</th>
                  <th>Min guests</th>
                  <th>Visibility</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {(data || []).map((p) => (
                  <tr key={p._id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <img src={p.image} alt="" className="h-12 w-16 shrink-0 rounded-lg bg-base-200 object-cover" />
                        <div>
                          <p className="flex items-center gap-1 font-medium">
                            {p.name} {p.isFeatured && <Star size={14} className="fill-secondary text-secondary" />}
                          </p>
                          <p className="text-xs text-base-content/60">{p.categoryName}</p>
                        </div>
                      </div>
                    </td>
                    <td>{p.businessName}</td>
                    <td className="whitespace-nowrap font-semibold">{formatBDT(p.pricePerPerson)}</td>
                    <td>{p.minGuests}</td>
                    <td>
                      <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold capitalize ${STYLE[p.status] || ""}`}>
                        {p.status}
                      </span>
                    </td>
                    <td>
                      <div className="flex justify-end gap-2">
                        <button className="btn btn-outline btn-sm" onClick={() => setManaging(p)}>
                          Manage
                        </button>
                        <button className="btn btn-outline btn-sm" onClick={() => toggleVisibility(p)}>
                          {p.status === "hidden" ? "Show" : "Hide"}
                        </button>
                        <button className="btn btn-outline btn-error btn-sm" onClick={() => setRemoving(p)}>
                          Remove
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DataState>
      </div>

      {managing && (
        <ManageModal
          pkg={managing}
          onClose={() => setManaging(null)}
          onSaved={() => {
            setManaging(null);
            reload();
          }}
        />
      )}

      <ConfirmDialog
        open={!!removing}
        title="Remove this package?"
        text={`${removing?.name || "This package"} will be removed from the website. Past bookings stay safe.`}
        confirmLabel="Yes, remove"
        loading={busy}
        onConfirm={confirmRemove}
        onCancel={() => setRemoving(null)}
      />
    </div>
  );
}

export default function AdminPackagesPage() {
  return (
    <RoleGuard allow={["admin"]}>
      <Packages />
    </RoleGuard>
  );
}