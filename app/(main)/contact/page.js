import { Clock, Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata = { title: "Contact Us | CaterPro" };

const info = [
  { icon: MapPin, title: "Address", text: "Agrabad Commercial Area, Chattogram" },
  { icon: Phone, title: "Phone", text: "+880 1700-000000" },
  { icon: Mail, title: "Email", text: "hello@caterpro.com" },
  { icon: Clock, title: "Working hours", text: "Sat to Thu, 9:00 AM to 8:00 PM" },
];

export default function ContactPage() {
  return (
    <div>
      <section className="bg-neutral py-14 text-neutral-content">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-secondary">
            Contact us
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold">
            We would love to hear from you
          </h1>
          <p className="mt-3 max-w-2xl text-neutral-content/70">
            Questions about booking, or want to join as a catering partner? Send
            us a message.
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-5 lg:px-8">
        <div className="space-y-4 lg:col-span-2">
          {info.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="flex items-start gap-4 rounded-box border border-base-300 bg-base-100 p-5"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                <Icon size={20} />
              </span>
              <div>
                <p className="font-semibold">{title}</p>
                <p className="text-sm text-base-content/70">{text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-box border border-base-300 bg-base-100 p-6 sm:p-8 lg:col-span-3">
          <h2 className="mb-6 font-display text-2xl font-semibold">Send a message</h2>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}