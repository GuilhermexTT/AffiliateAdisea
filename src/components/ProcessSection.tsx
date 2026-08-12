import React from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { siteContent } from "@/data/siteContent";
import { FadeIn } from "./FadeIn";

export function ProcessSection() {
  return (
    <section id={siteContent.process.id} className="py-14 sm:py-20 lg:py-28 bg-surface-muted relative scroll-mt-16 sm:scroll-mt-20 border-t border-border-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3.5 sm:space-y-4 mb-10 sm:mb-16">
          <FadeIn delay={100}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-brand-blue/5 border border-brand-blue/15 text-brand-blue text-[11px] sm:text-xs font-mono tracking-wider uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
              <span>{siteContent.process.eyebrow}</span>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-content-dark tracking-tight">
              {siteContent.process.heading}
            </h2>
          </FadeIn>

          <FadeIn delay={300}>
            <p className="text-sm sm:text-base lg:text-lg text-content-muted leading-relaxed">
              {siteContent.process.subheading}
            </p>
          </FadeIn>
        </div>

        {/* Process Steps */}
        <div className="relative">
          {/* Desktop Connecting Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-blue/20 via-brand-blue/40 to-brand-cyan/40 -translate-y-8 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 relative z-10">
            {siteContent.process.steps.map((step, idx) => (
              <FadeIn key={step.number} delay={120 + idx * 100} direction="up" className="h-full">
                <div className="group p-5 sm:p-6 rounded-2xl bg-white border border-border-light shadow-card hover:shadow-cardHover hover:border-brand-blue/30 transition-all duration-300 flex flex-col justify-between relative h-full">
                  {/* Mobile Step Progress Indicator */}
                  <div className="flex lg:hidden items-center gap-2 text-[10px] font-mono text-brand-blue uppercase mb-2 font-semibold">
                    <span>Step {idx + 1} of 4</span>
                  </div>

                  <div>
                    {/* Step Number Badge */}
                    <div className="flex items-center justify-between mb-3 sm:mb-4">
                      <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-brand-blue/10 border border-brand-blue/20 text-brand-blue font-mono font-bold text-xs sm:text-sm flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white transition-all shadow-xs">
                        {step.number}
                      </span>
                      {idx < siteContent.process.steps.length - 1 && (
                        <span className="hidden lg:flex text-content-subtle">
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="text-sm sm:text-base font-bold text-content-dark tracking-wider uppercase mb-1.5 sm:mb-2">
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-content-muted leading-relaxed mb-4">
                      {step.description}
                    </p>
                  </div>

                  {/* Sub-details list */}
                  <div className="pt-3.5 sm:pt-4 border-t border-border-light space-y-1.5 sm:space-y-2">
                    {step.details.map((detail, dIdx) => (
                      <div key={dIdx} className="flex items-center gap-2 text-[10px] sm:text-[11px] text-content-muted">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-blue shrink-0" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
