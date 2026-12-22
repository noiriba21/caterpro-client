import Link from "next/link";
import Logo from "@/components/Logo";

export const metadata = { title: "Page not found | CaterPro" };

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <Link href="/">
        <Logo />
      </Link>
      <p className="mt-12 font-display text-8xl font-semibold text-primary">404</p>
      <h1 className="mt-4 font-display text-3xl font-semibold">Page not found</h1>
      <p className="mt-2 max-w-md text-base-content/70">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link href="/" className="btn btn-primary mt-8">
        Back to Home
      </Link>
    </div>
  );
}