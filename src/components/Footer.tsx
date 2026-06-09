"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Phone, Send, Check } from "lucide-react";
import { BRAND_INFO, NAVIGATION_LINKS, SERVICES_LIST } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail("");
      }, 3000);
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Brand & Description */}
        <div className="flex flex-col gap-6">
          <div className="bg-slate-800/40 p-2.5 rounded-2xl w-fit inline-block">
            {/* White version logo */}
            <div className="flex items-center gap-3">
              <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-primary via-blue-600 to-accent">
                <svg viewBox="0 0 32 32" fill="none" className="w-5 h-5 text-white">
                  <path d="M6 16H10L12 10L15 22L17 14L19 18H22" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="font-sans font-bold text-base text-white">
                Staff<span className="text-accent">yn</span>
              </span>
            </div>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">
            {BRAND_INFO.tagline}. We bridge global IT expertise with top-tier technology enterprises to create high-performing engineering structures.
          </p>
          <div className="flex flex-col gap-3 text-sm mt-2">
            <a href={`mailto:${BRAND_INFO.contactEmail}`} className="flex items-center gap-2 hover:text-white transition-colors">
              <Mail className="w-4 h-4 text-accent" />
              <span>{BRAND_INFO.contactEmail}</span>
            </a>
            <a href={`tel:${BRAND_INFO.phone}`} className="flex items-center gap-2 hover:text-white transition-colors">
              <Phone className="w-4 h-4 text-accent" />
              <span>{BRAND_INFO.phone}</span>
            </a>
          </div>
        </div>

        {/* Sitemap Navigation */}
        <div className="flex flex-col gap-6">
          <h4 className="text-white font-semibold text-sm uppercase tracking-wider">Quick Navigation</h4>
          <ul className="flex flex-col gap-3 text-sm">
            {NAVIGATION_LINKS.map((link) => (
              <li key={link.name}>
                <Link href={link.href} className="hover:text-white transition-colors text-slate-400">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Staffing Services */}
        <div className="flex flex-col gap-6">
          <h4 className="text-white font-semibold text-sm uppercase tracking-wider">Staffing Models</h4>
          <ul className="flex flex-col gap-3 text-sm text-slate-400">
            {SERVICES_LIST.map((service) => (
              <li key={service.title}>
                <Link href="/services" className="hover:text-white transition-colors">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Solutions Portal & Newsletter */}
        <div className="flex flex-col gap-6">
          <h4 className="text-white font-semibold text-sm uppercase tracking-wider">Solutions Platform</h4>
          <ul className="flex flex-wrap gap-2 text-xs text-slate-400 mb-2">
            {["Job Board", "Candidate Portal", "Client Dashboard", "ATS Integration"].map((item) => (
              <li key={item} className="bg-slate-800 border border-slate-700/60 px-2.5 py-1 rounded-full text-slate-400 font-medium">
                {item} <span className="text-[9px] text-accent font-semibold ml-1">SOON</span>
              </li>
            ))}
          </ul>

          <h4 className="text-white font-semibold text-xs uppercase tracking-wider -mb-2">Subscribe to Insights</h4>
          <form onSubmit={handleSubscribe} className="flex gap-2">
            <Input
              type="email"
              placeholder="Enter corporate email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-slate-850 border-slate-700 text-white placeholder-slate-500 rounded-xl focus-visible:ring-accent"
            />
            <Button type="submit" size="icon" variant="secondary" className="rounded-xl shrink-0">
              {subscribed ? <Check className="w-4 h-4 text-emerald-500" /> : <Send className="w-4 h-4" />}
            </Button>
          </form>
          {subscribed && (
            <p className="text-emerald-400 text-xs font-medium animate-pulse">
              Subscription confirmed! Welcome to Staffyn Insights.
            </p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <div>
          © {new Date().getFullYear()} {BRAND_INFO.companyName}. All rights reserved.
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-slate-300">Privacy Policy</a>
          <a href="#" className="hover:text-slate-300">Terms of Service</a>
          <a href="#" className="hover:text-slate-300">Cookie Settings</a>
        </div>
      </div>
    </footer>
  );
}
