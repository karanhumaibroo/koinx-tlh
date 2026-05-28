export default function Header() {
  return (
    <header className="bg-white/[0.025] border-b border-white/[0.06] sticky top-0 z-10 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-500 to-sky-500 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-500/25">
            K
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[18px] font-extrabold text-white tracking-tight">KoinX</span>
              <span className="text-[11px] text-slate-500 font-medium">Tax Intelligence</span>
            </div>
            <p className="text-[12px] text-slate-400"> Crypto harvesting dashboard · built by KoinX</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-3 py-1.5 rounded-full bg-white/[0.06] text-slate-300 border border-white/[0.08]">
            About us
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-3 py-1.5 rounded-full bg-white/[0.06] text-slate-300 border border-white/[0.08]">
            Home
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-3 py-1.5 rounded-full bg-white/[0.06] text-slate-300 border border-white/[0.08]">
            Settings
          </span>
        </div>
      </div>
    </header>
  );
}
