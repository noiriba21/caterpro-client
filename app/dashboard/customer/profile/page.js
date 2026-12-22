"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import RoleGuard from "@/components/RoleGuard";
import ImageUploader from "@/components/ImageUploader";
import { authClient } from "@/lib/auth-client";

function ProfileForm() {
  const { data: session } = authClient.useSession();
  const user = session.user;

  const [form, setForm] = useState({
    name: user.name || "",
    phone: user.phone || "",
    image: user.image || "",
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = "Name must be at least 2 characters";
    if (form.phone && !/^(\+?88)?01[3-9]\d{8}$/.test(form.phone))
      e.phone = "Enter a valid Bangladeshi phone number";
    if (form.image && !/^https?:\/\/.+/.test(form.image))
      e.image = "Image must be a valid link starting with https://";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    const { error } = await authClient.updateUser({
      name: form.name.trim(),
      image: form.image || null,
      phone: form.phone,
    });
    setSaving(false);
    if (error) return toast.error(error.message || "Could not update profile");
    toast.success("Profile updated");
  };

  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-3xl font-semibold">My Profile</h1>
      <p className="mt-1 text-base-content/70">Keep your account details up to date.</p>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-6 space-y-5 rounded-box border border-base-300 bg-base-100 p-6"
      >
        <ImageUploader
          label="Profile image"
          value={form.image}
          onChange={(url) => setForm({ ...form, image: url })}
        />
        {errors.image && <p className="text-sm text-error">{errors.image}</p>}

        <div>
          <label className="mb-1 block text-sm font-medium">Full name</label>
          <input
            className={`input w-full ${errors.name ? "input-error" : ""}`}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          {errors.name && <p className="mt-1 text-sm text-error">{errors.name}</p>}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">Email</label>
          <input className="input w-full" value={user.email} disabled />
          <p className="mt-1 text-xs text-base-content/60">Your email cannot be changed.</p>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">Contact number</label>
          <input
            className={`input w-full ${errors.phone ? "input-error" : ""}`}
            placeholder="01XXXXXXXXX"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          {errors.phone && <p className="mt-1 text-sm text-error">{errors.phone}</p>}
        </div>

        <button type="submit" disabled={saving} className="btn btn-primary">
          {saving ? <span className="loading loading-spinner loading-sm" /> : "Save changes"}
        </button>
      </form>
    </div>
  );
}

export default function CustomerProfilePage() {
  return (
    <RoleGuard allow={["customer"]}>
      <ProfileForm />
    </RoleGuard>
  );
}