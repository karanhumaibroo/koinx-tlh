import { formatINR } from "../utils/formatters";
import type { CapitalGains } from "../types";
import Skeleton from "./Skeleton";

interface Props {
  title: string;
  gains: CapitalGains;
  isAfter?: boolean;
  savings?: number;
  hasSavings?: boolean;
  loading?: boolean;
}

function GainRow({
  label,
  value,
  isAfter,
  bold = false,
}: {
  label: string;
  value: number;
  isAfter: boolean;
  bold?: boolean;
}) {
  const posColor = isAfter ? "text-green-300" : "text-emerald-400";
  const negColor = isAfter ? "text-red-300" : "text-red-400";
  return (
    <div className={`flex justify-between items-center py-1.5 ${bold ? "mt-1" : ""}`}>
      <span className={`text-[13px] ${bold ? "font-bold text-white" : "text-white/60"}`}>{label}</span>
      <span
        className={`text-[13px] font-semibold ${value >= 0 ? posColor : negColor} ${bold ? "text-[15px] font-bold" : ""}`}
      >
        {value >= 0 ? "" : "−"}
        {formatINR(Math.abs(value))}
      </span>
    </div>
  );
}

export default function CapitalGainsCard({ title, gains, isAfter = false, savings = 0, hasSavings = false, loading = false }: Props) {
  const netST = gains.stcg.profits - gains.stcg.losses;
  const netLT = gains.ltcg.profits - gains.ltcg.losses;
  const total = netST + netLT;

  const outerClass = isAfter
    ? "bg-gradient-to-br from-sky-700 via-blue-700 to-slate-900 border border-blue-500/30 shadow-[0_18px_50px_-20px_rgba(59,130,246,0.75)]"
    : "bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 border border-white/[0.08] shadow-[0_18px_50px_-30px_rgba(15,23,42,0.8)]";

  const sectionBg = isAfter ? "bg-white/10" : "bg-white/5";
  const divider = isAfter ? "border-white/15" : "border-white/8";

  if (loading) {
    return (
      <div className={`${outerClass} rounded-2xl p-6 flex-1 min-w-0 w-full`}>
        <Skeleton className="h-4 w-32 mb-6" />
        <Skeleton className="h-3 w-24 mb-3" />
        <div className={`${sectionBg} rounded-xl p-3 mb-4 space-y-2`}>
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-3 w-full" />
          ))}
        </div>
        <Skeleton className="h-3 w-24 mb-3" />
        <div className={`${sectionBg} rounded-xl p-3 mb-4 space-y-2`}>
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-3 w-full" />
          ))}
        </div>
        <Skeleton className="h-5 w-full mt-4" />
      </div>
    );
  }

  return (
    <div className={`${outerClass} rounded-2xl p-6 flex-1 min-w-0 w-full relative overflow-hidden transition-all duration-300`}>
      <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-white/[0.03] pointer-events-none" />
      <div className="absolute -bottom-8 -left-8 w-28 h-28 rounded-full bg-white/[0.02] pointer-events-none" />

      <div className="flex items-center gap-2 mb-5 relative">
        <div className={`w-2 h-2 rounded-full ${isAfter ? "bg-blue-300" : "bg-slate-400"}`} />
        <span className="text-[11px] font-bold tracking-widest text-white/70 uppercase">{title}</span>
      </div>

      <p className="text-[10px] font-bold tracking-widest text-white/40 uppercase mb-2">Short-Term Gains</p>
      <div className={`${sectionBg} rounded-xl px-3 mb-4`}>
        <GainRow label="Profits" value={gains.stcg.profits} isAfter={isAfter} />
        <div className={`border-t ${divider}`} />
        <GainRow label="Losses" value={-gains.stcg.losses} isAfter={isAfter} />
        <div className={`border-t ${divider}`} />
        <GainRow label="Net Short-Term" value={netST} isAfter={isAfter} bold />
      </div>

      <p className="text-[10px] font-bold tracking-widest text-white/40 uppercase mb-2">Long-Term Gains</p>
      <div className={`${sectionBg} rounded-xl px-3 mb-4`}>
        <GainRow label="Profits" value={gains.ltcg.profits} isAfter={isAfter} />
        <div className={`border-t ${divider}`} />
        <GainRow label="Losses" value={-gains.ltcg.losses} isAfter={isAfter} />
        <div className={`border-t ${divider}`} />
        <GainRow label="Net Long-Term" value={netLT} isAfter={isAfter} bold />
      </div>

      <div className={`border-t ${divider} my-3`} />

      <div className="flex justify-between items-center">
        <span className="text-[14px] font-bold text-white">Realised Capital Gains</span>
        <span className={`text-[17px] font-extrabold ${total >= 0 ? (isAfter ? "text-green-300" : "text-emerald-400") : (isAfter ? "text-red-300" : "text-red-400")}`}>
          {total >= 0 ? "" : "−"}{formatINR(Math.abs(total))}
        </span>
      </div>

      {hasSavings && savings > 0 ? (
        <div className="mt-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 px-4 py-4">
          <p className="text-[11px] uppercase tracking-[0.18em] text-emerald-300">Projected gain reduction</p>
          <p className="mt-2 text-sm font-semibold text-slate-100">{formatINR(savings)} lower realised gains</p>
          <p className="mt-1 text-[11px] text-slate-400">
            Estimated tax saving at 30%: {formatINR(Math.round(savings * 0.3))}
          </p>
        </div>
      ) : isAfter ? (
        <div className="mt-4 rounded-2xl bg-slate-900/40 border border-white/[0.08] px-4 py-4">
          <p className="text-sm text-slate-400">No additional tax reduction with the current selection.</p>
        </div>
      ) : null}
    </div>
  );
}
