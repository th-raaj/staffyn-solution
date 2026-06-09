"use client";

import { Cpu, Terminal, ShieldAlert, GitBranch, Database, ShieldCheck, ArrowRight, Star } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const domains = [
  {
    icon: Terminal,
    title: "Software Development & Architecture",
    stacks: ["React / Next.js", "Node.js / Express", "Golang", "Rust", "Python / Django", "TypeScript"],
    metric: "98.2% Sourcing Accuracy"
  },
  {
    icon: Cpu,
    title: "Artificial Intelligence & ML",
    stacks: ["PyTorch / TensorFlow", "LLM Finetuning", "NLP Pipelines", "RAG Systems", "Vector Databases", "MLOps"],
    metric: "16 Days Average Hire"
  },
  {
    icon: ShieldAlert,
    title: "Cybersecurity & Cryptography",
    stacks: ["SecOps", "Zero Trust Architecture", "Penetration Testing", "ISO 27001 Compliance", "Smart Contract Audit"],
    metric: "100% Security Clearance"
  },
  {
    icon: GitBranch,
    title: "DevOps & Infrastructure",
    stacks: ["Kubernetes / Docker", "Terraform / IaC", "AWS / GCP / Azure", "CI/CD Automations", "Prometheus / Grafana"],
    metric: "12 Days Average Hire"
  },
  {
    icon: Database,
    title: "Data Engineering & Warehousing",
    stacks: ["Apache Spark / Kafka", "Snowflake", "Databricks", "Airflow Pipelines", "SQL / NoSQL", "dbt Models"],
    metric: "96.5% Retention Rate"
  }
];

export default function IndustriesPage() {
  return (
    <div className="py-16 md:py-24">
      {/* 1. Header Hero */}
      <section className="max-w-7xl mx-auto px-6 mb-20 text-center flex flex-col items-center gap-6">
        <span className="text-xs font-bold uppercase tracking-widest text-primary bg-primary/10 border border-primary/20 px-4 py-1.5 rounded-full">
          Placement Domains
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-secondary leading-tight max-w-3xl">
          Expert IT Recruiters for <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">Specialized Tech Sectors</span>
        </h1>
        <p className="text-slate-650 text-base md:text-lg max-w-2xl leading-relaxed">
          We hire developers who understand code structure, platform infrastructure, and industry compliance criteria. 
        </p>
      </section>

      {/* 2. Detailed Technical Specializations */}
      <section className="max-w-7xl mx-auto px-6 mb-24">
        <div className="flex flex-col gap-8">
          {domains.map((dom) => {
            const Icon = dom.icon;
            return (
              <div key={dom.title} className="bg-white border border-slate-250/60 hover:border-slate-300 rounded-[22px] p-6 md:p-8 shadow-sm hover:shadow-md transition-all flex flex-col lg:flex-row justify-between lg:items-center gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-secondary">{dom.title}</h3>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {dom.stacks.map((tech) => (
                        <span key={tech} className="text-[10px] font-bold bg-slate-50 border border-slate-100 text-slate-600 px-2.5 py-0.5 rounded-md">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between lg:justify-end gap-6 border-t border-slate-100 lg:border-t-0 pt-4 lg:pt-0 shrink-0">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Sourcing Stat</span>
                    <span className="text-xs font-bold text-primary flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-current text-amber-400" /> {dom.metric}
                    </span>
                  </div>
                  <Link href={`/contact?domain=${encodeURIComponent(dom.title)}`}>
                    <Button variant="outline" size="sm" className="rounded-xl border-slate-200">
                      Request Candidates
                    </Button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Domain Sourcing Banner */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="bg-slate-900 text-white rounded-[28px] p-8 md:p-12 shadow-xl relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/3" />
          <div className="flex flex-col gap-4 text-center md:text-left relative z-10 max-w-xl">
            <span className="text-xs font-bold uppercase tracking-widest text-accent flex items-center justify-center md:justify-start gap-1">
              <ShieldCheck className="w-4 h-4" /> Compliance Confirmed
            </span>
            <h2 className="text-2xl md:text-3xl font-bold">Recruiting for regulated sectors (FinTech & HealthTech)</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              We source engineers with domain compliance familiarity: HIPAA data protocols, EHR structures, payment gateways, ledger models, and secure cloud pipelines.
            </p>
          </div>
          <Link href="/contact" className="relative z-10 shrink-0">
            <Button className="rounded-xl px-8 py-6 bg-primary text-white hover:bg-primary/90 font-bold shadow-lg shadow-primary/20 flex items-center gap-2">
              Discuss Domain Sourcing <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
