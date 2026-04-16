export default function CTA() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-6">
          Stop guessing your runway.<br />
          <span className="text-emerald-600">Start knowing it.</span>
        </h2>
        <p className="text-lg text-zinc-500 mb-10 max-w-xl mx-auto">
          Join 4,200+ founders using RunwayIQ to stay ahead of their burn and make confident financial decisions.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="#calculator"
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-10 py-4 rounded-xl font-semibold text-lg transition-colors shadow-sm"
          >
            Try the calculator free
          </a>
          <a
            href="#pricing"
            className="border border-zinc-200 hover:border-zinc-300 text-zinc-700 px-10 py-4 rounded-xl font-semibold text-lg transition-colors"
          >
            See pricing
          </a>
        </div>
        <p className="text-sm text-zinc-400 mt-6">No signup required for the calculator. Upgrade when you're ready.</p>
      </div>
    </section>
  );
}
