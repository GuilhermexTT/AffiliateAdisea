"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { siteContent } from "@/data/siteContent";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md border-b border-border-light shadow-sm text-content-dark py-3"
            : "bg-navy-950/80 backdrop-blur-md border-b border-white/10 text-white py-3.5 sm:py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo / Monogram */}
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded-lg p-1"
            >
              <div
                className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center font-heading font-bold text-xs sm:text-sm tracking-tight transition-transform group-hover:scale-105 ${
                  isScrolled
                    ? "bg-brand-blue text-white shadow-sm"
                    : "bg-gradient-to-br from-brand-blue to-brand-cyan text-white shadow-glow"
                }`}
              >
                AA
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-sm sm:text-base tracking-tight leading-none">
                  {siteContent.nav.brand}
                </span>
                <span
                  className={`text-[9px] sm:text-[10px] font-mono tracking-wider uppercase mt-0.5 sm:mt-1 ${
                    isScrolled ? "text-content-muted" : "text-slate-400"
                  }`}
                >
                  Media Buying
                </span>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <nav className="hidden md:flex items-center gap-7">
              {siteContent.nav.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-brand-blue ${
                    isScrolled
                      ? "text-content-dark/80 hover:text-brand-blue"
                      : "text-slate-200 hover:text-brand-cyan"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-4">
              <a
                href={siteContent.nav.cta.href}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 shadow-sm ${
                  isScrolled
                    ? "bg-navy-950 text-white hover:bg-brand-blue hover:shadow-glowBlue"
                    : "bg-brand-blue text-white hover:bg-brand-hover hover:shadow-glow"
                }`}
              >
                <span>{siteContent.nav.cta.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Mobile Menu Toggle Button */}
            <div className="flex md:hidden items-center gap-2">
              <a
                href={siteContent.nav.cta.href}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-colors ${
                  isScrolled
                    ? "bg-brand-blue text-white"
                    : "bg-white/10 text-white border border-white/20"
                }`}
              >
                Contact
              </a>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                type="button"
                className={`p-2 rounded-lg border transition-colors ${
                  isScrolled
                    ? "border-border-light text-content-dark hover:bg-surface-subtle"
                    : "border-white/10 text-white hover:bg-white/10"
                }`}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-border-light bg-white text-content-dark shadow-2xl animate-in slide-in-from-top-2 duration-200">
            <div className="max-w-7xl mx-auto px-4 pt-4 pb-6 space-y-4">
              <div className="grid grid-cols-1 gap-1">
                {siteContent.nav.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold text-content-dark hover:bg-surface-subtle hover:text-brand-blue transition-colors border border-transparent hover:border-border-light"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-4 h-4 text-content-subtle" />
                  </a>
                ))}
              </div>

              <div className="pt-2 border-t border-border-light space-y-3">
                <a
                  href={siteContent.nav.cta.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl text-sm font-semibold bg-brand-blue text-white hover:bg-brand-hover shadow-sm active:scale-[0.99] transition-all"
                >
                  <span>{siteContent.nav.cta.label}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <div className="flex items-center justify-between text-xs text-content-muted font-mono px-1">
                  <span>Based in Brazil</span>
                  <a href={`mailto:${siteContent.contact.email}`} className="text-brand-blue font-semibold">
                    {siteContent.contact.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Backdrop overlay for mobile */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="md:hidden fixed inset-0 bg-navy-950/60 backdrop-blur-xs z-40"
          aria-hidden="true"
        />
      )}
    </>
  );
}
