import { useState, useEffect } from "react";
import { fetchCapitalGains } from "../api/mockApi";
import type { CapitalGains } from "../types";

interface State {
  data: CapitalGains | null;
  loading: boolean;
  error: string | null;
}

export function useCapitalGains() {
  const [state, setState] = useState<State>({ data: null, loading: true, error: null });

  useEffect(() => {
    fetchCapitalGains()
      .then((res) => setState({ data: res.capitalGains, loading: false, error: null }))
      .catch(() => setState({ data: null, loading: false, error: "Failed to load capital gains." }));
  }, []);

  return state;
}
