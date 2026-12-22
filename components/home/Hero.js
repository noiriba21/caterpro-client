"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, ShieldCheck, Wallet } from "lucide-react";

const HERO_IMG =
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=80";

const chips = [
  { icon: BadgeCheck, text: "Verified partners" },
  { icon: Wallet, text: "Pay after the event" },
  { icon: ShieldCheck, text: "Fixed, transparent prices" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-base-200">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block rounded-full bg-secondary/30 px-4 py-1 text-sm font-semibold">
            Catering made effortless
          </span>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            Memorable events start with a{" "}
            <span className="text-primary">perfect menu</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-base-content/70">
            Compare trusted catering packages, book your event in minutes and
            pay only after the food has been served.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/packages" className="btn btn-primary btn-lg">
              Explore Catering Services <ArrowRight size={18} />
            </Link>
            <Link href="/contact" className="btn btn-outline btn-lg">
              Become a Catering Partner
            </Link>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
            {chips.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2">
                <Icon size={18} className="text-accent" /> {text}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative"
        >
          <img
            src={HERO_IMG}
            alt="Beautifully plated catering food"
            className="aspect-[5/4] w-full rounded-3xl bg-base-300 object-cover shadow-xl"
          />
          <div className="absolute -bottom-5 left-4 rounded-box bg-base-100 px-5 py-3 shadow-lg sm:left-8">
            <p className="text-sm font-semibold">No advance payment</p>
            <p className="text-xs text-base-content/60">
              Pay once your event is completed
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}