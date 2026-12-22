import Link from "next/link";
import { BadgeCheck, Layers, Tag, CalendarCheck, ShieldCheck } from "lucide-react";
import SectionHeading from "../SectionHeading";
import Reveal from "../Reveal";

const items = [
  {
    icon: BadgeCheck,
    title: "Verified Catering Partners",
    text: "Every partner is approved by our admin team before listing packages.",
  },
  {
    icon: Layers,
    title: "Flexible Catering Packages",
    text: "From family dinners to grand weddings, pick the package that fits.",
  },
  {
    icon: Tag,
    title: "Transparent Pricing",
    text: "A fixed price per person. No hidden charges and no haggling.",
  },
  {
    icon: CalendarCheck,
    title: "Easy Booking Management",
    text: "Track every request and event status from one simple dashboard.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Online Payments",
    text: "Pay only after your event is delivered, through a trusted gateway.",
  },
];

export default function WhyChoose() {
  return (
    <section className="bg-neutral py-20 text-neutral-content">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          light
          eyebrow="Why choose CaterPro"
          title="Catering you can trust"
          subtitle="Everything you need to plan the food for your event, in one place."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.08} className="h-full">
              <div className="h-full rounded-box border border-neutral-content/10 p-6">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-secondary/15 text-secondary">
                  <Icon size={24} />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-neutral-content/70">{text}</p>
              </div>
            </Reveal>
          ))}

          <Reveal delay={0.4} className="h-full">
            <div className="flex h-full flex-col items-start justify-center rounded-box bg-secondary p-6 text-secondary-content">
              <h3 className="font-display text-xl font-semibold">Ready to book?</h3>
              <p className="mt-2 text-sm">See all packages and pick your favourite.</p>
              <Link href="/packages" className="btn btn-neutral mt-5">
                Explore Services
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}