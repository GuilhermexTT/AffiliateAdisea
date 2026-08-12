import React from "react";
import Image from "next/image";
import { Mail, Globe } from "lucide-react";
import { siteContent } from "@/data/siteContent";

export function Footer() {
  return (
    <footer className="bg-navy-950 text-white border-t border-white/10 py-10 sm:py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 sm:gap-8 pb-8 sm:pb-10 border-b border-white/10">
          {/* Brand & Logo */}
          <div className="space-y-1.5 sm:space-y-2">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="relative w-8 h-8 flex items-center justify-center shrink-0">
                <Image
                  src="/logo.png"
                  alt="Adisea Affiliate Logo"
                  width={32}
                  height={32}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-heading font-bold text-base sm:text-lg text-white">
                {siteContent.footer.brand}
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-slate-400 font-mono">
              {siteContent.footer.tagline}
            </p>
          </div>

          {/* Contact & Location Details */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 text-xs text-slate-300 font-mono">
            <div className="flex items-center gap-2">
              <Globe className="w-3.5 h-3.5 text-brand-cyan" />
              <span>{siteContent.footer.country}</span>
            </div>
            <a
              href={`mailto:${siteContent.footer.email}`}
              className="flex items-center gap-2 text-slate-300 hover:text-brand-cyan transition-colors py-1"
            >
              <Mail className="w-3.5 h-3.5 text-brand-cyan" />
              <span>{siteContent.footer.email}</span>
            </a>
          </div>
        </div>

        {/* Legal Entity & Copyright */}
        <div className="pt-6 sm:pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 sm:gap-4 text-[11px] sm:text-xs text-slate-400 font-mono">
          <div className="space-y-0.5 sm:space-y-1">
            <div>Legal Entity: {siteContent.footer.legalName}</div>
            <div>{siteContent.footer.cnpj}</div>
          </div>
          <div className="pt-2 sm:pt-0">{siteContent.footer.copyright}</div>
        </div>
      </div>
    </footer>
  );
}
