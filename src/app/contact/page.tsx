"use client";

import ContactForm from "@/components/ContactForm";
import { Mail, Phone, MessageSquare, ChevronDown } from "lucide-react";
import { BRAND_INFO, FAQS } from "@/lib/constants";


// Note: If accordion components are not installed, standard details/summary elements with custom Tailwind styling are extremely robust and clean.
// Let's implement a custom interactive FAQ Accordion in pure React state so it's guaranteed to work flawlessly without requiring shadcn's extra accordion package.
import { useState } from "react";

function CustomAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="flex flex-col gap-4 w-full">
      {FAQS.map((faq, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={faq.question} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm transition-all duration-300">
            <button
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="w-full text-left px-6 py-4 flex items-center justify-between font-bold text-secondary text-sm md:text-base focus:outline-none hover:bg-slate-50 transition-colors"
            >
              <span>{faq.question}</span>
              <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
            </button>
            <div className={`transition-all duration-300 overflow-hidden ${isOpen ? "max-h-60 border-t border-slate-100" : "max-h-0"}`}>
              <div className="px-6 py-4 text-xs md:text-sm text-slate-600 leading-relaxed bg-slate-50/50">
                {faq.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="py-16 md:py-24 max-w-7xl mx-auto px-6">
      
      {/* 1. Page Header */}
      <section className="text-center mb-16 flex flex-col items-center gap-4">
        <span className="text-xs font-bold uppercase tracking-widest text-primary bg-primary/10 border border-primary/20 px-4 py-1.5 rounded-full">
          Contact Details
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-secondary leading-tight max-w-2xl">
          Let&apos;s Build Your <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">IT Staffing Pipeline</span>
        </h1>
        <p className="text-slate-650 text-base md:text-lg max-w-2xl leading-relaxed">
          Reach out with your candidate roles or query details. Our recruiters reply within 24 hours.
        </p>
      </section>

      {/* 2. Form & Coordinates Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
        
        {/* Left Column: Form */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>

        {/* Right Column: Details & Google Map Placeholder */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div className="bg-slate-900 text-white rounded-[24px] p-8 shadow-md flex flex-col gap-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-accent/20 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/3" />
            
            <h3 className="font-bold text-lg border-b border-slate-800 pb-4">Corporate Coordinates</h3>
            
            <div className="flex flex-col gap-4 text-sm relative z-10">
              <a href={`mailto:${BRAND_INFO.contactEmail}`} className="flex items-center gap-3 hover:text-accent transition-colors">
                <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-accent">
                  <Mail className="w-4 h-4" />
                </div>
                <span>{BRAND_INFO.contactEmail}</span>
              </a>
              
              <a href={`tel:${BRAND_INFO.phone}`} className="flex items-center gap-3 hover:text-accent transition-colors">
                <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-accent">
                  <Phone className="w-4 h-4" />
                </div>
                <span>{BRAND_INFO.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FAQ Section */}
      <section className="border-t border-slate-150 pt-20 max-w-4xl mx-auto w-full">
        <div className="text-center mb-12 flex flex-col gap-3">
          <h2 className="text-3xl font-extrabold text-secondary flex items-center justify-center gap-2">
            <MessageSquare className="w-6 h-6 text-primary" /> Frequently Asked Questions
          </h2>
          <p className="text-slate-550 text-sm">Everything you need to know about our sourcing terms and vetting protocols.</p>
        </div>

        <CustomAccordion />
      </section>

    </div>
  );
}
