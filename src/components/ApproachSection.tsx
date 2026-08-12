import React from "react";
import { Search, Target, Calculator, ShieldCheck, Layout, Activity } from "lucide-react";
import { siteContent, ApproachCard } from "@/data/siteContent";
import { FadeIn } from "./FadeIn";

export function ApproachSection() {
  const getIcon = (iconName: ApproachCard["iconName"]) => {
    switch (iconName) {
      case "search":
        return <Search className="w-5 h-5 text-brand-blue" />;
      case "target":
        return <Target className="w-5 h-5 text-brand-blue" />;
      case "calculator":
        return <Calculator className="w-5 h-5 text-brand-blue" />;
      case "shield-check":
        return <ShieldCheck className="w-5 h-5 text-brand-blue" />;
      case "layout":
        return <Layout className="w-5 h-5 text-brand-blue" />;
      case "activity":
        return <Activity className="w-5 h-5 text-brand-blue" />;
      default:
        return <Search className="w-5 h-5 text-brand-blue" />;
    }
  };

  return (
    <section id={siteContent.approach.id} className="py-14 sm:py-20 lg:py-28 bg-white relative scroll-mt-16 sm:scroll-mt-20 border-t border-border-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3.5 sm:space-y-4 mb-10 sm:mb-16">
          <FadeIn delay={100}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-brand-blue/5 border border-brand-blue/15 text-brand-blue text-[11px] sm:text-xs font-mono tracking-wider uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
              <span>{siteContent.approach.eyebrow}</span>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-content-dark tracking-tight">
              {siteContent.approach.heading}
            </h2>
          </FadeIn>

          <FadeIn delay={300}>
            <p className="text-sm sm:text-base lg:text-lg text-content-muted leading-relaxed">
              {siteContent.approach.subheading}
            </p>
          </FadeIn>
        </div>

        {/* 6 Evaluation Criteria Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {siteContent.approach.cards.map((card, idx) => (
            <FadeIn key={card.number} delay={100 + idx * 80} direction="up" className="h-full">
              <div className="group p-5 sm:p-7 rounded-2xl bg-surface-muted border border-border-light hover:border-brand-blue/30 hover:bg-white hover:shadow-cardHover transition-all duration-300 relative flex flex-col justify-between h-full">
                <div>
                  {/* Number & Icon Header */}
                  <div className="flex items-center justify-between mb-4 sm:mb-5">
                    <span className="text-xs font-mono font-bold text-brand-blue bg-white border border-border-light px-2.5 py-1 rounded-md shadow-xs">
                      {card.number}
                    </span>
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white border border-border-light flex items-center justify-center group-hover:scale-110 group-hover:border-brand-blue/20 transition-all shadow-xs">
                      {getIcon(card.iconName)}
                    </div>
                  </div>

                  {/* Card Title */}
                  <h3 className="text-base sm:text-lg font-bold text-content-dark tracking-tight mb-2 group-hover:text-brand-blue transition-colors">
                    {card.title}
                  </h3>

                  {/* Card Description */}
                  <p className="text-xs sm:text-sm text-content-muted leading-relaxed">
                    {card.description}
                  </p>
                </div>

                {/* Bottom Subtle Status Line */}
                <div className="mt-5 sm:mt-6 pt-3 border-t border-border-light/60 flex items-center gap-2 text-[10px] sm:text-[11px] font-mono text-content-subtle">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>Pre-Launch Criterion</span>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
