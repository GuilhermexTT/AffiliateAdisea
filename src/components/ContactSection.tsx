"use client";

import React, { useState } from "react";
import { Mail, Copy, Check, Send, AlertCircle } from "lucide-react";
import { siteContent } from "@/data/siteContent";
import { FadeIn } from "./FadeIn";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    website: "",
    message: "",
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error" | "info";
    text: string;
  } | null>(null);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(siteContent.contact.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage(null);

    // Check basic validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatusMessage({
        type: "error",
        text: "Please fill in all required fields (Name, Work Email, and Message).",
      });
      setIsSubmitting(false);
      return;
    }

    const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

    if (endpoint) {
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(formData),
        });

        if (response.ok) {
          setStatusMessage({
            type: "success",
            text: "Your inquiry has been successfully sent. We will review and reply promptly.",
          });
          setFormData({ name: "", email: "", company: "", website: "", message: "" });
        } else {
          throw new Error("Endpoint returned an error");
        }
      } catch (err) {
        setStatusMessage({
          type: "error",
          text: "Submission failed via web endpoint. Please use direct email at contato@adisea.com.br.",
        });
      } finally {
        setIsSubmitting(false);
      }
    } else {
      // Fallback transparently to mailto with prefilled details to guarantee zero fake success
      const subject = encodeURIComponent(`Partnership Inquiry from ${formData.name} (${formData.company || "Individual"})`);
      const body = encodeURIComponent(
        `Name: ${formData.name}\n` +
        `Work Email: ${formData.email}\n` +
        `Company: ${formData.company || "N/A"}\n` +
        `Website/Offer: ${formData.website || "N/A"}\n\n` +
        `Message:\n${formData.message}`
      );

      const mailtoUrl = `mailto:${siteContent.contact.email}?subject=${subject}&body=${body}`;
      
      // Open email client
      window.location.href = mailtoUrl;

      setStatusMessage({
        type: "info",
        text: `Opening your email application to send directly to ${siteContent.contact.email}. You can also email us directly at any time.`,
      });
      setIsSubmitting(false);
    }
  };

  return (
    <section id={siteContent.contact.id} className="py-14 sm:py-20 lg:py-28 bg-white relative scroll-mt-16 sm:scroll-mt-20 border-t border-border-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start">
          {/* Left Column: Context & Direct Contact Box */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6">
            <FadeIn delay={100}>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-brand-blue/5 border border-brand-blue/15 text-brand-blue text-[11px] sm:text-xs font-mono tracking-wider uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
                <span>{siteContent.contact.eyebrow}</span>
              </div>
            </FadeIn>

            <FadeIn delay={200}>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-content-dark tracking-tight">
                {siteContent.contact.heading}
              </h2>
            </FadeIn>

            <FadeIn delay={300}>
              <p className="text-sm sm:text-base text-content-muted leading-relaxed">
                {siteContent.contact.subheading}
              </p>
            </FadeIn>

            {/* Direct Email Card */}
            <FadeIn delay={350} direction="up">
              <div className="p-5 sm:p-6 rounded-2xl bg-surface-muted border border-border-light space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] sm:text-xs font-mono font-semibold uppercase text-content-muted">
                    Direct Inquiries
                  </span>
                  <Mail className="w-4 h-4 text-brand-blue" />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-xl bg-white border border-border-light gap-2">
                  <span className="font-mono text-xs sm:text-sm font-semibold text-content-dark select-all truncate">
                    {siteContent.contact.email}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 sm:py-1.5 rounded-lg text-xs font-medium bg-brand-blue/5 text-brand-blue hover:bg-brand-blue/10 active:bg-brand-blue/20 transition-colors shrink-0"
                    title="Copy email address"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-600 font-semibold">Copied to Clipboard</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-xs text-content-muted leading-relaxed">
                  {siteContent.contact.preferEmailText}{" "}
                  <a
                    href={`mailto:${siteContent.contact.email}`}
                    className="font-medium text-brand-blue hover:underline"
                  >
                    {siteContent.contact.email}
                  </a>
                </p>
              </div>
            </FadeIn>

            {/* Verification details */}
            <FadeIn delay={400} direction="up">
              <div className="p-3.5 sm:p-4 rounded-xl border border-border-light/60 bg-surface-subtle text-[10px] sm:text-[11px] font-mono text-content-muted space-y-1">
                <div className="text-content-dark font-semibold">Official Business Entity</div>
                <div>Guilherme Cardoso de Carvalho</div>
                <div>CNPJ: 66.696.773/0001-62 • Brazil</div>
              </div>
            </FadeIn>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 w-full">
            <FadeIn delay={250} direction="left">
              <div className="p-5 sm:p-8 rounded-2xl bg-surface-muted border border-border-light shadow-sm">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="block text-xs font-semibold text-content-dark">
                        {siteContent.contact.form.nameLabel} <span className="text-brand-blue">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder={siteContent.contact.form.namePlaceholder}
                        className="w-full px-3.5 py-3 sm:py-2.5 rounded-xl border border-border-light bg-white text-sm text-content-dark placeholder:text-content-subtle focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition-all outline-none"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="block text-xs font-semibold text-content-dark">
                        {siteContent.contact.form.emailLabel} <span className="text-brand-blue">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder={siteContent.contact.form.emailPlaceholder}
                        className="w-full px-3.5 py-3 sm:py-2.5 rounded-xl border border-border-light bg-white text-sm text-content-dark placeholder:text-content-subtle focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition-all outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                    {/* Company */}
                    <div className="space-y-1.5">
                      <label htmlFor="company" className="block text-xs font-semibold text-content-dark">
                        {siteContent.contact.form.companyLabel}
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder={siteContent.contact.form.companyPlaceholder}
                        className="w-full px-3.5 py-3 sm:py-2.5 rounded-xl border border-border-light bg-white text-sm text-content-dark placeholder:text-content-subtle focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition-all outline-none"
                      />
                    </div>

                    {/* Website / URL */}
                    <div className="space-y-1.5">
                      <label htmlFor="website" className="block text-xs font-semibold text-content-dark">
                        {siteContent.contact.form.websiteLabel}
                      </label>
                      <input
                        id="website"
                        name="website"
                        type="url"
                        value={formData.website}
                        onChange={handleChange}
                        placeholder={siteContent.contact.form.websitePlaceholder}
                        className="w-full px-3.5 py-3 sm:py-2.5 rounded-xl border border-border-light bg-white text-sm text-content-dark placeholder:text-content-subtle focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition-all outline-none"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label htmlFor="message" className="block text-xs font-semibold text-content-dark">
                      {siteContent.contact.form.messageLabel} <span className="text-brand-blue">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder={siteContent.contact.form.messagePlaceholder}
                      className="w-full px-3.5 py-3 sm:py-2.5 rounded-xl border border-border-light bg-white text-sm text-content-dark placeholder:text-content-subtle focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition-all outline-none resize-y"
                    />
                  </div>

                  {/* Status Notice */}
                  {statusMessage && (
                    <div
                      className={`p-3.5 rounded-xl text-xs flex items-start gap-2.5 ${
                        statusMessage.type === "success"
                          ? "bg-emerald-50 border border-emerald-200 text-emerald-800"
                          : statusMessage.type === "info"
                          ? "bg-blue-50 border border-blue-200 text-blue-800"
                          : "bg-red-50 border border-red-200 text-red-800"
                      }`}
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{statusMessage.text}</span>
                    </div>
                  )}

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-brand-blue text-white hover:bg-brand-hover hover:shadow-glow active:scale-[0.99] transition-all duration-200 disabled:opacity-60 shadow-sm"
                    >
                      <span>
                        {isSubmitting
                          ? siteContent.contact.form.submittingLabel
                          : siteContent.contact.form.submitLabel}
                      </span>
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
