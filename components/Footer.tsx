export default function Footer() {
  return (
    <footer className="bg-zinc-50 border-t border-zinc-100 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 bg-emerald-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-xs font-bold">R</span>
              </div>
              <span className="font-semibold text-zinc-900">RunwayIQ</span>
            </div>
            <p className="text-sm text-zinc-500 max-w-xs">
              Financial clarity for founders. Know your runway, model your scenarios, raise with confidence.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-sm">
            <div>
              <div className="font-semibold text-zinc-900 mb-3">Product</div>
              <ul className="space-y-2 text-zinc-500">
                <li><a href="#features" className="hover:text-zinc-900">Features</a></li>
                <li><a href="#calculator" className="hover:text-zinc-900">Calculator</a></li>
                <li><a href="#pricing" className="hover:text-zinc-900">Pricing</a></li>
              </ul>
            </div>
            <div>
              <div className="font-semibold text-zinc-900 mb-3">Company</div>
              <ul className="space-y-2 text-zinc-500">
                <li><a href="#" className="hover:text-zinc-900">About</a></li>
                <li><a href="#" className="hover:text-zinc-900">Blog</a></li>
                <li><a href="#" className="hover:text-zinc-900">Careers</a></li>
              </ul>
            </div>
            <div>
              <div className="font-semibold text-zinc-900 mb-3">Legal</div>
              <ul className="space-y-2 text-zinc-500">
                <li><a href="#" className="hover:text-zinc-900">Privacy</a></li>
                <li><a href="#" className="hover:text-zinc-900">Terms</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="border-t border-zinc-200 pt-6 text-sm text-zinc-400">
          © 2026 RunwayIQ. Built by RichF Labs.
        </div>
      </div>
    </footer>
  );
}
