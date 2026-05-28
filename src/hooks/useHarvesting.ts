import { useState, useMemo, useCallback } from "react";
import type { CapitalGains, Holding } from "../types";

export function useHarvesting(baseGains: CapitalGains | null, holdings: Holding[]) {
  const [selected, setSelected] = useState<Set<number>>(new Set());

  const toggleOne = useCallback((id: number) => {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  const toggleAll = useCallback(() => {
    setSelected((prev) =>
      prev.size === holdings.length
        ? new Set()
        : new Set(holdings.map((h) => h.id))
    );
  }, [holdings]);

  const clearAll = useCallback(() => setSelected(new Set()), []);

  const allSelected = holdings.length > 0 && selected.size === holdings.length;
  const someSelected = selected.size > 0 && !allSelected;

  const afterGains = useMemo<CapitalGains | null>(() => {
    if (!baseGains) return null;

    let stcProfits = baseGains.stcg.profits;
    let stcLosses = baseGains.stcg.losses;
    let ltcProfits = baseGains.ltcg.profits;
    let ltcLosses = baseGains.ltcg.losses;

    for (const h of holdings) {
      if (!selected.has(h.id)) continue;
      // Short-term: positive → add to profits, negative → add to losses
      if (h.stcg > 0) stcProfits += h.stcg;
      else stcLosses += Math.abs(h.stcg);
      // Long-term: positive → add to profits, negative → add to losses
      if (h.ltcg > 0) ltcProfits += h.ltcg;
      else ltcLosses += Math.abs(h.ltcg);
    }

    return {
      stcg: { profits: stcProfits, losses: stcLosses },
      ltcg: { profits: ltcProfits, losses: ltcLosses },
    };
  }, [baseGains, holdings, selected]);

  const preTotal = baseGains
    ? baseGains.stcg.profits - baseGains.stcg.losses + (baseGains.ltcg.profits - baseGains.ltcg.losses)
    : 0;

  const postTotal = afterGains
    ? afterGains.stcg.profits - afterGains.stcg.losses + (afterGains.ltcg.profits - afterGains.ltcg.losses)
    : 0;

  const savings = preTotal - postTotal;
  const hasSavings = preTotal > postTotal && selected.size > 0;

  return {
    selected,
    toggleOne,
    toggleAll,
    clearAll,
    allSelected,
    someSelected,
    afterGains,
    preTotal,
    postTotal,
    savings,
    hasSavings,
  };
}
