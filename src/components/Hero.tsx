import React from "react";
import { ArrowRight, ChevronRight, Globe } from "lucide-react";
import { siteContent } from "@/data/siteContent";
import { SearchSignalMap } from "./SearchSignalMap";
import { FadeIn } from "./FadeIn";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-36 lg:pb-24 bg-navy-950 text-white overflow-hidden">
      {/* Background Decorative Tech Elements */}
      <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[350px] sm:w-[700px] h-[300px] sm:h-[450px] hero-glow pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-7">
            {/* Eyebrow / Category Tag */}
            <FadeIn delay={100}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-navy-900 border border-brand-cyan/20 text-brand-cyan text-[11px] sm:text-xs font-mono tracking-wider uppercase shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse" />
                <span>{siteContent.hero.eyebrow}</span>
              </div>
            </FadeIn>

            {/* Main Headline */}
            <FadeIn delay={200}>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.12] sm:leading-[1.08] text-white">
                <span className="block">{siteContent.hero.headline.line1}</span>
                <span className="block text-slate-200">{siteContent.hero.headline.line2}</span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-sky-300 to-brand-blue">
                  {siteContent.hero.headline.line3}
                </span>
              </h1>
            </FadeIn>

            {/* Subheadline */}
            <FadeIn delay={300}>
              <p className="text-sm sm:text-base lg:text-lg text-slate-300 max-w-2xl leading-relaxed text-balance">
                {siteContent.hero.subheadline}
              </p>
            </FadeIn>

            {/* Dual CTAs & Institutional Badge */}
            <FadeIn delay={400}>
              <div className="space-y-4 pt-1 sm:pt-2">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <a
                    href={siteContent.hero.ctaPrimary.href}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-brand-blue text-white hover:bg-brand-hover hover:shadow-glow active:scale-[0.99] transition-all duration-200 shadow-sm"
                  >
                    <span>{siteContent.hero.ctaPrimary.label}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <a
                    href={siteContent.hero.ctaSecondary.href}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-medium bg-white/5 border border-white/10 text-slate-200 hover:bg-white/10 hover:border-white/20 active:scale-[0.99] transition-all duration-200"
                  >
                    <span>{siteContent.hero.ctaSecondary.label}</span>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </a>
                </div>

                {/* Institutional Badge */}
                <div className="flex items-center gap-2 text-[11px] sm:text-xs text-slate-400 font-mono pt-1 sm:pt-2">
                  <Globe className="w-3.5 h-3.5 text-brand-cyan shrink-0" />
                  <span>{siteContent.hero.badge}</span>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right Column: Search Signal Map Visual Pipeline */}
          <div className="lg:col-span-5 w-full">
            <FadeIn delay={350} direction="left">
              <SearchSignalMap />
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
