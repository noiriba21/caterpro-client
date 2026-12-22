"use client";

import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Mail, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/packages", label: "Catering Services" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

const services = [
  { href: "/packages?category=wedding", label: "Wedding Catering" },
  { href: "/packages?category=corporate", label: "Corporate Catering" },
  { href: "/packages?category=birthday", label: "Birthday Catering" },
  { href: "/packages?category=outdoor", label: "Outdoor Catering" },
];

const socials = [
  { icon: FaFacebookF, href: "https://facebook.com", label: "Facebook" },
  { icon: FaXTwitter, href: "https://x.com", label: "X" },
  { icon: FaInstagram, href: "https://instagram.com", label: "Instagram" },
  { icon: FaLinkedinIn, href: "https://linkedin.com", label: "LinkedIn" },
];

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return toast.error("Please enter a valid email address");
    }
    toast.success("Thanks for subscribing!");
    setEmail("");
  };

  const linkClass =
    "text-sm text-neutral-content/70 transition-colors hover:text-secondary";

  return (
    <footer className="bg-neutral text-neutral-content">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {/* About */}
        <div>
          <Link href="/">
            <Logo light />
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-neutral-content/70">
            CaterPro connects you with trusted catering businesses. Compare
            packages, book your event and pay only after the service is
            delivered.
          </p>
          <div className="mt-5 flex gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid h-9 w-9 place-items-center rounded-full border border-neutral-content/20 transition-colors hover:border-secondary hover:text-secondary"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="font-display text-lg font-semibold">Quick Links</h3>
          <ul className="mt-4 space-y-2">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services + contact */}
        <div>
          <h3 className="font-display text-lg font-semibold">Services</h3>
          <ul className="mt-4 space-y-2">
            {services.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-5 space-y-2 text-sm text-neutral-content/70">
            <li className="flex items-center gap-2">
              <MapPin size={15} className="text-secondary" /> Agrabad, Chattogram
            </li>
            <li className="flex items-center gap-2">
              <Phone size={15} className="text-secondary" /> +880 1700-000000
            </li>
            <li className="flex items-center gap-2">
              <Mail size={15} className="text-secondary" /> hello@caterpro.com
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="font-display text-lg font-semibold">Newsletter</h3>
          <p className="mt-4 text-sm text-neutral-content/70">
            Get catering ideas and offers in your inbox.
          </p>
          <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              className="input w-full min-w-0 text-base-content"
            />
            <button type="submit" className="btn btn-secondary">
              Join
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-neutral-content/10 py-5 text-center text-sm text-neutral-content/60">
        © 2026 CaterPro. All rights reserved.
      </div>
    </footer>
  );
}