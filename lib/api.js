import { authClient } from "./auth-client";

// Calls the Express server and automatically sends the Better Auth JWT
export async function apiFetch(path, options = {}) {
  const { data } = await authClient.token();

  const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
  if (data?.token) headers.Authorization = `Bearer ${data.token}`;

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
    ...options,
    headers,
  });

  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.message || "Request failed");
  return body;
}