"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Home, LogOut, Menu, X } from "lucide-react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { navByRole, roleLabel } from "@/lib/dashboard-nav";
import Logo from "@/components/Logo";
import Avatar from "@/components/Avatar";
import BookingNotifier from "@/components/BookingNotifier";

export default function DashboardLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [open, setOpen] = useState(false);

  // /dashboard only redirects by role, no shell needed
  if (pathname === "/dashboard") return children;

  if (isPending) {
    return (
      <div className="grid min-h-screen place-items-center">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  const user = session?.user;
  // Not logged in: let the page's RoleGuard send the visitor to /login
  if (!user) return children;

  const role = user.role || "customer";
  const items = navByRole[role] || navByRole.customer;
  const base = `/dashboard/${role}`;

  const isActive = (href) =>
    href === base ? pathname === href : pathname.startsWith(href);

  const handleLogout = async () => {
    await authClient.signOut();
    toast.success("Logged out successfully");
    router.push("/");
    router.refresh();
  };

  const sidebar = (
    <div className="flex h-full flex-col bg-neutral text-neutral-content">
      <div className="flex h-16 items-center px-5">
        <Link href="/">
          <Logo light />
        </Link>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {items.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
              isActive(href)
                ? "bg-primary text-primary-content"
                : "text-neutral-content/80 hover:bg-neutral-content/10"
            }`}
          >
            <Icon size={18} />
            {label}
          </Link>
        ))}
      </nav>

      <div className="space-y-1 border-t border-neutral-content/10 p-3">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-neutral-content/80 hover:bg-neutral-content/10"
        >
          <Home size={18} /> Back to website
        </Link>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-neutral-content/80 hover:bg-neutral-content/10"
        >
          <LogOut size={18} /> Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-base-200/50">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">
        {sidebar}
      </aside>

      {/* Mobile drawer */}
      {open && (
        <>
          <div
            className="fixed inset-0 z-40 bg-neutral/60 lg:hidden"
            onClick={() => setOpen(false)}
          />
          <aside className="fixed inset-y-0 left-0 z-50 w-64 lg:hidden">
            {sidebar}
          </aside>
        </>
      )}

      <div className="lg:pl-64">
                {role === "customer" && <BookingNotifier userId={user.id} />}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-base-300 bg-base-100/90 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <button
              className="btn btn-ghost btn-square lg:hidden"
              onClick={() => setOpen(!open)}
              aria-label="Toggle sidebar"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
            <p className="font-display text-lg font-semibold">
              {roleLabel[role]} Dashboard
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold leading-tight">{user.name}</p>
              <p className="text-xs text-base-content/60">{roleLabel[role]}</p>
            </div>
            <Avatar user={user} size={38} />
          </div>
        </header>

        <main className="p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}