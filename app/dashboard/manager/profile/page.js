"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import RoleGuard from "@/components/RoleGuard";
import ImageUploader from "@/components/ImageUploader";
import { authClient } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api";

const BD_PHONE = /^(\+?88)?01[3-9]\d{8}$/;

function ProfileForm() {
  const { refetch } = authClient.useSession();
  const [form, setForm] = useState(null);
  const [loadError, setLoadError] = useState("");
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    apiFetch("/api/manager/profile")
      .then(setForm)
      .catch((e) => setLoadError(e.message));
  }, []);

  if (loadError) return <p className="text-error">{loadError}</p>;
  if (!form) return <div className="skeleton h-96 w-full max-w-3xl" />;

  const set = (name) => (e) => setForm({ ...form, [name]: e.target.value });

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = "Name must be at least 2 characters";
    if (form.phone && !BD_PHONE.test(form.phone)) e.phone = "Enter a valid phone number";
    if (form.businessName.trim().length < 2) e.businessName = "Business name is required";
    if (form.businessPhone && !BD_PHONE.test(form.businessPhone))
      e.businessPhone = "Enter a valid contact number";
    if (form.image && !/^https?:\/\/\S+$/.test(form.image)) e.image = "Image link is not valid";
    if (form.businessImage && !/^https?:\/\/\S+$/.test(form.businessImage))
      e.businessImage = "Image link is not valid";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return toast.error("Please fix the highlighted fields");
    setSaving(true);
    try {
      await apiFetch("/api/manager/profile", {
        method: "PUT",
        body: JSON.stringify(form),
      });
      toast.success("Profile updated");
      refetch?.();
    } catch (err) {
      toast.error(err.message);
    }
    setSaving(false);
  };

  const err = (n) => errors[n] && <p className="mt-1 text-sm text-error">{errors[n]}</p>;

  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-3xl font-semibold">Profile</h1>
      <p className="mt-1 text-base-content/70">Your business details are shown to customers on your packages.</p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-6">
        <section className="space-y-5 rounded-box border border-base-300 bg-base-100 p-6">
          <h2 className="font-display text-xl font-semibold">Business information</h2>
          <div>
            <ImageUploader
              label="Business image"
              value={form.businessImage}
              onChange={(url) => setForm({ ...form, businessImage: url })}
            />
            {err("businessImage")}
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Business name</label>
            <input className={`input w-full ${errors.businessName ? "input-error" : ""}`} value={form.businessName} onChange={set("businessName")} />
            {err("businessName")}
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Description</label>
            <textarea rows={3} className="textarea w-full" value={form.businessDescription} onChange={set("businessDescription")} />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium">Contact number</label>
              <input className={`input w-full ${errors.businessPhone ? "input-error" : ""}`} value={form.businessPhone} onChange={set("businessPhone")} placeholder="01XXXXXXXXX" />
              {err("businessPhone")}
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Address</label>
              <input className="input w-full" value={form.businessAddress} onChange={set("businessAddress")} />
            </div>
          </div>
        </section>

        <section className="space-y-5 rounded-box border border-base-300 bg-base-100 p-6">
          <h2 className="font-display text-xl font-semibold">Personal information</h2>
          <div>
            <ImageUploader
              label="Profile image"
              value={form.image}
              onChange={(url) => setForm({ ...form, image: url })}
            />
            {err("image")}
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium">Full name</label>
              <input className={`input w-full ${errors.name ? "input-error" : ""}`} value={form.name} onChange={set("name")} />
              {err("name")}
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Phone</label>
              <input className={`input w-full ${errors.phone ? "input-error" : ""}`} value={form.phone} onChange={set("phone")} placeholder="01XXXXXXXXX" />
              {err("phone")}
            </div>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Email</label>
            <input className="input w-full" value={form.email} disabled />
          </div>
        </section>

        <button type="submit" disabled={saving} className="btn btn-primary btn-lg">
          {saving ? <span className="loading loading-spinner loading-sm" /> : "Save changes"}
        </button>
      </form>
    </div>
  );
}

export default function ManagerProfilePage() {
  return (
    <RoleGuard allow={["manager"]}>
      <ProfileForm />
    </RoleGuard>
  );
}