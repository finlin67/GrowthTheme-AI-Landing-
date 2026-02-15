'use client';

import React from "react";
import { Activity, Zap } from "lucide-react";
import ProductPhaseTile from "./components/ProductPhaseTile";

export default function App() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-[#020617] text-white font-display">
      <div className="flex h-full grow flex-col">
        {/* --- Header --- */}
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-blue-900 bg-slate-950/50 px-6 py-4 backdrop-blur-md md:px-20 lg:px-40">
          <div className="flex items-center gap-4 text-white">
            <div className="size-6 text-[#06b6d4]">
              <Zap className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-bold leading-tight tracking-[-0.015em] text-white">
              GROWTH.AI
            </h2>
          </div>
          <div className="hidden flex-1 justify-end gap-8 lg:flex">
            <div className="flex items-center gap-9">
              <a
                className="text-sm font-medium text-slate-400 transition-colors hover:text-[#06b6d4]"
                href="#"
              >
                Growth Engine
              </a>
              <a
                className="text-sm font-medium text-slate-400 transition-colors hover:text-[#06b6d4]"
                href="#"
              >
                Optimization
              </a>
              <a
                className="text-sm font-medium text-slate-400 transition-colors hover:text-[#06b6d4]"
                href="#"
              >
                Pricing
              </a>
            </div>
            <div className="flex gap-4">
              <button className="flex h-10 min-w-[120px] cursor-pointer items-center justify-center bg-gradient-to-br from-blue-600 to-cyan-500 px-5 text-sm font-bold text-white shadow-lg shadow-blue-900/50 transition-transform hover:scale-105">
                Get Started
              </button>
              <button className="flex h-10 min-w-[100px] cursor-pointer items-center justify-center border border-slate-700 bg-slate-900 px-5 text-sm font-bold text-white transition-colors hover:bg-slate-800">
                Login
              </button>
            </div>
          </div>
        </header>

        {/* --- Main Content --- */}
        <main className="flex flex-1 flex-col items-center justify-center px-4 py-12 lg:px-20">
          <div className="grid w-full max-w-[1200px] grid-cols-1 items-center gap-16 lg:grid-cols-2">
            
            {/* Left Column: Text & CTA */}
            <div className="z-10 flex flex-col gap-8">
              <div className="inline-flex items-center gap-2 border border-blue-600 bg-slate-900 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#06b6d4]">
                <span className="relative flex h-2 w-2">
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#06b6d4]"></span>
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#06b6d4] opacity-75"></span>
                </span>
                Market Growth Engine Active
              </div>
              <h1 className="text-5xl font-black leading-tight tracking-[-0.033em] text-white md:text-6xl">
                Accelerate Revenue with{" "}
                <span className="bg-gradient-to-br from-blue-500 to-cyan-400 bg-clip-text text-transparent">
                  AI Precision.
                </span>
              </h1>
              <p className="max-w-[540px] text-lg font-normal leading-relaxed text-slate-400 md:text-xl">
                The Growth Theme engine transitions data into gold. Transform
                market signals into high-converting messaging with our
                continuous learning nodes.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="flex h-14 min-w-[180px] cursor-pointer items-center justify-center bg-gradient-to-br from-blue-600 to-cyan-500 px-8 text-base font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:brightness-110">
                  Boost Conversion
                </button>
                <button className="flex h-14 min-w-[180px] cursor-pointer items-center justify-center border border-blue-800 bg-slate-900 px-8 text-base font-bold text-white transition-colors hover:bg-slate-800">
                  View Roadmap
                </button>
              </div>
              <div className="flex items-center gap-6 pt-4">
                <div className="flex -space-x-3">
                  <div className="flex h-10 w-10 items-center justify-center border border-[#020617] bg-blue-900 text-[10px] font-bold">
                    GT
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center border border-[#020617] bg-cyan-800 text-[10px] font-bold">
                    RA
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center border border-[#020617] bg-emerald-800 text-[10px] font-bold">
                    PM
                  </div>
                </div>
                <p className="text-sm text-slate-500">
                  Powering high-growth marketing teams globally
                </p>
              </div>
            </div>

            {/* Right Column: Animated Tile */}
            <div className="flex items-center justify-center w-full aspect-square max-w-[600px]">
               <ProductPhaseTile />
            </div>

          </div>
        </main>

        {/* --- Stats Strip --- */}
        <div className="mt-12 border-y border-blue-900 bg-slate-950 px-6 py-10 md:px-20 lg:px-40">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div className="flex flex-col gap-1 border-l border-cyan-700 pl-4">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Engine Latency
              </p>
              <p className="text-2xl font-bold text-white">1.8ms</p>
              <p className="text-xs font-bold uppercase tracking-tight text-[#06b6d4]">
                Turbo Mode Active
              </p>
            </div>
            <div className="flex flex-col gap-1 border-l border-cyan-700 pl-4">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Growth Capital
              </p>
              <p className="text-2xl font-bold text-white">$2.4M</p>
              <p className="text-xs font-bold uppercase tracking-tight text-emerald-400">
                Optimized Weekly
              </p>
            </div>
            <div className="flex flex-col gap-1 border-l border-cyan-700 pl-4">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                LTV Increase
              </p>
              <p className="text-2xl font-bold text-white">84%</p>
              <p className="text-xs font-bold uppercase tracking-tight text-purple-400">
                Model Confidence
              </p>
            </div>
            <div className="flex flex-col gap-1 border-l border-cyan-700 pl-4">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Avg CAC Drop
              </p>
              <p className="text-2xl font-bold text-white">-32%</p>
              <p className="text-xs font-bold uppercase tracking-tight text-[#06b6d4]">
                Q4 Performance
              </p>
            </div>
          </div>
        </div>

        {/* --- Footer --- */}
        <footer className="flex flex-col items-center justify-between gap-6 border-t border-slate-900 px-6 py-12 md:flex-row md:px-20 lg:px-40">
          <div className="flex items-center gap-4 text-slate-600">
            <Activity className="size-5" />
            <span className="text-sm font-medium">
              &copy; 2024 Product Marketing AI - Growth Theme. All rights reserved.
            </span>
          </div>
          <div className="flex gap-8">
            <a
              className="text-sm text-slate-600 transition-colors hover:text-[#06b6d4]"
              href="#"
            >
              Growth Docs
            </a>
            <a
              className="text-sm text-slate-600 transition-colors hover:text-[#06b6d4]"
              href="#"
            >
              Security
            </a>
            <a
              className="text-sm text-slate-600 transition-colors hover:text-[#06b6d4]"
              href="#"
            >
              Status
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
