"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getJson } from "@/lib/public-api";
import SectionHeading from "../SectionHeading";
import Reveal from "../Reveal";

export default function Categories() {
  const [state, setState] = useState({ data: null, error: "" });

  useEffect(() => {
    getJson("/api/categories")
      .then((d) => setState({ data: d, error: "" }))
      .catch((e) => setState({ data: null, error: e.message }));
  }, []);

  const loading = !state.data && !state.error;
  if (state.error || (state.data && state.data.length === 0)) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Categories"
        title="Catering for every occasion"
        subtitle="Choose the type of event and see packages made for it."
      />

      <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {loading &&
          Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="skeleton aspect-[3/4] w-full" />
          ))}

        {state.data?.map((c, i) => (
          <Reveal key={c._id} delay={i * 0.06}>
            <Link
              href={`/packages?category=${c.slug}`}
              className="group relative block aspect-[3/4] overflow-hidden rounded-box bg-base-300"
            >
              {c.image && (
                <img
                  src={c.image}
                  alt={c.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              )}
              <div className="absolute inset-0 bg-linear-to-t from-neutral/90 via-neutral/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-neutral-content">
                <h3 className="font-display text-lg font-semibold leading-snug">
                  {c.name}
                </h3>
                <p className="mt-1 flex items-center gap-1 text-sm text-secondary">
                  Explore <ArrowRight size={14} />
                </p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}