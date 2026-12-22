"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";
import { authClient } from "@/lib/auth-client";
import AuthShell from "@/components/AuthShell";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    image: "",
    password: "",
    confirm: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = "Name must be at least 2 characters";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email address";
    if (form.phone && !/^(\+?88)?01[3-9]\d{8}$/.test(form.phone))
      e.phone = "Enter a valid Bangladeshi phone number";
    if (form.image && !/^https?:\/\/.+/.test(form.image))
      e.image = "Image must be a valid URL starting with https://";
    if (form.password.length < 6) {
      e.password = "Password must be at least 6 characters";
    } else if (
      !/[a-z]/.test(form.password) ||
      !/[A-Z]/.test(form.password) ||
      !/\d/.test(form.password)
    ) {
      e.password = "Use an uppercase letter, a lowercase letter and a number";
    }
    if (form.password !== form.confirm) e.confirm = "Passwords do not match";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    const { error } = await authClient.signUp.email({
      name: form.name.trim(),
      email: form.email,
      password: form.password,
      image: form.image || undefined,
      phone: form.phone || undefined,
    });
    setLoading(false);

     if (error) {
      console.error("signUp error:", error);
      return toast.error(
        `${error.status ?? ""} ${error.message || error.statusText || "Registration failed"}`
      );
    }
    toast.success("Account created successfully!");
    router.push("/dashboard");
    router.refresh();
  };

  const handleGoogle = async () => {
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: "/dashboard",
    });
    if (error) toast.error(error.message || "Google sign up failed");
  };

  const Field = ({ label, name, type = "text", placeholder }) => (
    <div>
      <label className="mb-1 block text-sm font-medium">{label}</label>
      <input
        type={type}
        name={name}
        value={form[name]}
        onChange={handleChange}
        placeholder={placeholder}
        className={`input w-full ${errors[name] ? "input-error" : ""}`}
      />
      {errors[name] && <p className="mt-1 text-sm text-error">{errors[name]}</p>}
    </div>
  );

  return (
    <AuthShell
      title="Create your account"
      subtitle="Join CaterPro and book catering for your next event."
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {Field({ label: "Full name", name: "name", placeholder: "Your name" })}
        {Field({ label: "Email", name: "email", type: "email", placeholder: "you@example.com" })}
        {Field({ label: "Phone (optional)", name: "phone", placeholder: "01XXXXXXXXX" })}
        {Field({ label: "Profile image URL (optional)", name: "image", placeholder: "https://..." })}
        {Field({ label: "Password", name: "password", type: "password", placeholder: "At least 6 characters" })}
        {Field({ label: "Confirm password", name: "confirm", type: "password", placeholder: "Repeat password" })}

        <button type="submit" disabled={loading} className="btn btn-primary w-full">
          {loading ? <span className="loading loading-spinner loading-sm" /> : "Register"}
        </button>
      </form>

      <div className="divider my-6">or</div>

      <button onClick={handleGoogle} className="btn btn-outline w-full">
        <FcGoogle size={20} /> Sign up with Google
      </button>

      <p className="mt-6 text-center text-sm">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-primary hover:underline">
          Login
        </Link>
      </p>
    </AuthShell>
  );
}