export default function Hero() {
  return (
    <section className="pt-32 pb-24 px-6 bg-gradient-to-b from-white to-zinc-50">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-1.5 rounded-full text-sm font-medium mb-8">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
          Financial clarity for startups and scale-ups
        </div>
        <h1 className="text-5xl md:text-7xl font-bold text-zinc-900 tracking-tight leading-tight mb-6">
          Know your runway.<br />
          <span className="text-emerald-600">Make every dollar count.</span>
        </h1>
        <p className="text-xl text-zinc-500 max-w-2xl mx-auto leading-relaxed mb-10">
          RunwayIQ gives founders and CFOs a real-time view of burn rate, runway,
          and break-even — so you can make confident decisions before you run out of time.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a href="#calculator" className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3.5 rounded-xl font-semibold text-base transition-colors shadow-sm">
            Try the calculator →
          </a>
          <a href="#pricing" className="border border-zinc-200 hover:border-zinc-300 text-zinc-700 px-8 py-3.5 rounded-xl font-semibold text-base transition-colors bg-white">
            View pricing
          </a>
        </div>
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto text-center">
          <div>
            <div className="text-3xl font-bold text-zinc-900">4,200+</div>
            <div className="text-sm text-zinc-400 mt-1">Startups tracked</div>
          </div>
          <div className="border-l border-r border-zinc-200">
            <div className="text-3xl font-bold text-zinc-900">$1.8B</div>
            <div className="text-sm text-zinc-400 mt-1">Capital modeled</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-zinc-900">38 mo</div>
            <div className="text-sm text-zinc-400 mt-1">Avg runway extended</div>
          </div>
        </div>
      </div>
    </section>
  );
}
