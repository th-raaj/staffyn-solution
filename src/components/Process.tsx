"use client";

import { motion } from "framer-motion";
import { HIRING_PROCESS } from "@/lib/constants";

export default function Process() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 flex flex-col gap-4">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">How We Work</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-secondary tracking-tight">
            Our IT Recruitment Workflow
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            From technical requirement gathering to successful engineer onboarding, we maintain quality standards at every milestone.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative">
          {/* Vertical Connecting Line (Desktop only) */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/10 via-accent/40 to-primary/10 -translate-x-1/2 z-0" />

          {/* Process steps list */}
          <div className="flex flex-col gap-12 lg:gap-8 relative z-10">
            {HIRING_PROCESS.map((step, index) => {
              const isEven = index % 2 === 0;
              
              return (
                <div key={step.step} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  {/* Left Column (Content for Even steps, Placeholder/Spacing for Odd steps) */}
                  <div className={`lg:col-span-5 ${isEven ? "lg:text-right" : "lg:order-last"}`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.5, type: "spring", stiffness: 80 }}
                      className={`flex flex-col gap-3 p-6 bg-slate-50 border border-slate-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative ${
                        isEven ? "lg:items-end" : "lg:items-start"
                      }`}
                    >
                      {/* Step Badge */}
                      <span className="text-sm font-extrabold text-accent bg-accent/10 px-3 py-1 rounded-full w-fit">
                        Stage {step.step}
                      </span>
                      
                      <h3 className="text-lg font-bold text-secondary">{step.title}</h3>
                      <p className="text-slate-550 text-sm leading-relaxed max-w-md">
                        {step.description}
                      </p>
                    </motion.div>
                  </div>

                  {/* Center Node Column (Desktop Only) */}
                  <div className="hidden lg:flex lg:col-span-2 justify-center items-center relative">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1, duration: 0.3 }}
                      className="w-10 h-10 rounded-full bg-white border-2 border-primary flex items-center justify-center font-bold text-primary text-sm shadow-md z-20 group hover:bg-primary hover:text-white transition-colors"
                    >
                      {step.step}
                    </motion.div>
                  </div>

                  {/* Right Column (Placeholder/Spacing for Even steps, Content for Odd steps) */}
                  <div className="lg:col-span-5 hidden lg:block" />

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
