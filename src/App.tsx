import { useCapitalGains } from "./hooks/useCapitalGains";
import { useHoldings } from "./hooks/useHoldings";
import { useHarvesting } from "./hooks/useHarvesting";
import Header from "./components/Header";
import InfoBanner from "./components/InfoBanner";
import CapitalGainsCard from "./components/CapitalGainsCard";
import HoldingsTable from "./components/HoldingsTable";
import { formatINRFull } from "./utils/formatters";

export default function App() {
  const { data: capitalGains, loading: gainsLoading, error: gainsError } = useCapitalGains();
  const { data: holdings, loading: holdingsLoading, error: holdingsError } = useHoldings();

  const {
    selected,
    toggleOne,
    toggleAll,
    clearAll,
    allSelected,
    someSelected,
    afterGains,
    savings,
    hasSavings,
  } = useHarvesting(capitalGains, holdings);

  const selectedHoldings = holdings.filter((holding) => selected.has(holding.id));
  const selectedValue = selectedHoldings.reduce(
    (sum, holding) => sum + holding.holdings * holding.currentPrice,
    0
  );

  return (
    <div className="min-h-screen bg-[#060d1a] text-slate-200 font-sans">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {/* Page title */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-1 h-8 rounded-full bg-gradient-to-b from-blue-400 to-blue-700" />
            <h1 className="text-[28px] font-extrabold text-slate-50 tracking-tight">
              Tax Loss Harvesting
            </h1>
          </div>
          <p className="text-[14px] text-slate-500 pl-4">
            Optimise your crypto tax liability by strategically realising losses · FY 2024–25
          </p>
        </div>

        <InfoBanner />

        {/* Error state for gains */}
        {gainsError && (
          <div className="mb-6 px-5 py-4 rounded-xl bg-red-500/10 border border-red-500/25 text-red-400 text-sm text-center">
            ⚠️ {gainsError}
          </div>
        )}

        {/* Capital Gains Cards */}
        {!gainsError && (
          <div className="grid gap-4 mb-8 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
            <CapitalGainsCard
              title="Pre-Harvesting"
              gains={capitalGains ?? { stcg: { profits: 0, losses: 0 }, ltcg: { profits: 0, losses: 0 } }}
              isAfter={false}
              loading={gainsLoading}
            />

            {/* Arrow connector */}
            <div className="hidden lg:flex items-center justify-center flex-shrink-0 self-center">
              <div className="w-9 h-9 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-slate-500 text-base">
                →
              </div>
            </div>

            <CapitalGainsCard
              title="After Harvesting"
              gains={afterGains ?? capitalGains ?? { stcg: { profits: 0, losses: 0 }, ltcg: { profits: 0, losses: 0 } }}
              isAfter={true}
              savings={savings}
              hasSavings={hasSavings}
              loading={gainsLoading}
            />
          </div>
        )}

        {selected.size > 0 && (
          <div className="mb-8 grid gap-4 sm:grid-cols-[1.25fr_0.75fr]">
            <div className="rounded-3xl border border-white/[0.08] bg-slate-950/80 p-5 shadow-[0_20px_80px_-50px_rgba(15,23,42,0.8)]">
              <p className="text-sm font-semibold text-slate-400 uppercase tracking-[0.22em]">
                Selected holdings
              </p>
              <p className="mt-4 text-3xl font-extrabold text-white">{selected.size} asset{selected.size > 1 ? "s" : ""}</p>
              <p className="mt-2 text-sm text-slate-500">
                These assets are included in the “After Harvesting” simulation.
              </p>
            </div>

            <div className="rounded-3xl border border-white/[0.08] bg-slate-950/80 p-5 shadow-[0_20px_80px_-50px_rgba(15,23,42,0.8)]">
              <p className="text-sm font-semibold text-slate-400 uppercase tracking-[0.22em]">
                Selected value
              </p>
              <p className="mt-4 text-3xl font-extrabold text-white">{formatINRFull(selectedValue)}</p>
              <p className="mt-2 text-sm text-slate-500">
                Total current market value of the selected holdings.
              </p>
            </div>
          </div>
        )}

        {/* Holdings Table */}
        <HoldingsTable
          holdings={holdings}
          selected={selected}
          allSelected={allSelected}
          someSelected={someSelected}
          onToggleOne={toggleOne}
          onToggleAll={toggleAll}
          onClear={clearAll}
          loading={holdingsLoading}
          error={holdingsError}
        />

        {/* Footer */}
        <div className="mt-10 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-[12px] text-slate-600">© 2025 KoinX · Tax Loss Harvesting Tool</p>
          <p className="text-[12px] text-slate-600">All figures are estimates · Not financial advice</p>
        </div>
      </main>
    </div>
  );
}
