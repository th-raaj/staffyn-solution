import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Industries from "@/components/Industries";
import Testimonials from "@/components/Testimonials";
import ContactForm from "@/components/ContactForm";
import { TRUSTED_PARTNER_CONTENT, WHY_CHOOSE_US } from "@/lib/constants";
import { ShieldCheck, CheckCircle } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col gap-0 w-full overflow-x-hidden">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Trusted Strategic Partner & Stats Section */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col gap-4">
              <span className="text-xs font-bold uppercase tracking-widest text-primary">Strategic Talent Partner</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-secondary tracking-tight">
                {TRUSTED_PARTNER_CONTENT.title}
              </h2>
              <p className="text-slate-650 text-base leading-relaxed">
                {TRUSTED_PARTNER_CONTENT.description}
              </p>
              <div className="flex items-center gap-3 mt-2 text-slate-500 font-semibold text-sm">
                <ShieldCheck className="w-5 h-5 text-accent" />
                <span>Fully Compliant & Insured Placement Squads</span>
              </div>
            </div>
            
            {/* Stats Cards */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-6">
              {TRUSTED_PARTNER_CONTENT.stats.map((stat) => (
                <div key={stat.label} className="bg-slate-50 border border-slate-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="text-3xl font-extrabold text-primary mb-2 flex items-center gap-1">
                    {stat.value}
                  </div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wide leading-tight">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services Section */}
      <Services />

      {/* 4. Hiring Process Section */}
      <Process />

      {/* 5. Industries Served Section */}
      <Industries />

      {/* 6. Why Choose Staffyn Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-4">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">Our Strengths</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-secondary tracking-tight">
              Why Strategic Leaders Choose Staffyn
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              We reject the volume-heavy CV spam approach. We focus on highly-qualified, technical alignment that makes hiring a breeze.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {WHY_CHOOSE_US.map((point) => (
              <div key={point.title} className="p-6 border border-slate-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-base font-bold text-secondary">{point.title}</h3>
                  <p className="text-slate-550 text-xs leading-relaxed">{point.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Testimonials Section */}
      <Testimonials />

      {/* 8. Contact Form Section */}
      <section id="contact-section" className="py-24 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12 flex flex-col gap-4">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">Get in Touch</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-secondary tracking-tight">
              Launch Your Next Technical Sourcing Phase
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Outline your talent needs below. Our sourcing experts will schedule a call to detail candidates in your tech stack.
            </p>
          </div>

          <ContactForm />
        </div>
      </section>
    </div>
  );
}
