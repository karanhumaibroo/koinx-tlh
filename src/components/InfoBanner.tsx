export default function InfoBanner() {
  return (
    <div className="bg-blue-500/[0.08] border border-blue-500/20 rounded-3xl px-5 py-4 flex flex-col gap-4 mb-8 sm:flex-row sm:items-start">
      <div className="flex items-start gap-3">
        <span className="text-2xl leading-none">💡</span>
      </div>
      <div className="flex-1">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[13px] font-semibold text-blue-200 mb-1">How Tax Loss Harvesting Works</p>
          <span className="text-[11px] uppercase tracking-[0.2em] text-blue-300 bg-blue-500/10 rounded-full px-3 py-1">
            Live preview
          </span>
        </div>
        <p className="text-[13px] text-slate-400 leading-relaxed">
          Select holdings with unrealised losses to simulate the impact of harvesting. The
          “After Harvesting” card updates instantly and shows how selected assets reduce your
          total capital gains.
        </p>
      </div>
    </div>
  );
}
