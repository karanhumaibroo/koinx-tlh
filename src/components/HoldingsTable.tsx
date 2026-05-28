import { useState } from "react";
import type { Holding } from "../types";
import { formatINRFull, formatNumber } from "../utils/formatters";
import GainBadge from "./GainBadge";
import Skeleton from "./Skeleton";

interface Props {
  holdings: Holding[];
  selected: Set<number>;
  allSelected: boolean;
  someSelected: boolean;
  onToggleOne: (id: number) => void;
  onToggleAll: () => void;
  onClear: () => void;
  loading: boolean;
  error: string | null;
}

const HEADERS = [
  { label: "Asset", align: "left" },
  { label: "Holdings", align: "right" },
  { label: "Avg Buy Price", align: "right" },
  { label: "Current Price", align: "right" },
  { label: "Short-Term Gain", align: "right" },
  { label: "Long-Term Gain", align: "right" },
  { label: "Amount to Sell", align: "right" },
];

const PAGE_SIZE = 5;

export default function HoldingsTable({
  holdings,
  selected,
  allSelected,
  someSelected,
  onToggleOne,
  onToggleAll,
  onClear,
  loading,
  error,
}: Props) {
  const [showAll, setShowAll] = useState(false);

  const displayed = showAll ? holdings : holdings.slice(0, PAGE_SIZE);

  return (
    <div className="bg-white/[0.02] border border-white/[0.07] rounded-2xl overflow-hidden">
      {/* Table header bar */}
      <div className="flex items-center justify-between flex-wrap gap-3 px-6 py-5 border-b border-white/[0.06]">
        <div>
          <h2 className="text-[16px] font-bold text-slate-100">Holdings</h2>
          <p className="text-[12px] text-slate-500 mt-0.5">
            {selected.size > 0
              ? `${selected.size} asset${selected.size > 1 ? "s" : ""} selected for harvesting`
              : "Select assets to simulate tax loss harvesting"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {selected.size > 0 && (
            <button
              onClick={onClear}
              className="px-3 py-1.5 rounded-lg text-[12px] font-semibold bg-red-500/10 border border-red-500/25 text-red-400 hover:bg-red-500/20 transition-colors"
            >
              Clear ({selected.size})
            </button>
          )}
          {loading ? (
            <span className="text-[12px] text-slate-500 animate-pulse">Loading assets…</span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-3 py-1.5 rounded-full bg-white/[0.05] text-slate-400">
              {holdings.length} Assets
            </span>
          )}
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="m-6 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/25 text-red-400 text-sm text-center">
          ⚠️ {error}
        </div>
      )}

      {/* Table */}
      {!error && (
        <div className="overflow-x-auto rounded-b-3xl">
          <table className="w-full min-w-[720px]">
            <thead>
              <tr className="bg-slate-950/95 backdrop-blur-sm border-b border-white/[0.08]">
                {/* Checkbox col */}
                <th className="w-12 px-4 py-3 sticky top-0 z-20 bg-slate-950/95">
                  {loading ? null : (
                    <input
                      type="checkbox"
                      checked={allSelected}
                      ref={(el) => {
                        if (el) el.indeterminate = someSelected;
                      }}
                      onChange={onToggleAll}
                      className="w-4 h-4 rounded accent-blue-500 cursor-pointer"
                    />
                  )}
                </th>
                {HEADERS.map((h) => (
                  <th
                    key={h.label}
                    className={`sticky top-0 z-20 px-4 py-3 bg-slate-950/95 text-[11px] font-semibold tracking-widest text-slate-500 uppercase ${
                      h.align === "right" ? "text-right" : "text-left"
                    }`}
                  >
                    {h.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading
                ? [...Array(5)].map((_, i) => (
                    <tr key={i} className="border-b border-white/[0.04]">
                      <td className="px-4 py-4"><Skeleton className="h-4 w-4" /></td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <Skeleton className="h-9 w-9 rounded-xl" />
                          <div className="space-y-1.5">
                            <Skeleton className="h-3 w-20" />
                            <Skeleton className="h-2.5 w-10" />
                          </div>
                        </div>
                      </td>
                      {[...Array(6)].map((_, j) => (
                        <td key={j} className="px-4 py-4 text-right">
                          <Skeleton className="h-3 w-16 ml-auto" />
                        </td>
                      ))}
                    </tr>
                  ))
                : displayed.map((h) => {
                    const isSel = selected.has(h.id);
                    const amountToSell = h.holdings * h.currentPrice;
                    return (
                      <tr
                        key={h.id}
                        onClick={() => onToggleOne(h.id)}
                        className={`border-b border-white/[0.04] cursor-pointer transition-colors duration-150 ${
                          isSel ? "bg-blue-500/[0.07]" : "hover:bg-white/[0.025]"
                        }`}
                      >
                        <td className="px-4 py-4" onClick={(e) => e.stopPropagation()}>
                          <input
                            type="checkbox"
                            checked={isSel}
                            onChange={() => onToggleOne(h.id)}
                            className="w-4 h-4 rounded accent-blue-500 cursor-pointer"
                          />
                        </td>
                        {/* Asset */}
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-3">
                            <div
                              className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0"
                              style={{ background: h.color + "22", border: `1px solid ${h.color}44`, color: h.color }}
                            >
                              {h.logo}
                            </div>
                            <div>
                              <p className="text-[13px] font-semibold text-slate-100">{h.coin}</p>
                              <p className="text-[11px] text-slate-500">{h.symbol}</p>
                            </div>
                          </div>
                        </td>
                        {/* Holdings */}
                        <td className="px-4 py-4 text-right">
                          <span className="text-[13px] text-slate-200">
                            {formatNumber(h.holdings)}{" "}
                            <span className="text-slate-500 text-[11px]">{h.symbol}</span>
                          </span>
                        </td>
                        {/* Avg Buy */}
                        <td className="px-4 py-4 text-right text-[13px] text-slate-200">
                          {formatINRFull(h.avgBuyPrice)}
                        </td>
                        {/* Current */}
                        <td className="px-4 py-4 text-right text-[13px] text-slate-200">
                          {formatINRFull(h.currentPrice)}
                        </td>
                        {/* STCG */}
                        <td className="px-4 py-4 text-right">
                          <GainBadge value={h.stcg} />
                        </td>
                        {/* LTCG */}
                        <td className="px-4 py-4 text-right">
                          <GainBadge value={h.ltcg} />
                        </td>
                        {/* Amount to Sell */}
                        <td className="px-4 py-4 text-right">
                          {isSel ? (
                            <div>
                              <p className="text-[13px] font-bold text-blue-400">{formatINRFull(amountToSell)}</p>
                              <p className="text-[10px] text-slate-500">Full holding</p>
                            </div>
                          ) : (
                            <span className="text-slate-600 text-sm">—</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
            </tbody>
          </table>
        </div>
      )}

      {/* View All */}
      {!loading && !error && holdings.length > PAGE_SIZE && (
        <div className="px-6 py-4 border-t border-white/[0.06] text-center">
          <button
            onClick={() => setShowAll((v) => !v)}
            className="px-5 py-2 rounded-2xl text-[13px] font-semibold bg-gradient-to-r from-blue-500/20 to-sky-400/15 border border-blue-500/25 text-blue-100 hover:from-blue-400/30 hover:to-sky-300/20 transition-colors"
          >
            {showAll ? "Show Less ↑" : `View All ${holdings.length} Assets ↓`}
          </button>
        </div>
      )}
    </div>
  );
}
