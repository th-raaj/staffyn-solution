"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { UserCheck, Calendar, Globe, ShieldAlert, Users, Briefcase, Check } from "lucide-react";
import { SERVICES_LIST } from "@/lib/constants";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Helper to map string to Lucide Icon
const iconMap = {
  UserCheck: UserCheck,
  Calendar: Calendar,
  Globe: Globe,
  ShieldAlert: ShieldAlert,
  Users: Users,
  Briefcase: Briefcase
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-slate-50 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-4">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">Our Expertise</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-secondary tracking-tight">
            IT Staffing & Recruitment Services
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            Tailored staffing models built to align with your project scopes, timelines, and organizational cultures. We handle the pipeline, you build the future.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_LIST.map((service, index) => {
            const IconComponent = iconMap[service.icon as keyof typeof iconMap] || Briefcase;
            
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex"
              >
                <Card className="flex flex-col justify-between w-full border border-slate-100 bg-white shadow-sm hover:shadow-lg rounded-[20px] hover:-translate-y-1.5 transition-all duration-300 overflow-hidden group">
                  <CardHeader className="p-6 pb-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <CardTitle className="text-xl font-bold text-secondary mb-2 group-hover:text-primary transition-colors">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-slate-550 text-sm leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="p-6 pt-0 flex flex-col justify-end flex-grow">
                    {/* Benefits Checklist */}
                    <ul className="flex flex-col gap-2 mb-6 border-t border-slate-50 pt-4 text-xs font-medium text-slate-600">
                      {service.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                    <Link href={`/contact?service=${encodeURIComponent(service.title)}`}>
                      <Button variant="ghost" size="sm" className="w-full justify-between rounded-xl group-hover:bg-slate-50 border border-transparent group-hover:border-slate-150 transition-all text-slate-700 hover:text-primary">
                        <span>Discuss This Model</span>
                        <span className="text-xs">→</span>
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
