"use client";

import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { ArrowRight, CheckCircle2, Star, Sparkles, TrendingUp, Cpu } from "lucide-react";
import { HERO_CONTENT } from "@/lib/constants";
import { Button } from "@/components/ui/button";

export default function Hero() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 }
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <section className="relative overflow-hidden pt-10 pb-24 md:py-32 bg-[radial-gradient(ellipse_at_top_right,_var(--color-accent)_/_10%,_transparent_50%)]">
      {/* Dynamic Background Blurs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10 translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl -z-10 -translate-x-1/3 translate-y-1/3" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Text Column */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col gap-8 text-left"
          >
            {/* Tagline Badge */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 px-4 py-1.5 rounded-full w-fit">
              <Sparkles className="w-4 h-4 text-primary animate-pulse" />
              <span className="text-xs font-semibold text-primary tracking-wide uppercase">IT Staffing Reinvented</span>
            </motion.div>

            {/* Main Title */}
            <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-secondary leading-[1.1]">
              Hire Top <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">IT Talent</span> With Absolute Confidence
            </motion.h1>

            {/* Subheadline */}
            <motion.p variants={itemVariants} className="text-slate-600 text-base md:text-lg leading-relaxed max-w-xl">
              {HERO_CONTENT.subheadline}
            </motion.p>

            {/* Call to Actions */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 items-center">
              <Link href="/contact">
                <Button size="lg" className="rounded-xl px-8 shadow-lg shadow-primary/25 hover:shadow-primary/35 hover:translate-y-[-2px] transition-all duration-300">
                  {HERO_CONTENT.ctaPrimary} <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="/contact?consultation=true">
                <Button size="lg" variant="outline" className="rounded-xl px-8 hover:bg-slate-50 transition-colors border-slate-200">
                  {HERO_CONTENT.ctaSecondary}
                </Button>
              </Link>
            </motion.div>

            {/* Key Trust Checkmarks */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                <span className="text-sm font-medium text-slate-700">Pre-Vetted Tech Experts</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                <span className="text-sm font-medium text-slate-700">14-Day Average Time-to-Hire</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                <span className="text-sm font-medium text-slate-700">98% Placement Success Rate</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                <span className="text-sm font-medium text-slate-700">90-Day Placement Guarantee</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Dashboard Mockup Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 80, delay: 0.3 }}
            className="lg:col-span-5 relative"
          >
            {/* Main Mockup Container */}
            <div className="relative bg-white border border-slate-200 rounded-[24px] shadow-2xl p-6 overflow-hidden">
              {/* Card Header */}
              <div className="flex justify-between items-center pb-4 mb-6 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest bg-slate-50 px-3 py-1 rounded-full">
                  TalentPulse Dashboard
                </div>
              </div>

              {/* Statistics Row */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-slate-55 bg-slate-50 border border-slate-100 p-4 rounded-2xl flex flex-col gap-1">
                  <span className="text-xs text-slate-400 font-medium">Candidate Pipeline</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-secondary">4,820</span>
                    <span className="text-[10px] text-emerald-500 font-bold flex items-center gap-0.5">
                      <TrendingUp className="w-3 h-3" /> +12%
                    </span>
                  </div>
                </div>
                <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl flex flex-col gap-1">
                  <span className="text-xs text-slate-400 font-medium">Vetting Accuracy</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-secondary">99.4%</span>
                    <span className="text-[10px] text-primary font-semibold">Verified</span>
                  </div>
                </div>
              </div>

              {/* Spotlight Candidate Card */}
              <div className="border border-slate-100 rounded-2xl bg-gradient-to-tr from-slate-50 to-white p-4 shadow-sm mb-4 relative overflow-hidden group">
                <div className="absolute top-0 right-0 bg-primary text-white text-[10px] px-3 py-1 rounded-bl-xl font-bold uppercase tracking-wider">
                  Pre-Vetted
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden flex items-center justify-center font-bold text-slate-500">
                    AD
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-secondary">Alexei Dmitriev</h4>
                    <p className="text-xs text-slate-400 font-medium">Senior Solutions Engineer</p>
                  </div>
                </div>
                
                {/* Tech Stack Badges */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {["React/Next.js", "Kubernetes", "Golang", "AWS"].map((skill) => (
                    <span key={skill} className="text-[10px] font-semibold bg-white border border-slate-200 px-2 py-0.5 rounded-md text-slate-600">
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Technical Evaluation Score */}
                <div className="flex justify-between items-center text-xs border-t border-slate-100/80 pt-3">
                  <span className="text-slate-400 font-medium">Technical Match Score</span>
                  <span className="font-bold text-primary">98% (Excellent)</span>
                </div>
              </div>

              {/* Recruitment Pipeline Process Indicator */}
              <div className="bg-slate-900 rounded-2xl p-4 text-white flex items-center justify-between shadow-md">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-accent/20 text-accent">
                    <Cpu className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <h5 className="text-xs font-semibold">Active AI Matching</h5>
                    <p className="text-[10px] text-slate-450">Sourcing senior DevOps architects...</p>
                  </div>
                </div>
                <div className="text-[10px] bg-slate-800 border border-slate-700 px-3 py-1 rounded-full font-bold text-accent">
                  Matching
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -bottom-6 -left-6 bg-white border border-slate-100 rounded-2xl p-4 shadow-xl flex items-center gap-3 -rotate-3 hover:rotate-0 transition-transform duration-300">
              <div className="w-8 h-8 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center">
                <Star className="w-4 h-4 fill-current" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-secondary">5.0 Star Rating</p>
                <p className="text-[9px] text-slate-400 font-medium">Over 50 tech enterprises</p>
              </div>
            </div>
            
            <div className="absolute -top-6 -right-6 bg-white border border-slate-100 rounded-2xl p-4 shadow-xl flex items-center gap-3 rotate-3 hover:rotate-0 transition-transform duration-300">
              <span className="text-xs font-bold text-slate-700">Placed in <span className="text-emerald-500">11 Days</span></span>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
