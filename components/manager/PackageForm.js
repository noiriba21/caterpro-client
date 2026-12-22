"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Plus, Trash2 } from "lucide-react";
import ImageUploader from "@/components/ImageUploader";
import { apiFetch } from "@/lib/api";
import { getJson } from "@/lib/public-api";

const FOOD_CATEGORIES = ["Appetizer", "Main Course", "Dessert", "Beverage"];
const uid = () => Math.random().toString(36).slice(2, 10);
const newItem = () => ({
  key: uid(),
  id: "",
  name: "",
  description: "",
  category: "Main Course",
  image: "",
});

export default function PackageForm({ mode = "create", initial = null }) {
  const router = useRouter();
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    name: initial?.name || "",
    category: initial?.category || "",
    image: initial?.image || "",
    shortDescription: initial?.shortDescription || "",
    description: initial?.description || "",
    pricePerPerson: initial ? String(initial.pricePerPerson) : "",
    minGuests: initial ? String(initial.minGuests) : "",
    additionalInfo: initial?.additionalInfo || "",
    status: initial?.status === "inactive" ? "inactive" : "active",
  });
  const [items, setItems] = useState(
    initial?.menuItems?.length
      ? initial.menuItems.map((m) => ({ ...newItem(), ...m, image: m.image || "" }))
      : [newItem()]
  );
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getJson("/api/categories")
      .then(setCategories)
      .catch(() => setCategories([]));
  }, []);

  const set = (name) => (e) => setForm({ ...form, [name]: e.target.value });

  const updateItem = (key, patch) =>
    setItems(items.map((it) => (it.key === key ? { ...it, ...patch } : it)));

  const removeItem = (key) => {
    if (items.length === 1) return toast.error("A package needs at least one menu item");
    setItems(items.filter((it) => it.key !== key));
  };

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 3) e.name = "Name must be at least 3 characters";
    if (!form.category) e.category = "Please choose a category";
    if (!/^https?:\/\/\S+$/.test(form.image)) e.image = "Please add a package image";
    if (form.shortDescription.trim().length < 10)
      e.shortDescription = "Short description must be at least 10 characters";
    if (form.description.trim().length < 20)
      e.description = "Description must be at least 20 characters";
    const price = Number(form.pricePerPerson);
    if (!Number.isInteger(price) || price < 1) e.pricePerPerson = "Enter a whole number, 1 or more";
    const min = Number(form.minGuests);
    if (!Number.isInteger(min) || min < 1) e.minGuests = "Enter a whole number, 1 or more";
    if (items.some((it) => it.name.trim().length < 2))
      e.menu = "Every menu item needs a name";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) {
      toast.error("Please fix the highlighted fields");
      return;
    }
    setSaving(true);
    const payload = {
      ...form,
      pricePerPerson: Number(form.pricePerPerson),
      minGuests: Number(form.minGuests),
      menuItems: items.map(({ key, ...rest }) => rest),
    };
    try {
      if (mode === "create") {
        await apiFetch("/api/manager/packages", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        toast.success("Package created");
      } else {
        await apiFetch(`/api/manager/packages/${initial._id}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
        toast.success("Package updated");
      }
      router.push("/dashboard/manager/packages");
    } catch (err) {
      toast.error(err.message);
      setSaving(false);
    }
  };

  const err = (name) =>
    errors[name] && <p className="mt-1 text-sm text-error">{errors[name]}</p>;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      <section className="space-y-5 rounded-box border border-base-300 bg-base-100 p-6">
        <h2 className="font-display text-xl font-semibold">Package information</h2>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium">Package name</label>
            <input
              className={`input w-full ${errors.name ? "input-error" : ""}`}
              value={form.name}
              onChange={set("name")}
              placeholder="e.g. Royal Wedding Feast"
            />
            {err("name")}
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Catering category</label>
            <select
              className={`select w-full ${errors.category ? "select-error" : ""}`}
              value={form.category}
              onChange={set("category")}
            >
              <option value="">Choose a category</option>
              {categories.map((c) => (
                <option key={c._id} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
            {err("category")}
          </div>
        </div>

        <div>
          <ImageUploader
            label="Package image"
            value={form.image}
            onChange={(url) => setForm({ ...form, image: url })}
          />
          {err("image")}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">Short description</label>
          <input
            className={`input w-full ${errors.shortDescription ? "input-error" : ""}`}
            value={form.shortDescription}
            onChange={set("shortDescription")}
            placeholder="One line shown on package cards"
          />
          {err("shortDescription")}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">Full description</label>
          <textarea
            rows={4}
            className={`textarea w-full ${errors.description ? "textarea-error" : ""}`}
            value={form.description}
            onChange={set("description")}
          />
          {err("description")}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium">Price per person (BDT)</label>
            <input
              type="number"
              min="1"
              className={`input w-full ${errors.pricePerPerson ? "input-error" : ""}`}
              value={form.pricePerPerson}
              onChange={set("pricePerPerson")}
            />
            {err("pricePerPerson")}
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Minimum guest count</label>
            <input
              type="number"
              min="1"
              className={`input w-full ${errors.minGuests ? "input-error" : ""}`}
              value={form.minGuests}
              onChange={set("minGuests")}
            />
            {err("minGuests")}
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">
            Additional information (optional)
          </label>
          <textarea
            rows={2}
            className="textarea w-full"
            value={form.additionalInfo}
            onChange={set("additionalInfo")}
            placeholder="Setup, staff, delivery area, requirements..."
          />
        </div>

        {mode === "edit" && initial?.status !== "hidden" && (
          <div>
            <label className="mb-1 block text-sm font-medium">Availability</label>
            <select className="select w-full sm:w-64" value={form.status} onChange={set("status")}>
              <option value="active">Active (visible to customers)</option>
              <option value="inactive">Unavailable (hidden from customers)</option>
            </select>
          </div>
        )}
      </section>

      <section className="space-y-4 rounded-box border border-base-300 bg-base-100 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-semibold">Menu items</h2>
            <p className="text-sm text-base-content/70">
              Menu items belong to this package. Add as many as you need.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => setItems([...items, newItem()])}
          >
            <Plus size={16} /> Add menu item
          </button>
        </div>
        {err("menu")}

        <div className="space-y-4">
          {items.map((it, i) => (
            <div key={it.key} className="rounded-xl border border-base-300 p-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm font-semibold">Item {i + 1}</p>
                <button
                  type="button"
                  className="btn btn-ghost btn-xs text-error"
                  onClick={() => removeItem(it.key)}
                >
                  <Trash2 size={14} /> Remove
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium">Item name</label>
                  <input
                    className="input w-full"
                    value={it.name}
                    onChange={(e) => updateItem(it.key, { name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium">Food category</label>
                  <select
                    className="select w-full"
                    value={it.category}
                    onChange={(e) => updateItem(it.key, { category: e.target.value })}
                  >
                    {FOOD_CATEGORIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label className="mb-1 block text-xs font-medium">Short description</label>
                <input
                  className="input w-full"
                  value={it.description}
                  onChange={(e) => updateItem(it.key, { description: e.target.value })}
                />
              </div>

              <div className="mt-4">
                <ImageUploader
                  label="Item image (optional)"
                  value={it.image}
                  onChange={(url) => updateItem(it.key, { image: url })}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="flex gap-3">
        <button type="submit" disabled={saving} className="btn btn-primary btn-lg">
          {saving ? (
            <span className="loading loading-spinner loading-sm" />
          ) : mode === "create" ? (
            "Create package"
          ) : (
            "Save changes"
          )}
        </button>
        <button
          type="button"
          className="btn btn-ghost btn-lg"
          onClick={() => router.push("/dashboard/manager/packages")}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}