import { Search, ClipboardList, ThumbsUp, PartyPopper } from "lucide-react";
import SectionHeading from "../SectionHeading";
import Reveal from "../Reveal";

const steps = [
  {
    icon: Search,
    title: "Explore packages",
    text: "Browse catering packages with fixed per-person prices and full menus.",
  },
  {
    icon: ClipboardList,
    title: "Submit your event details",
    text: "Share the date, location and guest count. We calculate the total for you.",
  },
  {
    icon: ThumbsUp,
    title: "Get it confirmed",
    text: "The catering partner reviews your request and confirms it. No payment yet.",
  },
  {
    icon: PartyPopper,
    title: "Enjoy your event",
    text: "Relax while the food is served, then pay securely once it is completed.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-base-200 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How CaterPro works"
          title="Four simple steps to a great event"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.1} className="h-full">
              <div className="relative h-full rounded-box border border-base-300 bg-base-100 p-6">
                <span className="absolute right-5 top-4 font-display text-5xl font-semibold text-base-300">
                  {i + 1}
                </span>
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
  );
}