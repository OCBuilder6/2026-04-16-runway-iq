const steps = [
  {
    number: "01",
    title: "Enter your financials",
    description:
      "Input your current cash balance, monthly revenue, and key expense categories — headcount, infrastructure, and ops.",
  },
  {
    number: "02",
    title: "Model your scenarios",
    description:
      "Adjust hiring plans, revenue growth assumptions, and one-time expenses to see how each decision affects your runway.",
  },
  {
    number: "03",
    title: "Get your runway score",
    description:
      "RunwayIQ calculates your runway, burn multiple, and break-even month — plus a plain-English summary you can share with your board.",
  },
  {
    number: "04",
    title: "Track it every month",
    description:
      "Set up automatic monthly snapshots. Catch burn creep early and keep your team aligned on the financial plan.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-6 bg-zinc-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-zinc-900 mb-4">How it works</h2>
          <p className="text-lg text-zinc-500 max-w-xl mx-auto">
            From zero to financial clarity in under 5 minutes.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {steps.map((step) => (
            <div key={step.number} className="bg-white rounded-2xl p-8 border border-zinc-100">
              <div className="text-4xl font-black text-emerald-100 mb-4 select-none">{step.number}</div>
              <h3 className="font-semibold text-zinc-900 text-xl mb-3">{step.title}</h3>
              <p className="text-zinc-500 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
