import Link from "next/link";
import { HeartHandshake, Eye, UtensilsCrossed } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";

export const metadata = { title: "About Us | CaterPro" };

const values = [
  {
    icon: HeartHandshake,
    title: "Trust first",
    text: "Every catering partner is approved before they can list a single package.",
  },
  {
    icon: Eye,
    title: "Full transparency",
    text: "Fixed prices per person, complete menus and clear booking steps.",
  },
  {
    icon: UtensilsCrossed,
    title: "Taste that delivers",
    text: "We celebrate good food and the people who cook it with care.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="bg-neutral py-16 text-neutral-content">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-secondary">
            About CaterPro
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-4xl font-semibold sm:text-5xl">
            We make booking catering as easy as enjoying it
          </h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
        <Reveal>
          <img
            src="https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=1200&q=80"
            alt="A catering table full of dishes"
            className="aspect-[4/3] w-full rounded-3xl bg-base-300 object-cover"
          />
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display text-3xl font-semibold">Our story</h2>
          <p className="mt-4 text-base-content/80">
            Planning food for a wedding, a birthday or a corporate meeting often
            means calling many caterers, comparing prices and chasing replies.
            CaterPro brings everything into one place.
          </p>
          <p className="mt-4 text-base-content/80">
            Customers explore packages with fixed prices and complete menus,
            send a booking request and track it online. Catering partners manage
            their packages, requests and events from their own dashboard.
          </p>
          <p className="mt-4 text-base-content/80">
            Our payment model is simple and fair: you pay the full amount only
            after the catering service has been delivered.
          </p>
          <Link href="/packages" className="btn btn-primary mt-6">
            Explore Catering Services
          </Link>
        </Reveal>
      </section>

      <section className="bg-base-200 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="What we stand for" title="Our values" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {values.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.1} className="h-full">
                <div className="h-full rounded-box border border-base-300 bg-base-100 p-6">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Icon size={24} />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-sm text-base-content/70">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}