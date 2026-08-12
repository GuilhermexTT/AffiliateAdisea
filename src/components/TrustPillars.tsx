import React from "react";
import { Search, Filter, Globe2 } from "lucide-react";
import { siteContent } from "@/data/siteContent";
import { FadeIn } from "./FadeIn";

export function TrustPillars() {
  const iconMap = {
    0: <Search className="w-5 h-5 text-brand-blue" />,
    1: <Filter className="w-5 h-5 text-brand-blue" />,
    2: <Globe2 className="w-5 h-5 text-brand-blue" />,
  };

  return (
    <section className="relative -mt-3 sm:-mt-6 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
        {siteContent.trustPillars.map((pillar, idx) => (
          <FadeIn key={pillar.title} delay={idx * 120} direction="up" className="h-full">
            <div className="group p-5 sm:p-7 rounded-2xl bg-white border border-border-light shadow-card hover:shadow-cardHover transition-all duration-300 relative overflow-hidden h-full flex flex-col justify-between">
              <div>
                {/* Top Tag & Icon */}
                <div className="flex items-center justify-between mb-3.5 sm:mb-4">
                  <span className="text-[10px] sm:text-[11px] font-mono tracking-wider font-semibold text-brand-blue uppercase bg-brand-blue/5 border border-brand-blue/10 px-2.5 py-1 rounded-md">
                    {pillar.tag}
                  </span>
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-surface-subtle border border-border-light flex items-center justify-center group-hover:scale-105 transition-transform">
                    {iconMap[idx as keyof typeof iconMap]}
                  </div>
                </div>

                {/* Title */}
                <h2 className="text-base sm:text-lg font-bold text-content-dark tracking-tight mb-2">
                  {pillar.title}
                </h2>

                {/* Description */}
                <p className="text-xs sm:text-sm text-content-muted leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
