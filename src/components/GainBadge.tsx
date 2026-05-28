import { formatINR } from "../utils/formatters";

interface Props {
  value: number;
}

export default function GainBadge({ value }: Props) {
  const isPos = value >= 0;
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
        isPos
          ? "bg-emerald-500/15 text-emerald-400"
          : "bg-red-500/15 text-red-400"
      }`}
    >
      <span className="text-[10px]">{isPos ? "▲" : "▼"}</span>
      {formatINR(value)}
    </span>
  );
}
