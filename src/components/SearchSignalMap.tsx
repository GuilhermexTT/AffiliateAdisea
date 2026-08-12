"use client";

import React, { useState } from "react";
import { Search, Activity, ShieldCheck, DollarSign, Target, CheckCircle2, ArrowRight } from "lucide-react";

interface NodeItem {
  id: string;
  label: string;
  category: string;
  description: string;
  icon: React.ReactNode;
  active: boolean;
}

export function SearchSignalMap() {
  const [selectedNode, setSelectedNode] = useState<string | null>("intent");

  const nodes: NodeItem[] = [
    {
      id: "demand",
      label: "Demand",
      category: "Volume & Trends",
      description: "Search frequency & commercial keyword activity verification.",
      icon: <Search className="w-4 h-4 text-brand-cyan" />,
      active: true,
    },
    {
      id: "intent",
      label: "Intent",
      category: "Query Qualification",
      description: "High-intent buyer qualifiers and commercial inquiry depth.",
      icon: <Target className="w-4 h-4 text-brand-cyan" />,
      active: true,
    },
    {
      id: "economics",
      label: "Economics",
      category: "Unit Feasibility",
      description: "Payout ratio, expected CPC ranges, and margin feasibility.",
      icon: <DollarSign className="w-4 h-4 text-brand-cyan" />,
      active: true,
    },
    {
      id: "compliance",
      label: "Compliance",
      category: "Policy & Trademark",
      description: "Partner-specific search rules, trademark & bidding guidelines.",
      icon: <ShieldCheck className="w-4 h-4 text-brand-cyan" />,
      active: true,
    },
    {
      id: "risk",
      label: "Risk Factor",
      category: "Funnel Integrity",
      description: "Destination stability, attribution reliability, and test sizing.",
      icon: <Activity className="w-4 h-4 text-brand-cyan" />,
      active: true,
    },
  ];

  return (
    <div className="w-full relative rounded-2xl border border-border-dark bg-navy-900/90 p-4 sm:p-5 md:p-6 backdrop-blur-xl shadow-cardDark">
      {/* Decorative Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 sm:pb-4 mb-4 sm:mb-5 border-b border-white/10 gap-2">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-brand-cyan shadow-[0_0_8px_#35C7FF] animate-pulse shrink-0" />
          <span className="text-[10px] sm:text-[11px] font-mono tracking-wider uppercase text-slate-300 font-semibold truncate">
            Search Signal Evaluation Architecture
          </span>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[9px] sm:text-[10px] text-slate-400 self-start sm:self-auto">
          <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10">PPC / GOOGLE ADS</span>
        </div>
      </div>

      {/* 1. Input Stage: Search Signal */}
      <div className="space-y-3 sm:space-y-4">
        <div className="rounded-xl border border-border-dark bg-navy-950/80 p-3 sm:p-3.5">
          <div className="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-2 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
              01 • Inbound Search Signal
            </span>
            <span className="text-brand-cyan text-[9px] sm:text-[10px]">Verified Stream</span>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 bg-navy-900/90 rounded-lg px-2.5 sm:px-3 py-2 sm:py-2.5 border border-white/5">
            <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-cyan shrink-0" />
            <div className="flex-1 font-mono text-[11px] sm:text-xs text-slate-200 truncate">
              [Commercial Search Query]
            </div>
            <span className="text-[8px] sm:text-[9px] font-mono px-2 py-0.5 rounded bg-brand-blue/20 text-brand-cyan border border-brand-cyan/20 shrink-0">
              Active Filter
            </span>
          </div>
        </div>

        {/* 2. Connected Evaluation Grid / Nodes */}
        <div className="relative">
          {/* Signal Indicator Label */}
          <div className="flex items-center justify-between my-2 px-1">
            <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan" />
              02 • Multi-Factor Evaluation Matrix
            </span>
            <span className="text-[9px] sm:text-[10px] font-mono text-slate-500">5-Point Filter</span>
          </div>

          {/* Node Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-2.5">
            {nodes.map((node) => {
              const isSelected = selectedNode === node.id;
              return (
                <button
                  key={node.id}
                  onClick={() => setSelectedNode(node.id)}
                  type="button"
                  className={`text-left p-2.5 sm:p-3 rounded-xl transition-all duration-200 border active:scale-[0.99] ${
                    isSelected
                      ? "bg-navy-800/90 border-brand-cyan/50 shadow-[0_0_15px_rgba(53,199,255,0.12)]"
                      : "bg-navy-950/60 border-white/10 hover:border-white/20 hover:bg-navy-900/60"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <div className="p-1 rounded bg-brand-blue/15 border border-brand-cyan/20">
                        {node.icon}
                      </div>
                      <span className="text-xs font-semibold text-white tracking-tight">
                        {node.label}
                      </span>
                    </div>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#34D399]" />
                  </div>
                  <div className="text-[9px] sm:text-[10px] font-mono text-brand-cyan/80 mb-0.5">{node.category}</div>
                  <p className="text-[10px] sm:text-[11px] text-slate-300 leading-relaxed">
                    {node.description}
                  </p>
                </button>
              );
            })}

            {/* Decision Gate Card */}
            <div className="p-2.5 sm:p-3 rounded-xl border border-dashed border-white/15 bg-navy-950/40 flex flex-col justify-center">
              <div className="text-[9px] sm:text-[10px] font-mono text-slate-400 uppercase mb-1">Decision Gate</div>
              <p className="text-[10px] sm:text-[11px] text-slate-300 leading-snug">
                All 5 criteria must satisfy standards before initiating traffic.
              </p>
            </div>
          </div>
        </div>

        {/* 3. Output Stage: Controlled Launch */}
        <div className="rounded-xl border border-emerald-500/30 bg-gradient-to-r from-navy-950/90 to-emerald-950/20 p-3 sm:p-3.5 mt-2 sm:mt-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400" />
              </div>
              <div>
                <div className="text-[9px] sm:text-[10px] font-mono text-emerald-400 uppercase tracking-wider font-semibold flex items-center gap-1">
                  03 • Qualified Traffic Activation
                </div>
                <div className="text-[11px] sm:text-xs font-semibold text-white">
                  Controlled Launch & Data-Driven Scaling
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-mono text-slate-300 bg-white/5 px-2.5 py-1 rounded-md border border-white/10 self-start sm:self-auto">
              <span>Targeted PPC</span>
              <ArrowRight className="w-3 h-3 text-brand-cyan" />
              <span className="text-brand-cyan">Dedicated Offer</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Microcopy */}
      <div className="mt-3 sm:mt-4 pt-3 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between text-[9px] sm:text-[10px] font-mono text-slate-400 gap-1">
        <span className="flex items-center gap-1">
          <span className="w-1 h-1 rounded-full bg-slate-400" />
          Zero Speculative Traffic
        </span>
        <span className="text-slate-400">Strict Partner Policy Alignment</span>
      </div>
    </div>
  );
}
