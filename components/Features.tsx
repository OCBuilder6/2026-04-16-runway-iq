const features = [
  {
    icon: "📊",
    title: "Live burn tracking",
    description:
      "Connect your bank accounts and accounting tools. RunwayIQ automatically calculates your monthly burn and updates your runway in real time.",
  },
  {
    icon: "🔮",
    title: "Scenario modeling",
    description:
      "Model best-case, base-case, and worst-case scenarios. Understand exactly what hiring or cutting headcount does to your runway before making the call.",
  },
  {
    icon: "🎯",
    title: "Break-even forecasting",
    description:
      "Set revenue targets and see when you'll cross break-even. RunwayIQ shows you the growth rate you need to achieve default alive.",
  },
  {
    icon: "📅",
    title: "Fundraising timeline",
    description:
      "Know when to start your next raise. Get auto-generated signals at 12, 9, and 6 months of runway so you're never caught off guard.",
  },
  {
    icon: "💼",
    title: "Investor-ready reports",
    description:
      "Export clean, one-page financial snapshots for board meetings and investor updates. No spreadsheet wrangling required.",
  },
  {
    icon: "🔔",
    title: "Runway alerts",
    description:
      "Set custom thresholds. Get Slack or email alerts when burn spikes or runway drops below your comfort level.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-zinc-900 mb-4">
            Everything you need to stay solvent
          </h2>
          <p className="text-lg text-zinc-500 max-w-xl mx-auto">
            Built for founders who want financial clarity without the CFO overhead.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="p-6 rounded-2xl border border-zinc-100 hover:border-emerald-100 hover:bg-emerald-50/30 transition-all"
            >
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="font-semibold text-zinc-900 mb-2 text-lg">{f.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
