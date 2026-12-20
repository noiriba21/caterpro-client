import Link from "next/link";
import Logo from "./Logo";

export default function AuthShell({ title, subtitle, children }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-neutral p-12 text-neutral-content lg:flex">
        <Link href="/">
          <Logo light />
        </Link>
        <div>
          <h2 className="font-display text-4xl font-semibold leading-tight">
            Great events start with great food.
          </h2>
          <p className="mt-4 max-w-md text-neutral-content/80">
            Compare catering packages, book your event and pay only after the
            service is delivered.
          </p>
        </div>
        <p className="text-sm text-neutral-content/60">
          © {new Date().getFullYear()} CaterPro
        </p>
      </div>

      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <Link href="/">
              <Logo />
            </Link>
          </div>
          <h1 className="font-display text-3xl font-semibold">{title}</h1>
          <p className="mt-2 text-base-content/70">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </div>
  );
}