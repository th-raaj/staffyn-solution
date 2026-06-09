"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import { NAVIGATION_LINKS } from "@/lib/constants";
import { Button } from "@/components/ui/button";

// Elegant custom Staffyn SVG logo component
export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3 group">
      <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-primary via-blue-600 to-accent shadow-md shadow-primary/20 transition-all duration-300 group-hover:scale-105">
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6 text-white"
        >
          {/* Minimalist geometric Staffyn Logo: wave merging into S */}
          <path
            d="M6 16H10L12 10L15 22L17 14L19 18H22"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="group-hover:animate-pulse"
          />
          <path
            d="M26 12C26 9.79086 24.2091 8 22 8C19.7909 8 18 9.79086 18 12C18 13.5 19 14.5 20 15L12 17C13 17.5 14 18.5 14 20C14 22.2091 12.2091 24 10 24C7.79086 24 6 22.2091 6 20"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.3"
          />
        </svg>
      </div>
      <div className="flex flex-col">
        <span className="font-sans font-bold text-lg leading-tight tracking-tight text-secondary">
          Staff<span className="text-primary">yn</span>
        </span>
        <span className="font-sans text-[10px] tracking-widest text-muted-foreground font-semibold uppercase -mt-0.5">
          Solution
        </span>
      </div>
    </Link>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-lg border-b border-slate-100 shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Logo />

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-50 border border-slate-100 p-1.5 rounded-full">
          {NAVIGATION_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className="relative px-5 py-2 text-sm font-medium transition-colors duration-200 rounded-full"
              >
                {isActive && (
                  <motion.span
                    layoutId="activeTab"
                    className="absolute inset-0 bg-white shadow-sm rounded-full border border-slate-100/50"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className={`relative z-10 ${isActive ? "text-primary font-semibold" : "text-slate-600 hover:text-slate-900"}`}>
                  {link.name}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Action Button */}
        <div className="hidden md:flex items-center gap-4">
          <Link href="/contact">
            <Button size="sm" className="rounded-full shadow-md shadow-primary/15 hover:shadow-primary/25 hover:translate-y-[-1px] transition-all">
              Request Talent <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 md:hidden text-slate-600 hover:text-slate-900 focus:outline-none"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden w-full bg-white border-b border-slate-100 overflow-hidden shadow-lg"
          >
            <div className="px-6 pt-4 pb-8 flex flex-col gap-4">
              {NAVIGATION_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`py-2 text-base font-medium border-b border-slate-50 transition-colors ${
                      isActive ? "text-primary font-semibold" : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <div className="pt-2">
                <Link href="/contact" onClick={() => setIsOpen(false)}>
                  <Button className="w-full rounded-xl">
                    Request Talent <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
