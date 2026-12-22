"use client";

import { useState } from "react";
import { apiFetch } from "@/lib/api";

export default function ServerCheck() {
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const call = async (path) => {
    setLoading(true);
    setResult("");
    try {
      const data = await apiFetch(path);
      setResult(JSON.stringify(data, null, 2));
    } catch (e) {
      setResult("ERROR: " + e.message);
    }
    setLoading(false);
  };

  return (
    <div className="mt-8 rounded-box border border-base-300 p-4">
      <p className="mb-3 text-sm font-semibold">Server connection check (temporary)</p>
      <div className="flex flex-wrap gap-2">
        <button className="btn btn-sm btn-primary" onClick={() => call("/api/me")}>
          GET /api/me
        </button>
        <button className="btn btn-sm btn-outline" onClick={() => call("/api/me/admin-check")}>
          GET /api/me/admin-check
        </button>
      </div>
      {loading && <span className="loading loading-spinner loading-sm mt-3" />}
      {result && (
        <pre className="mt-3 overflow-x-auto rounded-lg bg-base-200 p-3 text-xs">{result}</pre>
      )}
    </div>
  );
}