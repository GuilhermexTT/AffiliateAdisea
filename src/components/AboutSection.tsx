import React from "react";
import { Shield, Building2, MapPin } from "lucide-react";
import { siteContent } from "@/data/siteContent";
import { FadeIn } from "./FadeIn";

export function AboutSection() {
  return (
    <section id={siteContent.about.id} className="py-14 sm:py-20 lg:py-28 bg-surface-muted relative scroll-mt-16 sm:scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start">
          {/* Left Column: Heading and Narrative */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <FadeIn delay={100}>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-brand-blue/5 border border-brand-blue/15 text-brand-blue text-[11px] sm:text-xs font-mono tracking-wider uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
                <span>{siteContent.about.eyebrow}</span>
              </div>
            </FadeIn>

            <FadeIn delay={200}>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-content-dark tracking-tight">
                {siteContent.about.heading}
              </h2>
            </FadeIn>

            <FadeIn delay={300}>
              <div className="space-y-3.5 sm:space-y-4 text-sm sm:text-base lg:text-lg text-content-muted leading-relaxed">
                {siteContent.about.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </FadeIn>

            {/* Core Values / Commitments */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-2 sm:pt-4">
              {siteContent.about.coreValues.map((val, idx) => (
                <FadeIn key={val.title} delay={350 + idx * 100} direction="up">
                  <div className="p-3.5 sm:p-4 rounded-xl bg-white border border-border-light shadow-sm space-y-1 h-full">
                    <div className="text-xs font-bold text-content-dark tracking-tight">
                      {val.title}
                    </div>
                    <div className="text-[11px] sm:text-xs text-content-muted leading-relaxed">
                      {val.text}
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          {/* Right Column: Structured Operator Profile Card */}
          <div className="lg:col-span-5 w-full">
            <FadeIn delay={300} direction="left">
              <div className="p-5 sm:p-8 rounded-2xl bg-white border border-border-light shadow-card space-y-5 sm:space-y-6">
                <div className="border-b border-border-light pb-4 sm:pb-5">
                  <div className="text-[10px] sm:text-[11px] font-mono tracking-wider uppercase text-content-muted mb-1">
                    Operator & Founder
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-content-dark tracking-tight">
                    {siteContent.about.founderDetail.name}
                  </h3>
                  <div className="text-xs font-medium text-brand-blue mt-1">
                    {siteContent.about.founderDetail.role}
                  </div>
                </div>

                <div className="space-y-3 text-xs text-content-muted">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-surface-subtle border border-border-light shrink-0">
                      <Building2 className="w-4 h-4 text-brand-blue" />
                    </div>
                    <div>
                      <span className="block font-semibold text-content-dark">Operational Focus</span>
                      <span>{siteContent.about.founderDetail.focus}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-surface-subtle border border-border-light shrink-0">
                      <MapPin className="w-4 h-4 text-brand-blue" />
                    </div>
                    <div>
                      <span className="block font-semibold text-content-dark">Base & Reach</span>
                      <span>{siteContent.about.founderDetail.base}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-surface-subtle border border-border-light shrink-0">
                      <Shield className="w-4 h-4 text-brand-blue" />
                    </div>
                    <div>
                      <span className="block font-semibold text-content-dark">Standard of Conduct</span>
                      <span>Direct partner communication, trademark compliance & verifiable search intent.</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 sm:p-3.5 rounded-xl bg-surface-subtle border border-border-light text-[10px] sm:text-[11px] font-mono text-content-muted leading-relaxed">
                  <span className="text-content-dark font-semibold">Verification:</span> Independent legal entity registered under CNPJ 66.696.773/0001-62 in Brazil.
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
