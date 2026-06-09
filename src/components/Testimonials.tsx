"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";

export default function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-4">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">Trust & Credibility</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-secondary tracking-tight">
            Loved by Technical Leaders
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            See how engineering executives and founders leverage Staffyn Solution to assemble their software engineering teams.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex"
            >
              <div className="flex flex-col justify-between w-full bg-slate-50 border border-slate-100 rounded-[20px] p-8 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                <Quote className="absolute top-6 right-6 w-12 h-12 text-slate-200/50 group-hover:text-primary/5 transition-colors pointer-events-none" />
                
                <div>
                  {/* Rating Stars */}
                  <div className="flex gap-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  {/* Quote Text */}
                  <p className="text-slate-650 text-sm leading-relaxed italic mb-8 relative z-10">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                </div>

                {/* Author Metadata */}
                <div className="flex items-center gap-4 border-t border-slate-200/60 pt-4">
                  {/* Avatar (CSS placeholder + initials or fallback if unsplash fails) */}
                  <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm shrink-0 border border-primary/20">
                    {testimonial.author.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-secondary">{testimonial.author}</h4>
                    <p className="text-[11px] text-slate-500 font-medium">{testimonial.role}, <span className="text-primary font-semibold">{testimonial.company}</span></p>
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
