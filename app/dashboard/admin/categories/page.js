"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Pencil, Plus, Trash2 } from "lucide-react";
import RoleGuard from "@/components/RoleGuard";
import Modal from "@/components/Modal";
import ConfirmDialog from "@/components/ConfirmDialog";
import ImageUploader from "@/components/ImageUploader";
import DataState from "@/components/dashboard/DataState";
import useApi from "@/lib/useApi";
import { apiFetch } from "@/lib/api";

function CategoryForm({ category, onClose, onSaved }) {
  const [f, setF] = useState({
    name: category?.name || "",
    description: category?.description || "",
    image: category?.image || "",
  });
  const [saving, setSaving] = useState(false);

  const save = async (e) => {
    e.preventDefault();
    if (f.name.trim().length < 2) return toast.error("Please enter a category name");
    setSaving(true);
    try {
      await apiFetch(category ? `/api/admin/categories/${category._id}` : "/api/admin/categories", {
        method: category ? "PUT" : "POST",
        body: JSON.stringify(f),
      });
      toast.success(category ? "Category updated" : "Category created");
      onSaved();
    } catch (err) {
      toast.error(err.message);
      setSaving(false);
    }
  };

  return (
    <Modal open title={category ? "Edit category" : "New category"} onClose={onClose}>
      <form onSubmit={save} className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium">Name</label>
          <input className="input w-full" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Description</label>
          <textarea rows={2} className="textarea w-full" value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} />
        </div>
        <ImageUploader label="Image" value={f.image} onChange={(url) => setF({ ...f, image: url })} />
        <button className="btn btn-primary w-full" disabled={saving}>
          {saving ? <span className="loading loading-spinner loading-sm" /> : "Save category"}
        </button>
      </form>
    </Modal>
  );
}

function Categories() {
  const { data, error, loading, reload } = useApi("/api/categories");
  const [editing, setEditing] = useState(undefined); // undefined = closed, null = new
  const [removing, setRemoving] = useState(null);
  const [busy, setBusy] = useState(false);

  const confirmRemove = async () => {
    setBusy(true);
    try {
      await apiFetch(`/api/admin/categories/${removing._id}`, { method: "DELETE" });
      toast.success("Category deleted");
      setRemoving(null);
      reload();
    } catch (e) {
      toast.error(e.message);
      setRemoving(null);
    }
    setBusy(false);
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold">Catering Categories</h1>
          <p className="mt-1 text-base-content/70">Create, edit and remove the categories customers can browse.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setEditing(null)}>
          <Plus size={18} /> Add category
        </button>
      </div>

      <div className="mt-6">
        <DataState loading={loading} error={error} empty={data && data.length === 0} emptyTitle="No categories yet">
          <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100">
            <table className="table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Description</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {(data || []).map((c) => (
                  <tr key={c._id}>
                    <td>
                      <div className="flex items-center gap-3">
                        {c.image && <img src={c.image} alt="" className="h-12 w-12 rounded-lg bg-base-200 object-cover" />}
                        <div>
                          <p className="font-medium">{c.name}</p>
                          <p className="text-xs text-base-content/60">{c.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="max-w-xs text-sm text-base-content/70">{c.description}</td>
                    <td>
                      <div className="flex justify-end gap-2">
                        <button className="btn btn-outline btn-sm" onClick={() => setEditing(c)}>
                          <Pencil size={14} /> Edit
                        </button>
                        <button className="btn btn-outline btn-error btn-sm" onClick={() => setRemoving(c)}>
                          <Trash2 size={14} />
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

      {editing !== undefined && (
        <CategoryForm
          category={editing}
          onClose={() => setEditing(undefined)}
          onSaved={() => {
            setEditing(undefined);
            reload();
          }}
        />
      )}

      <ConfirmDialog
        open={!!removing}
        title="Delete this category?"
        text={`${removing?.name || "This category"} will be deleted. Categories that still have packages cannot be deleted.`}
        confirmLabel="Yes, delete"
        loading={busy}
        onConfirm={confirmRemove}
        onCancel={() => setRemoving(null)}
      />
    </div>
  );
}

export default function AdminCategoriesPage() {
  return (
    <RoleGuard allow={["admin"]}>
      <Categories />
    </RoleGuard>
  );
}