"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Plus, Search } from "lucide-react";
import Avatar from "@/components/Avatar";
import Modal from "@/components/Modal";
import ConfirmDialog from "@/components/ConfirmDialog";
import DataState from "@/components/dashboard/DataState";
import { StatusBadge } from "@/components/StatusBadge";
import useApi from "@/lib/useApi";
import { apiFetch } from "@/lib/api";
import { formatBDT, formatDate } from "@/lib/format";

function ActiveBadge({ status }) {
  const on = status !== "inactive";
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
        on ? "bg-success/15 text-success" : "bg-error/15 text-error"
      }`}
    >
      {on ? "Active" : "Inactive"}
    </span>
  );
}

export default function UserManager({ kind }) {
  const isManager = kind === "manager";
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const [detailId, setDetailId] = useState(null);
  const [roleChange, setRoleChange] = useState(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [authEmail, setAuthEmail] = useState("");
  const [busy, setBusy] = useState(false);

  const { data, error, loading, reload } = useApi(
    `/api/admin/users?role=${kind}${search ? `&search=${encodeURIComponent(search)}` : ""}`
  );
  const detail = useApi(detailId ? `/api/admin/users/${detailId}` : null);

  const act = async (fn, okMsg) => {
    try {
      await fn();
      toast.success(okMsg);
      await reload();
      return true;
    } catch (e) {
      toast.error(e.message);
      return false;
    }
  };

  const toggleStatus = (u) =>
    act(
      () =>
        apiFetch(`/api/admin/users/${u._id}/status`, {
          method: "PATCH",
          body: JSON.stringify({ status: u.status === "inactive" ? "active" : "inactive" }),
        }),
      "Status updated"
    );

  const confirmRole = async () => {
    setBusy(true);
    await act(
      () =>
        apiFetch(`/api/admin/users/${roleChange.user._id}/role`, {
          method: "PATCH",
          body: JSON.stringify({ role: roleChange.role }),
        }),
      "Role updated"
    );
    setBusy(false);
    setRoleChange(null);
  };

  const authorize = async (e) => {
    e.preventDefault();
    setBusy(true);
    const ok = await act(
      () =>
        apiFetch("/api/admin/managers/authorize", {
          method: "POST",
          body: JSON.stringify({ email: authEmail }),
        }),
      "Manager authorized"
    );
    setBusy(false);
    if (ok) {
      setAuthOpen(false);
      setAuthEmail("");
    }
  };

  const d = detail.data;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold">
            {isManager ? "Catering Managers" : "Customers"}
          </h1>
          <p className="mt-1 text-base-content/70">
            {isManager
              ? "Authorize managers and activate or deactivate their accounts."
              : "Search customers and change their role."}
          </p>
        </div>
        {isManager && (
          <button className="btn btn-primary" onClick={() => setAuthOpen(true)}>
            <Plus size={18} /> Authorize manager
          </button>
        )}
      </div>

      <form
        className="mt-6 flex max-w-md gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          setSearch(input.trim());
        }}
      >
        <label className="input w-full">
          <Search size={16} className="opacity-60" />
          <input
            placeholder="Search by name or email"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </label>
        <button className="btn btn-primary">Search</button>
      </form>

      <div className="mt-6">
        <DataState
          loading={loading}
          error={error}
          empty={data && data.length === 0}
          emptyTitle="No users found"
        >
          <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100">
            <table className="table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Phone</th>
                  <th>Joined</th>
                  {isManager && <th>Packages</th>}
                  <th>Bookings</th>
                  <th>Status</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {(data || []).map((u) => (
                  <tr key={u._id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <Avatar user={u} size={36} />
                        <div>
                          <p className="font-medium">{isManager ? u.businessName || u.name : u.name}</p>
                          <p className="text-xs text-base-content/60">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td>{u.phone || "-"}</td>
                    <td className="whitespace-nowrap">{formatDate(u.createdAt)}</td>
                    {isManager && <td>{u.packages}</td>}
                    <td>{u.bookings}</td>
                    <td>
                      <ActiveBadge status={u.status} />
                    </td>
                    <td>
                      <div className="flex items-center justify-end gap-2">
                        <button className="btn btn-outline btn-sm" onClick={() => setDetailId(u._id)}>
                          Details
                        </button>
                        {isManager ? (
                          <button
                            className={`btn btn-sm ${u.status === "inactive" ? "btn-success" : "btn-outline btn-error"}`}
                            onClick={() => toggleStatus(u)}
                          >
                            {u.status === "inactive" ? "Activate" : "Deactivate"}
                          </button>
                        ) : (
                          <select
                            className="select select-sm w-32"
                            value="customer"
                            onChange={(e) => setRoleChange({ user: u, role: e.target.value })}
                            aria-label="Change role"
                          >
                            <option value="customer">Customer</option>
                            <option value="manager">Make Manager</option>
                            <option value="admin">Make Admin</option>
                          </select>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DataState>
      </div>

      <Modal open={!!detailId} title="User details" onClose={() => setDetailId(null)} wide>
        <DataState loading={detail.loading} error={detail.error}>
          {d && (
            <div>
              <div className="flex items-center gap-4">
                <Avatar user={d.user} size={56} />
                <div>
                  <p className="text-lg font-semibold">{d.user.name}</p>
                  <p className="text-sm text-base-content/60">
                    {d.user.email} · {d.user.phone || "no phone"}
                  </p>
                  {d.user.businessName && (
                    <p className="text-sm">
                      {d.user.businessName} {d.user.businessAddress && `· ${d.user.businessAddress}`}
                    </p>
                  )}
                </div>
              </div>

              {d.packages.length > 0 && (
                <>
                  <h4 className="mt-6 text-sm font-semibold uppercase tracking-widest text-primary">
                    Packages
                  </h4>
                  <ul className="mt-2 divide-y divide-base-300 text-sm">
                    {d.packages.map((p) => (
                      <li key={p._id} className="flex justify-between py-2">
                        <span>{p.name}</span>
                        <span className="text-base-content/60">
                          {formatBDT(p.pricePerPerson)} · {p.status}
                        </span>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              <h4 className="mt-6 text-sm font-semibold uppercase tracking-widest text-primary">
                Recent bookings
              </h4>
              {d.bookings.length === 0 ? (
                <p className="mt-2 text-sm text-base-content/70">No bookings.</p>
              ) : (
                <ul className="mt-2 divide-y divide-base-300 text-sm">
                  {d.bookings.map((b) => (
                    <li key={b._id} className="flex flex-wrap items-center justify-between gap-2 py-2">
                      <span>
                        {b.packageName} · {formatDate(b.eventDate)} · {formatBDT(b.totalAmount)}
                      </span>
                      <StatusBadge status={b.status} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </DataState>
      </Modal>

      <Modal open={authOpen} title="Authorize a catering manager" onClose={() => setAuthOpen(false)}>
        <form onSubmit={authorize} className="space-y-4">
          <p className="text-sm text-base-content/70">
            The person must already have a CaterPro account. Enter their email to make them a catering manager.
          </p>
          <input
            type="email"
            required
            className="input w-full"
            placeholder="manager@example.com"
            value={authEmail}
            onChange={(e) => setAuthEmail(e.target.value)}
          />
          <button className="btn btn-primary w-full" disabled={busy}>
            {busy ? <span className="loading loading-spinner loading-sm" /> : "Authorize"}
          </button>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!roleChange}
        title="Change this user's role?"
        text={`${roleChange?.user.name} will become ${roleChange?.role}.`}
        confirmLabel="Yes, change role"
        confirmClass="btn-primary"
        loading={busy}
        onConfirm={confirmRole}
        onCancel={() => setRoleChange(null)}
      />
    </div>
  );
}