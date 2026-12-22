import Link from "next/link";
import { ShieldAlert } from "lucide-react";

export const metadata = { title: "Unauthorized | CaterPro" };

export default function UnauthorizedPage() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 text-center">
      <span className="grid h-16 w-16 place-items-center rounded-full bg-error/10 text-error">
        <ShieldAlert size={32} />
      </span>
      <h1 className="mt-6 font-display text-3xl font-semibold">Access denied</h1>
      <p className="mt-2 text-base-content/70">
        You do not have permission to view this page.
      </p>
      <Link href="/" className="btn btn-primary mt-6">
        Back to Home
      </Link>
    </div>
  );
}