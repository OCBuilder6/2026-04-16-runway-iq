const plans = [
  {
    name: "Starter",
    price: "Free",
    period: "",
    description: "For founders who need basic runway clarity.",
    cta: "Get started",
    features: [
      "Runway calculator (unlimited)",
      "1 scenario at a time",
      "Monthly snapshot (manual)",
      "PDF export (watermarked)",
      "Email support",
    ],
    highlight: false,
  },
  {
    name: "Growth",
    price: "$49",
    period: "/month",
    description: "For teams actively managing burn and planning a raise.",
    cta: "Start 14-day trial",
    features: [
      "Everything in Starter",
      "5 saved scenarios",
      "Automatic monthly snapshots",
      "Fundraising timeline alerts",
      "Clean PDF / slide exports",
      "Slack integration",
      "Priority email support",
    ],
    highlight: true,
  },
  {
    name: "Scale",
    price: "$149",
    period: "/month",
    description: "For CFOs and finance teams managing complex models.",
    cta: "Contact sales",
    features: [
      "Everything in Growth",
      "Unlimited scenarios",
      "Multi-entity support",
      "Bank & QuickBooks sync",
      "Board report automation",
      "SSO & team roles",
      "Dedicated CSM",
    ],
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 px-6 bg-zinc-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-zinc-900 mb-4">Simple, honest pricing</h2>
          <p className="text-lg text-zinc-500 max-w-xl mx-auto">
            Start free. Upgrade when you need scenario modeling, alerts, or team access.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-8 flex flex-col ${
                plan.highlight
                  ? "bg-emerald-600 text-white shadow-xl shadow-emerald-200"
                  : "bg-white border border-zinc-100"
              }`}
            >
              <div className={`text-sm font-semibold mb-1 ${plan.highlight ? "text-emerald-100" : "text-zinc-400"}`}>
                {plan.name}
              </div>
              <div className="flex items-end gap-1 mb-2">
                <span className={`text-4xl font-black ${plan.highlight ? "text-white" : "text-zinc-900"}`}>
                  {plan.price}
                </span>
                {plan.period && (
                  <span className={`text-sm mb-1 ${plan.highlight ? "text-emerald-200" : "text-zinc-400"}`}>
                    {plan.period}
                  </span>
                )}
              </div>
              <p className={`text-sm mb-6 ${plan.highlight ? "text-emerald-100" : "text-zinc-500"}`}>
                {plan.description}
              </p>
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <span className={plan.highlight ? "text-emerald-200 mt-0.5" : "text-emerald-500 mt-0.5"}>✓</span>
                    <span className={plan.highlight ? "text-emerald-50" : "text-zinc-600"}>{f}</span>
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-3 rounded-xl font-semibold text-sm transition-colors ${
                  plan.highlight
                    ? "bg-white text-emerald-600 hover:bg-emerald-50"
                    : "bg-emerald-600 text-white hover:bg-emerald-700"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
        <p className="text-center text-sm text-zinc-400 mt-8">
          All plans include a 14-day free trial on paid tiers. No credit card required for Starter.
        </p>
      </div>
    </section>
  );
}
