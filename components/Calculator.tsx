"use client";
import { useState, useMemo } from "react";

function formatCurrency(n: number): string {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1_000) return `$${(n / 1_000).toFixed(1)}K`;
  return `$${n.toFixed(0)}`;
}

function formatMonths(n: number): string {
  if (!isFinite(n) || n < 0) return "∞";
  if (n >= 120) return "10+ years";
  const yr = Math.floor(n / 12);
  const mo = Math.round(n % 12);
  if (yr === 0) return `${mo} months`;
  if (mo === 0) return `${yr} year${yr > 1 ? "s" : ""}`;
  return `${yr}y ${mo}m`;
}

function getRunwayColor(months: number): string {
  if (!isFinite(months) || months >= 18) return "text-emerald-600";
  if (months >= 12) return "text-amber-500";
  if (months >= 6) return "text-orange-500";
  return "text-red-500";
}

function getHealthLabel(months: number): { label: string; color: string; bg: string } {
  if (!isFinite(months) || months >= 18)
    return { label: "Healthy", color: "text-emerald-700", bg: "bg-emerald-50 border-emerald-200" };
  if (months >= 12)
    return { label: "Caution", color: "text-amber-700", bg: "bg-amber-50 border-amber-200" };
  if (months >= 6)
    return { label: "Warning", color: "text-orange-700", bg: "bg-orange-50 border-orange-200" };
  return { label: "Critical", color: "text-red-700", bg: "bg-red-50 border-red-200" };
}

export default function Calculator() {
  const [cashBalance, setCashBalance] = useState(2500000);
  const [monthlyRevenue, setMonthlyRevenue] = useState(80000);
  const [headcount, setHeadcount] = useState(12);
  const [avgSalary, setAvgSalary] = useState(120000);
  const [infraMonthly, setInfraMonthly] = useState(15000);
  const [opsMonthly, setOpsMonthly] = useState(20000);
  const [revenueGrowth, setRevenueGrowth] = useState(8);

  const results = useMemo(() => {
    const headcountCost = (headcount * avgSalary) / 12;
    const totalMonthlyBurn = headcountCost + infraMonthly + opsMonthly;
    const netBurn = Math.max(0, totalMonthlyBurn - monthlyRevenue);
    const runway = netBurn > 0 ? cashBalance / netBurn : Infinity;
    const burnMultiple = monthlyRevenue > 0 ? netBurn / monthlyRevenue : Infinity;

    // Find break-even month
    let breakEvenMonth = Infinity;
    if (revenueGrowth > 0) {
      let rev = monthlyRevenue;
      for (let i = 1; i <= 60; i++) {
        rev = rev * (1 + revenueGrowth / 100);
        if (rev >= totalMonthlyBurn) {
          breakEvenMonth = i;
          break;
        }
      }
    }

    // Months until fundraise signal (6 months runway left)
    const fundraiseSignal = runway > 6 ? runway - 6 : 0;

    return {
      headcountCost,
      totalMonthlyBurn,
      netBurn,
      runway,
      burnMultiple,
      breakEvenMonth,
      fundraiseSignal,
    };
  }, [cashBalance, monthlyRevenue, headcount, avgSalary, infraMonthly, opsMonthly, revenueGrowth]);

  const health = getHealthLabel(results.runway);

  return (
    <section id="calculator" className="py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-zinc-900 mb-4">Runway calculator</h2>
          <p className="text-lg text-zinc-500 max-w-xl mx-auto">
            Enter your numbers below. Results update instantly — no signup required.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Inputs */}
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-zinc-50 rounded-2xl p-6 border border-zinc-100">
              <h3 className="font-semibold text-zinc-900 mb-5">Your financials</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField
                  label="Cash balance"
                  value={cashBalance}
                  onChange={setCashBalance}
                  prefix="$"
                  step={100000}
                  min={0}
                />
                <InputField
                  label="Monthly revenue (MRR)"
                  value={monthlyRevenue}
                  onChange={setMonthlyRevenue}
                  prefix="$"
                  step={5000}
                  min={0}
                />
                <InputField
                  label="Revenue growth / month"
                  value={revenueGrowth}
                  onChange={setRevenueGrowth}
                  suffix="%"
                  step={1}
                  min={0}
                  max={100}
                />
              </div>
            </div>

            <div className="bg-zinc-50 rounded-2xl p-6 border border-zinc-100">
              <h3 className="font-semibold text-zinc-900 mb-5">Team & expenses</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField
                  label="Headcount (FTEs)"
                  value={headcount}
                  onChange={setHeadcount}
                  suffix=" people"
                  step={1}
                  min={1}
                />
                <InputField
                  label="Avg annual salary"
                  value={avgSalary}
                  onChange={setAvgSalary}
                  prefix="$"
                  step={10000}
                  min={30000}
                />
                <InputField
                  label="Infrastructure / month"
                  value={infraMonthly}
                  onChange={setInfraMonthly}
                  prefix="$"
                  step={1000}
                  min={0}
                />
                <InputField
                  label="Ops & other / month"
                  value={opsMonthly}
                  onChange={setOpsMonthly}
                  prefix="$"
                  step={1000}
                  min={0}
                />
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-2 space-y-4">
            <div className={`rounded-2xl p-6 border ${health.bg}`}>
              <div className={`text-xs font-semibold uppercase tracking-wide mb-1 ${health.color}`}>
                Financial health
              </div>
              <div className={`text-5xl font-black ${getRunwayColor(results.runway)}`}>
                {formatMonths(results.runway)}
              </div>
              <div className="text-zinc-500 text-sm mt-1">of runway remaining</div>
              <div className={`mt-3 inline-flex px-3 py-1 rounded-full text-xs font-semibold border ${health.bg} ${health.color}`}>
                {health.label}
              </div>
            </div>

            <div className="rounded-2xl p-5 border border-zinc-100 bg-zinc-50 space-y-3">
              <MetricRow
                label="Monthly gross burn"
                value={formatCurrency(results.totalMonthlyBurn)}
                sub="total spend"
              />
              <MetricRow
                label="Monthly net burn"
                value={formatCurrency(results.netBurn)}
                sub="after revenue"
                highlight
              />
              <MetricRow
                label="Headcount cost"
                value={formatCurrency(results.headcountCost)}
                sub="per month"
              />
              <MetricRow
                label="Burn multiple"
                value={isFinite(results.burnMultiple) ? `${results.burnMultiple.toFixed(1)}x` : "—"}
                sub="net burn ÷ new ARR"
              />
              <MetricRow
                label="Break-even"
                value={isFinite(results.breakEvenMonth) ? `Month ${results.breakEvenMonth}` : "Not in range"}
                sub="at current growth"
              />
              {isFinite(results.runway) && results.runway > 6 && (
                <MetricRow
                  label="Raise signal in"
                  value={formatMonths(results.fundraiseSignal)}
                  sub="start fundraising then"
                />
              )}
            </div>

            <div className="rounded-2xl p-5 border border-zinc-100 bg-white">
              <p className="text-xs text-zinc-400 leading-relaxed">
                <span className="font-semibold text-zinc-500">Pro tip:</span>{" "}
                {results.runway < 12
                  ? "Your runway is below 12 months. Consider extending via revenue acceleration or raising now."
                  : results.burnMultiple > 2
                  ? "A burn multiple above 2x signals inefficient growth. Focus on reducing CAC or improving retention."
                  : "Solid position. Keep burn multiple below 1.5x for efficient growth."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InputField({
  label,
  value,
  onChange,
  prefix,
  suffix,
  step = 1,
  min = 0,
  max,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  prefix?: string;
  suffix?: string;
  step?: number;
  min?: number;
  max?: number;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-zinc-500 mb-1.5">{label}</label>
      <div className="relative flex items-center">
        {prefix && (
          <span className="absolute left-3 text-zinc-400 text-sm select-none">{prefix}</span>
        )}
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          step={step}
          min={min}
          max={max}
          className={`w-full bg-white border border-zinc-200 rounded-lg py-2.5 text-sm text-zinc-900 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all ${prefix ? "pl-7 pr-3" : suffix ? "pl-3 pr-14" : "px-3"}`}
        />
        {suffix && (
          <span className="absolute right-3 text-zinc-400 text-sm select-none">{suffix}</span>
        )}
      </div>
    </div>
  );
}

function MetricRow({
  label,
  value,
  sub,
  highlight,
}: {
  label: string;
  value: string;
  sub: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex items-center justify-between py-1">
      <div>
        <div className={`text-sm font-medium ${highlight ? "text-zinc-900" : "text-zinc-600"}`}>
          {label}
        </div>
        <div className="text-xs text-zinc-400">{sub}</div>
      </div>
      <div className={`text-sm font-bold tabular-nums ${highlight ? "text-emerald-600" : "text-zinc-700"}`}>
        {value}
      </div>
    </div>
  );
}
