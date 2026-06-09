"use client";

import { motion } from "framer-motion";
import { Code2, Cloud, Lock, Cpu, Database, GitBranch, CreditCard, Activity, ArrowRight } from "lucide-react";
import { INDUSTRIES_SERVED } from "@/lib/constants";
import Link from "next/link";

const iconMap = {
  Code2: Code2,
  Cloud: Cloud,
  Lock: Lock,
  Cpu: Cpu,
  Database: Database,
  GitBranch: GitBranch,
  CreditCard: CreditCard,
  Activity: Activity
};

export default function Industries() {
  return (
    <section id="industries" className="py-24 bg-slate-50 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-4">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">Tech Domains</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-secondary tracking-tight">
            Industries We Serve
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            We provide deep domain technical expertise across specialized modern tech sectors, hiring developers who know your industry&apos;s exact requirements.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {INDUSTRIES_SERVED.map((industry, index) => {
            const IconComponent = iconMap[industry.icon as keyof typeof iconMap] || Code2;
            
            return (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="flex"
              >
                <div className="flex flex-col justify-between w-full bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow hover:border-slate-200 group">
                  <div>
                    {/* Header */}
                    <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-5 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-secondary mb-2 group-hover:text-primary transition-colors">
                      {industry.name}
                    </h3>
                    <p className="text-slate-500 text-xs leading-relaxed mb-4">
                      {industry.description}
                    </p>
                  </div>

                  <div>
                    {/* Role Tags */}
                    <div className="border-t border-slate-50 pt-3 mb-4">
                      <p className="text-[10px] font-bold text-slate-450 uppercase tracking-wider mb-2">Roles We Place</p>
                      <div className="flex flex-wrap gap-1">
                        {industry.roles.map((role) => (
                          <span key={role} className="text-[9px] font-semibold bg-slate-50 border border-slate-100 px-2 py-0.5 rounded text-slate-600">
                            {role}
                          </span>
                        ))}
                      </div>
                    </div>
                    <Link href={`/contact?industry=${encodeURIComponent(industry.name)}`} className="inline-flex items-center gap-1 text-xs font-bold text-primary group-hover:translate-x-1 transition-transform">
                      <span>Request Profiles</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
