import Link from "next/link";
import Reveal from "../Reveal";

export default function PartnerCTA() {
  return (
    <section className="px-4 pb-20 sm:px-6 lg:px-8">
      <Reveal>
        <div className="mx-auto max-w-7xl rounded-3xl bg-primary px-6 py-14 text-center text-primary-content sm:px-12">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            Run a catering business?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-primary-content/90">
            Join CaterPro as a catering partner. List your packages, receive
            booking requests and manage your events from one dashboard.
          </p>
          <Link href="/contact" className="btn btn-secondary btn-lg mt-8">
            Become a Catering Partner
          </Link>
        </div>
      </Reveal>
    </section>
  );
}