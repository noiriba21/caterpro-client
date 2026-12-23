"use client";

import { useCallback, useEffect, useState } from "react";
import { apiFetch } from "./api";

export default function useApi(path) {
  const [state, setState] = useState({ path: null, data: null, error: "" });

  const load = useCallback(() => {
    if (!path) return Promise.resolve();
    return apiFetch(path)
      .then((data) => setState({ path, data, error: "" }))
      .catch((e) => setState({ path, data: null, error: e.message }));
  }, [path]);

  useEffect(() => {
    load();
  }, [load]);

  const current = !!path && state.path === path;
  return {
    data: current ? state.data : null,
    error: current ? state.error : "",
    loading: !!path && state.path !== path,
    reload: load,
  };
}