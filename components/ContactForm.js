"use client";

import { useState } from "react";
import toast from "react-hot-toast";

const subjects = [
  "General question",
  "Booking help",
  "Become a catering partner",
  "Other",
];

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: subjects[0],
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = "Please enter your name";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email address";
    if (form.message.trim().length < 10)
      e.message = "Message must be at least 10 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.message || "Failed to send message");
      toast.success("Message sent! We will get back to you soon.");
      setForm({ name: "", email: "", subject: subjects[0], message: "" });
    } catch (err) {
      toast.error(err.message);
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium">Your name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            className={`input w-full ${errors.name ? "input-error" : ""}`}
            placeholder="Full name"
          />
          {errors.name && <p className="mt-1 text-sm text-error">{errors.name}</p>}
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Email</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            className={`input w-full ${errors.email ? "input-error" : ""}`}
            placeholder="you@example.com"
          />
          {errors.email && <p className="mt-1 text-sm text-error">{errors.email}</p>}
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Subject</label>
        <select
          name="subject"
          value={form.subject}
          onChange={handleChange}
          className="select w-full"
        >
          {subjects.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Message</label>
        <textarea
          name="message"
          rows={5}
          value={form.message}
          onChange={handleChange}
          className={`textarea w-full ${errors.message ? "textarea-error" : ""}`}
          placeholder="How can we help?"
        />
        {errors.message && (
          <p className="mt-1 text-sm text-error">{errors.message}</p>
        )}
      </div>

      <button type="submit" disabled={loading} className="btn btn-primary">
        {loading ? <span className="loading loading-spinner loading-sm" /> : "Send message"}
      </button>
    </form>
  );
}