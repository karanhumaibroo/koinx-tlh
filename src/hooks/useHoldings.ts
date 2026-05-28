import { useState, useEffect } from "react";
import { fetchHoldings } from "../api/mockApi";
import type { Holding } from "../types";

interface State {
  data: Holding[];
  loading: boolean;
  error: string | null;
}

export function useHoldings() {
  const [state, setState] = useState<State>({ data: [], loading: true, error: null });

  useEffect(() => {
    fetchHoldings()
      .then((res) => setState({ data: res.holdings, loading: false, error: null }))
      .catch(() => setState({ data: [], loading: false, error: "Failed to load holdings." }));
  }, []);

  return state;
}
