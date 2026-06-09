"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, Loader2, Sparkles, Building2, User, Mail, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid corporate email address." }),
  company: z.string().min(2, { message: "Company name must be at least 2 characters." }),
  service: z.string().min(1, { message: "Please select a staffing service model." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

type FormData = z.infer<typeof formSchema>;

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      service: "",
      message: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    console.log("Submitting Talent Request Form:", data);
    // Simulate API request
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
    reset();
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <AnimatePresence mode="wait">
        {!isSuccess ? (
          <motion.div
            key="contact-form"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="bg-white border border-slate-200 shadow-xl rounded-[24px] p-6 sm:p-10 relative overflow-hidden"
          >
            {/* Header branding on form */}
            <div className="flex justify-between items-start mb-8 pb-6 border-b border-slate-100">
              <div>
                <h3 className="text-xl font-bold text-secondary flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" /> Request Talent Profiles
                </h3>
                <p className="text-xs text-slate-500 font-medium mt-1">
                  Connect with our technical recruitment team within 24 hours.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Full Name */}
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-xs font-bold text-slate-650 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-slate-400" /> Full Name
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Jane Doe"
                    {...register("name")}
                    className={`rounded-xl border-slate-250 py-5 focus-visible:ring-primary ${
                      errors.name ? "border-red-400 focus-visible:ring-red-400" : ""
                    }`}
                  />
                  {errors.name && (
                    <p className="text-xs font-semibold text-red-500">{errors.name.message}</p>
                  )}
                </div>

                {/* Corporate Email */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-xs font-bold text-slate-650 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-slate-400" /> Corporate Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="jane@company.com"
                    {...register("email")}
                    className={`rounded-xl border-slate-250 py-5 focus-visible:ring-primary ${
                      errors.email ? "border-red-400 focus-visible:ring-red-400" : ""
                    }`}
                  />
                  {errors.email && (
                    <p className="text-xs font-semibold text-red-500">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Company Name */}
                <div className="space-y-2">
                  <Label htmlFor="company" className="text-xs font-bold text-slate-650 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-slate-400" /> Company Name
                  </Label>
                  <Input
                    id="company"
                    type="text"
                    placeholder="Acme Corp"
                    {...register("company")}
                    className={`rounded-xl border-slate-250 py-5 focus-visible:ring-primary ${
                      errors.company ? "border-red-400 focus-visible:ring-red-400" : ""
                    }`}
                  />
                  {errors.company && (
                    <p className="text-xs font-semibold text-red-500">{errors.company.message}</p>
                  )}
                </div>

                {/* Service Requirement Dropdown */}
                <div className="space-y-2">
                  <Label htmlFor="service" className="text-xs font-bold text-slate-650">
                    Staffing Model Needed
                  </Label>
                  <select
                    id="service"
                    {...register("service")}
                    className={`w-full bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary ${
                      errors.service ? "border-red-400 focus:ring-red-400/20" : ""
                    }`}
                  >
                    <option value="">Select an option...</option>
                    <option value="Permanent Hiring">Permanent Hiring</option>
                    <option value="Contract Staffing">Contract Staffing</option>
                    <option value="Remote Talent Acquisition">Remote Talent Acquisition</option>
                    <option value="Executive Search">Executive Search</option>
                    <option value="Dedicated Recruitment Support">Dedicated Recruitment Support</option>
                    <option value="Project-Based Staffing">Project-Based Staffing</option>
                  </select>
                  {errors.service && (
                    <p className="text-xs font-semibold text-red-500">{errors.service.message}</p>
                  )}
                </div>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <Label htmlFor="message" className="text-xs font-bold text-slate-650 flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-slate-400" /> Detail Your Sourcing Requirements
                </Label>
                <Textarea
                  id="message"
                  placeholder="Tell us about the roles, tech stacks, and team timelines you are hiring for..."
                  rows={4}
                  {...register("message")}
                  className={`rounded-xl border-slate-250 focus-visible:ring-primary ${
                    errors.message ? "border-red-400 focus-visible:ring-red-400" : ""
                  }`}
                />
                {errors.message && (
                  <p className="text-xs font-semibold text-red-500">{errors.message.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl py-6 text-sm font-bold shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Sourcing Experts...
                  </>
                ) : (
                  <>
                    Submit Talent Request <Send className="w-4 h-4" />
                  </>
                )}
              </Button>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="success-card"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="bg-white border border-slate-200 shadow-xl rounded-[24px] p-12 text-center flex flex-col items-center gap-6 relative overflow-hidden"
          >
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-500 flex items-center justify-center shadow-inner mb-2 animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-secondary">Talent Request Received!</h3>
            <p className="text-slate-600 text-sm max-w-md leading-relaxed">
              Thank you for contacting **Staffyn Solution**. Our senior IT placement advisors are reviewing your project requirements and will reach out with pre-vetted developer profiles.
            </p>
            <Button
              onClick={() => setIsSuccess(false)}
              variant="outline"
              className="mt-4 rounded-xl px-6 border-slate-250 hover:bg-slate-50"
            >
              Send Another Request
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
