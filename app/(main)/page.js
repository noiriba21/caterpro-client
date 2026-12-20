"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth-client";

export default function Home() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) return <p className="p-10">Loading...</p>;

  return (
    <main className="mx-auto max-w-xl p-10">
      <h1 className="font-display text-4xl font-semibold">CaterPro</h1>
      {session ? (
        <>
          <p className="mt-4">
            Logged in as <b>{session.user.email}</b>
          </p>
          <p>
            Role: <b>{session.user.role}</b>
          </p>
          <button
            className="btn btn-primary mt-4"
            onClick={() => authClient.signOut()}
          >
            Logout
          </button>
        </>
      ) : (
        <div className="mt-6 flex gap-3">
          <Link className="btn btn-primary" href="/login">Login</Link>
          <Link className="btn btn-outline" href="/register">Register</Link>
        </div>
      )}
    </main>
  );
}