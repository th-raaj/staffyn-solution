"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Heart, Award, Zap, ArrowRight, TrendingUp } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const values = [
  {
    icon: ShieldCheck,
    title: "Uncompromising Quality",
    description: "We don't send bulk CVs. Every candidate is evaluated by senior engineers before being presented."
  },
  {
    icon: Zap,
    title: "Agile Speed",
    description: "We work efficiently, putting quality talent in front of hiring managers within days, not weeks."
  },
  {
    icon: Heart,
    title: "Culture & Tech Alignment",
    description: "We ensure engineers fit your project workflows and mirror your team's code-quality values."
  },
  {
    icon: Award,
    title: "Domain Specialization",
    description: "We are technical recruiters. We know software engineering stacks and cloud infrastructure deeply."
  }
];


export default function AboutPage() {
  return (
    <div className="py-16 md:py-24">
      {/* 1. Header Hero */}
      <section className="max-w-7xl mx-auto px-6 mb-20 text-center flex flex-col items-center gap-6">
        <span className="text-xs font-bold uppercase tracking-widest text-primary bg-primary/10 border border-primary/20 px-4 py-1.5 rounded-full">
          Who We Are
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-secondary leading-tight max-w-3xl">
          We Connect Innovative Businesses with <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">Elite IT Talent</span>
        </h1>
        <p className="text-slate-650 text-base md:text-lg max-w-2xl leading-relaxed">
          Staffyn Solution was built by technical leaders, for technical leaders. We cut out recruitment friction to help you build outstanding software engineering squads.
        </p>
      </section>

      {/* 2. Values Grid */}
      <section className="bg-slate-50 border-y border-slate-100 py-24 mb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-3">
            <h2 className="text-3xl font-extrabold text-secondary">Our Core Values</h2>
            <p className="text-slate-550 text-sm">The principles driving our talent sourcing approach daily.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, idx) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-secondary mb-2">{value.title}</h3>
                  <p className="text-slate-500 text-xs leading-relaxed">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>


      {/* 4. Contact CTA Banner */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="bg-gradient-to-r from-secondary to-slate-900 rounded-[28px] p-8 md:p-12 text-white relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-8 shadow-xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/3" />
          
          <div className="flex flex-col gap-4 text-center md:text-left relative z-10 max-w-xl">
            <span className="text-xs font-bold uppercase tracking-widest text-accent flex items-center justify-center md:justify-start gap-1">
              <TrendingUp className="w-4 h-4" /> Strategic Placement
            </span>
            <h2 className="text-2xl md:text-3xl font-bold">Ready to build your high-performing dev squad?</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              We source pre-screened developers, handle code vetting assessments, and coordinate onboarding directly.
            </p>
          </div>

          <Link href="/contact" className="relative z-10 shrink-0">
            <Button size="lg" className="rounded-xl px-8 shadow-lg shadow-primary/25 bg-primary hover:bg-primary/95 text-white">
              Consult Our Recruiters <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
