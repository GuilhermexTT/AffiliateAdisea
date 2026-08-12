import React from "react";
import { FileText, BarChart3, Scale, MessageSquare, ArrowRight } from "lucide-react";
import { siteContent, PartnerPrinciple } from "@/data/siteContent";
import { FadeIn } from "./FadeIn";

export function PartnershipSection() {
  const getIcon = (iconName: PartnerPrinciple["iconName"]) => {
    switch (iconName) {
      case "file-text":
        return <FileText className="w-5 h-5 text-brand-cyan" />;
      case "bar-chart-3":
        return <BarChart3 className="w-5 h-5 text-brand-cyan" />;
      case "scale":
        return <Scale className="w-5 h-5 text-brand-cyan" />;
      case "message-square":
        return <MessageSquare className="w-5 h-5 text-brand-cyan" />;
      default:
        return <FileText className="w-5 h-5 text-brand-cyan" />;
    }
  };

  return (
    <section id={siteContent.partnership.id} className="py-14 sm:py-20 lg:py-28 bg-navy-950 text-white relative scroll-mt-16 sm:scroll-mt-20 overflow-hidden">
      {/* Subtle tech background */}
      <div className="absolute inset-0 bg-tech-grid opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3.5 sm:space-y-4 mb-10 sm:mb-16">
          <FadeIn delay={100}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-navy-900 border border-brand-cyan/20 text-brand-cyan text-[11px] sm:text-xs font-mono tracking-wider uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan" />
              <span>{siteContent.partnership.eyebrow}</span>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
              {siteContent.partnership.heading}
            </h2>
          </FadeIn>

          <FadeIn delay={300}>
            <p className="text-sm sm:text-base lg:text-lg text-slate-300 leading-relaxed">
              {siteContent.partnership.subheading}
            </p>
          </FadeIn>
        </div>

        {/* 4 Core Principles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12">
          {siteContent.partnership.principles.map((principle, idx) => (
            <FadeIn key={principle.title} delay={100 + idx * 90} direction="up" className="h-full">
              <div className="p-5 sm:p-6 rounded-2xl bg-navy-900/80 border border-border-dark hover:border-brand-cyan/40 transition-all duration-300 space-y-3 sm:space-y-4 h-full">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-navy-950 border border-white/10 flex items-center justify-center">
                  {getIcon(principle.iconName)}
                </div>

                <h3 className="text-base font-bold text-white tracking-tight">
                  {principle.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {principle.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Bottom Callout & CTA */}
        <FadeIn delay={300} direction="up">
          <div className="p-5 sm:p-8 rounded-2xl bg-gradient-to-r from-navy-900 via-navy-850 to-navy-900 border border-brand-cyan/20 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-5 sm:gap-6 shadow-glow">
            <div className="space-y-1 text-center sm:text-left">
              <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                Ready to discuss an offer or private partnership?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300">
                We respond promptly to affiliate managers, advertisers, and direct brand representatives.
              </p>
            </div>

            <a
              href={siteContent.partnership.cta.href}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-semibold bg-brand-blue text-white hover:bg-brand-hover hover:shadow-glow active:scale-[0.99] transition-all duration-200 shrink-0"
            >
              <span>{siteContent.partnership.cta.label}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
