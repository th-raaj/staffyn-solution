"use client";

import { Check, ShieldCheck, Cpu, Code } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const detailServices = [
  {
    title: "Permanent Hiring",
    badge: "Direct Placement",
    description: "Ideal for filling key core engineer roles. We leverage our network of active and passive software engineers, managing sourcing, vetting, and negotiations.",
    features: ["Pre-screened technical alignment", "Full cultural evaluation", "90-day placement guarantee"]
  },
  {
    title: "Contract Staffing",
    badge: "Flexible Scale",
    description: "Solve capacity challenges immediately. We deploy vetted contract developers for critical projects, managing payroll, legal, and operational onboarding.",
    features: ["Onboard within 48-72 hours", "Flexible termination structures", "All payroll handled by Staffyn"]
  },
  {
    title: "Remote Talent Acquisition",
    badge: "Global Network",
    description: "Hire elite remote developers across strategic talent hubs. We optimize for time-zone overlap, language fluency, and local employment compliance.",
    features: ["Access global cost efficiencies", "100% compliant local hiring", "Time-zone overlap alignment"]
  },
  {
    title: "Executive Search",
    badge: "Leadership Sourcing",
    description: "Acquire visionaries for your leadership bench. We target passive executives (CTOs, VPs, Directors) with discretion and structured evaluation.",
    features: ["Discreet executive networking", "Structured competency scoring", "Negotiation & contract styling"]
  }
];

export default function ServicesPage() {
  return (
    <div className="py-16 md:py-24">
      {/* 1. Header Hero */}
      <section className="max-w-7xl mx-auto px-6 mb-20 text-center flex flex-col items-center gap-6">
        <span className="text-xs font-bold uppercase tracking-widest text-primary bg-primary/10 border border-primary/20 px-4 py-1.5 rounded-full">
          Sourcing Models
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-secondary leading-tight max-w-3xl">
          Flexible Staffing Models Tailored to <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">Your Tech Stack</span>
        </h1>
        <p className="text-slate-650 text-base md:text-lg max-w-2xl leading-relaxed">
          Scale your software development teams, deploy agile project squads, or secure executive tech leadership with custom placement solutions.
        </p>
      </section>

      {/* 2. Detailed Sourcing Models Grid */}
      <section className="max-w-7xl mx-auto px-6 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {detailServices.map((model) => (
            <div key={model.title} className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 px-3 py-1 rounded-full w-fit">
                  {model.badge}
                </span>
                <h3 className="text-xl font-bold text-secondary mt-4 mb-3">{model.title}</h3>
                <p className="text-slate-650 text-sm leading-relaxed mb-6">{model.description}</p>
              </div>
              <div className="border-t border-slate-100 pt-6">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-semibold text-slate-700">
                  {model.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Sourcing Models Comparison Table */}
      <section className="bg-slate-50 border-y border-slate-100 py-24 mb-24 overflow-x-auto">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-3">
            <h2 className="text-3xl font-extrabold text-secondary">Compare Sourcing Models</h2>
            <p className="text-slate-550 text-sm">Select the staffing blueprint that satisfies your budget and project horizon.</p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead className="font-bold text-secondary py-4">Sourcing Model</TableHead>
                  <TableHead className="font-bold text-secondary">Time-to-Fill</TableHead>
                  <TableHead className="font-bold text-secondary">Engagement Term</TableHead>
                  <TableHead className="font-bold text-secondary">Best Suited For</TableHead>
                  <TableHead className="font-bold text-secondary">Trial Guarantee</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody className="text-sm">
                <TableRow>
                  <TableCell className="font-bold text-secondary">Permanent Hiring</TableCell>
                  <TableCell>5-7 Days</TableCell>
                  <TableCell>Indefinite (Full-Time)</TableCell>
                  <TableCell>Long-term core team expansion</TableCell>
                  <TableCell>90-Day Replacement</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-bold text-secondary">Contract Staffing</TableCell>
                  <TableCell>48-72 Hours</TableCell>
                  <TableCell>Flexible (Short/Long term)</TableCell>
                  <TableCell>Product launch milestones</TableCell>
                  <TableCell>48-Hour Talent Check</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-bold text-secondary">Remote Talent Acquisition</TableCell>
                  <TableCell>5-10 Days</TableCell>
                  <TableCell>Flexible engagement</TableCell>
                  <TableCell>Distributed squad setup</TableCell>
                  <TableCell>90-Day Replacement</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-bold text-secondary">Executive Search</TableCell>
                  <TableCell>14-21 Days</TableCell>
                  <TableCell>Indefinite (Leadership)</TableCell>
                  <TableCell>Technical division restructuring</TableCell>
                  <TableCell>180-Day Guarantee</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </div>
      </section>

      {/* 4. Technical Screening & Assessment Section */}
      <section className="max-w-7xl mx-auto px-6 mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-slate-900 rounded-[28px] p-8 md:p-12 text-white">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="text-xs font-bold uppercase tracking-widest text-accent flex items-center gap-1">
              <ShieldCheck className="w-4 h-4" /> Engineering Standards
            </span>
            <h2 className="text-3xl font-bold tracking-tight">Our Technical Screening Framework</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              We vet engineers so your team doesn&apos;t waste hours in code loops. Our assessment process ensures every profile meets production-level quality standards.
            </p>
          </div>
          
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-slate-800/60 border border-slate-700/50 p-6 rounded-xl flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-accent/20 text-accent flex items-center justify-center shrink-0">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm mb-1">Architecture Interview</h4>
                <p className="text-slate-400 text-[11px] leading-relaxed">Evaluation of system designs, containerization setups, API schemas, and cloud deployment pipelines.</p>
              </div>
            </div>

            <div className="bg-slate-800/60 border border-slate-700/50 p-6 rounded-xl flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-accent/20 text-accent flex items-center justify-center shrink-0">
                <Code className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm mb-1">Practical Coding Test</h4>
                <p className="text-slate-400 text-[11px] leading-relaxed">A standardized technical coding assessment tailored to evaluate coding practices, code dry-runs, and linting patterns.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Contact CTA */}
      <section className="max-w-7xl mx-auto px-6 text-center">
        <div className="bg-primary/5 border border-primary/10 rounded-2xl p-8 flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="text-left max-w-xl">
            <h3 className="font-bold text-secondary text-lg">Need custom staffing terms or dedicated support?</h3>
            <p className="text-slate-650 text-xs mt-1">Our coordinators construct hybrid staffing structures tailored to support enterprise scales.</p>
          </div>
          <Link href="/contact">
            <Button className="rounded-xl px-6">Schedule Consultation</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
