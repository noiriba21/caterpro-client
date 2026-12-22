"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api";
import { formatBDT } from "@/lib/format";

const eventTypes = [
  "Wedding",
  "Corporate Meeting",
  "Birthday Party",
  "Outdoor Event",
  "Family Gathering",
  "Other",
];

function localDate(offsetDays) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;
}

export default function BookingForm({ pkg }) {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [minDate, setMinDate] = useState("");
  const [form, setForm] = useState({
    eventType: eventTypes[0],
    eventDate: "",
    eventLocation: "",
    guests: String(pkg.minGuests),
    specialInstructions: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setMinDate(localDate(1));
  }, []);

  const guests = Number(form.guests);
  const preview = guests > 0 ? guests * pkg.pricePerPerson : 0;

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const e = {};
    if (!form.eventDate) e.eventDate = "Please choose the event date";
    else if (minDate && form.eventDate < minDate)
      e.eventDate = "Event date must be in the future";
    if (form.eventLocation.trim().length < 5)
      e.eventLocation = "Please enter the event location";
    if (!Number.isInteger(guests) || guests < pkg.minGuests)
      e.guests = `Minimum ${pkg.minGuests} guests required`;
    if (form.specialInstructions.length > 1000)
      e.specialInstructions = "Please keep this under 1000 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const booking = await apiFetch("/api/bookings", {
        method: "POST",
        body: JSON.stringify({
          packageId: pkg._id,
          eventType: form.eventType,
          eventDate: form.eventDate,
          eventLocation: form.eventLocation,
          guests,
          specialInstructions: form.specialInstructions,
        }),
      });
      toast.success("Booking request submitted!");
      router.push(`/dashboard/customer/bookings/${booking._id}`);
    } catch (err) {
      toast.error(err.message);
      setLoading(false);
    }
  };

  if (isPending) return <div className="skeleton mt-6 h-12 w-full" />;

  if (!session) {
    return (
      <div id="book" className="mt-6">
        <Link href="/login" className="btn btn-primary btn-lg w-full">
          Login to Book This Package
        </Link>
        <p className="mt-2 text-center text-xs text-base-content/60">
          New here? You can register for free in a minute.
        </p>
      </div>
    );
  }

  if (session.user.role !== "customer") {
    return (
      <p id="book" className="mt-6 rounded-lg bg-base-200 p-3 text-sm">
        Only customer accounts can book packages.
      </p>
    );
  }

  return (
    <form id="book" onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
      <div>
        <label className="mb-1 block text-sm font-medium">Event type</label>
        <select
          name="eventType"
          value={form.eventType}
          onChange={handleChange}
          className="select w-full"
        >
          {eventTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Event date</label>
        <input
          type="date"
          name="eventDate"
          min={minDate}
          value={form.eventDate}
          onChange={handleChange}
          className={`input w-full ${errors.eventDate ? "input-error" : ""}`}
        />
        {errors.eventDate && (
          <p className="mt-1 text-sm text-error">{errors.eventDate}</p>
        )}
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Event location</label>
        <input
          name="eventLocation"
          value={form.eventLocation}
          onChange={handleChange}
          placeholder="Venue and area"
          className={`input w-full ${errors.eventLocation ? "input-error" : ""}`}
        />
        {errors.eventLocation && (
          <p className="mt-1 text-sm text-error">{errors.eventLocation}</p>
        )}
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">
          Number of guests (min {pkg.minGuests})
        </label>
        <input
          type="number"
          name="guests"
          min={pkg.minGuests}
          value={form.guests}
          onChange={handleChange}
          className={`input w-full ${errors.guests ? "input-error" : ""}`}
        />
        {errors.guests && <p className="mt-1 text-sm text-error">{errors.guests}</p>}
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">
          Special instructions (optional)
        </label>
        <textarea
          name="specialInstructions"
          rows={3}
          value={form.specialInstructions}
          onChange={handleChange}
          placeholder="Allergies, timing, serving style..."
          className={`textarea w-full ${errors.specialInstructions ? "textarea-error" : ""}`}
        />
        {errors.specialInstructions && (
          <p className="mt-1 text-sm text-error">{errors.specialInstructions}</p>
        )}
      </div>

      <div className="rounded-lg bg-base-200 p-4 text-sm">
        <div className="flex justify-between gap-2">
          <span>
            {formatBDT(pkg.pricePerPerson)} × {guests > 0 ? guests : 0} guests
          </span>
          <span className="font-semibold">{formatBDT(preview)}</span>
        </div>
        <p className="mt-2 text-xs text-base-content/60">
          The final amount is calculated by our server. You pay only after the
          event is completed.
        </p>
      </div>

      <button type="submit" disabled={loading} className="btn btn-primary btn-lg w-full">
        {loading ? (
          <span className="loading loading-spinner loading-sm" />
        ) : (
          "Send Booking Request"
        )}
      </button>
    </form>
  );
}