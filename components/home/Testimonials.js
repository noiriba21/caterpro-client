"use client";

import { useEffect, useState } from "react";
import { Quote, Star } from "lucide-react";
import { getJson } from "@/lib/public-api";
import SectionHeading from "../SectionHeading";
import Reveal from "../Reveal";

export default function Testimonials() {
  const [reviews, setReviews] = useState(null);

  useEffect(() => {
    getJson("/api/reviews?limit=6")
      .then(setReviews)
      .catch(() => setReviews([]));
  }, []);

  if (!reviews || reviews.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Testimonials"
        title="Loved by event hosts"
        subtitle="What customers say about their catering experience."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((r, i) => (
          <Reveal key={r._id} delay={i * 0.08} className="h-full">
            <div className="flex h-full flex-col rounded-box border border-base-300 bg-base-100 p-6">
              <Quote size={28} className="text-secondary" />
              <div className="mt-3 flex gap-1">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star
                    key={s}
                    size={16}
                    className={
                      s < r.rating ? "fill-secondary text-secondary" : "text-base-300"
                    }
                  />
                ))}
              </div>
              <p className="mt-4 flex-1 text-base-content/80">{r.comment}</p>
              <div className="mt-6 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-primary font-semibold text-primary-content">
                  {r.customerName?.[0]?.toUpperCase()}
                </span>
                <div>
                  <p className="text-sm font-semibold">{r.customerName}</p>
                  {r.packageName && (
                    <p className="text-xs text-base-content/60">{r.packageName}</p>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}