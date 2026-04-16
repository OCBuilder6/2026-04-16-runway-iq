"use client";
import { useState } from "react";

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur border-b border-zinc-100">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-emerald-600 rounded-lg flex items-center justify-center">
            <span className="text-white text-xs font-bold">R</span>
          </div>
          <span className="font-semibold text-zinc-900 text-lg">RunwayIQ</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-zinc-600">
          <a href="#features" className="hover:text-zinc-900 transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-zinc-900 transition-colors">How it works</a>
          <a href="#calculator" className="hover:text-zinc-900 transition-colors">Calculator</a>
          <a href="#pricing" className="hover:text-zinc-900 transition-colors">Pricing</a>
        </div>
        <div className="hidden md:flex items-center gap-3">
          <button className="text-sm text-zinc-600 hover:text-zinc-900 px-4 py-2 transition-colors">Sign in</button>
          <button className="text-sm bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
            Get started free
          </button>
        </div>
        <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
          <div className="w-5 h-0.5 bg-zinc-900 mb-1"></div>
          <div className="w-5 h-0.5 bg-zinc-900 mb-1"></div>
          <div className="w-5 h-0.5 bg-zinc-900"></div>
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-zinc-100 bg-white px-6 py-4 flex flex-col gap-4 text-sm text-zinc-600">
          <a href="#features" onClick={() => setOpen(false)}>Features</a>
          <a href="#how-it-works" onClick={() => setOpen(false)}>How it works</a>
          <a href="#calculator" onClick={() => setOpen(false)}>Calculator</a>
          <a href="#pricing" onClick={() => setOpen(false)}>Pricing</a>
          <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium text-left">Get started free</button>
        </div>
      )}
    </nav>
  );
}
