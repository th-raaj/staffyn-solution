// Staffyn Solution Constants & Content Configuration

export const BRAND_INFO = {
  companyName: "Staffyn Solution",
  tagline: "Connecting Businesses with Exceptional IT Talent",
  contactEmail: "raj@staffynsolution.com",
  phone: "+1 (800) 555-0199",
  address: "100 Pine Street, Suite 1250, San Francisco, CA 94111",
  socials: {
    linkedin: "https://linkedin.com/company/staffyn-solution",
    twitter: "https://twitter.com/staffynsolution",
    github: "https://github.com/staffyn",
  }
};

export const NAVIGATION_LINKS = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Industries", href: "/industries" },
  { name: "Contact", href: "/contact" },
];

export const HERO_CONTENT = {
  headline: "Hire Top IT Talent With Confidence",
  subheadline: "Staffyn Solution helps companies build high-performing technology teams through expert recruitment and staffing services. We bridge the gap between world-class engineering talent and innovative businesses.",
  ctaPrimary: "Request Talent",
  ctaSecondary: "Schedule Consultation"
};

export const TRUSTED_PARTNER_CONTENT = {
  title: "Your Strategic IT Recruitment Partner",
  description: "We connect businesses with highly qualified technology professionals across multiple domains. Our focus is speed, accuracy, and technical alignment.",
  stats: [
    { value: "98%", label: "Placement Success Rate" },
    { value: "14 Days", label: "Average Time to Hire" },
    { value: "500+", label: "Vetted Candidates Placed" },
    { value: "4.9/5", label: "Client Satisfaction Score" },
  ]
};

export interface ServiceItem {
  title: string;
  description: string;
  icon: string;
  benefits: string[];
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    title: "Permanent Hiring",
    description: "Build your core team with permanent IT experts who align with your tech stack and company culture for long-term growth.",
    icon: "UserCheck",
    benefits: ["Rigorous background vetting", "Culture-fit evaluation", "Direct-hire guarantee period"]
  },
  {
    title: "Contract Staffing",
    description: "Scale your engineering capability rapidly with flexible, high-caliber contractors for short or long-term projects.",
    icon: "Calendar",
    benefits: ["Fast onboarding in 48-72 hours", "Flexible engagement duration", "Simplified payroll & compliance"]
  },
  {
    title: "Remote Talent Acquisition",
    description: "Access global talent pools and build highly productive distributed teams of international remote software engineers.",
    icon: "Globe",
    benefits: ["Expanded geodiversity", "Cost-effective hiring solutions", "Time-zone overlap optimization"]
  },
  {
    title: "Executive Search",
    description: "Acquire visionary tech leaders, including CTOs, VPs of Engineering, and Directors, who will drive your technology roadmap.",
    icon: "ShieldAlert",
    benefits: ["Discreet & confidential outreach", "Deep industry networking", "Leadership assessment models"]
  },
  {
    title: "Dedicated Recruitment Support",
    description: "Embed our elite recruiters directly into your internal HR teams for high-volume staffing projects and rapid growth phases.",
    icon: "Users",
    benefits: ["Dedicated agency focus", "Custom sourcing pipelines", "Reduced cost-per-hire metric"]
  },
  {
    title: "Project-Based Staffing",
    description: "Assemble cohesive, multi-disciplinary engineering squads tailored to deliver a specific product, feature, or platform migration.",
    icon: "Briefcase",
    benefits: ["Pre-assembled balanced squads", "Agile delivery alignment", "Turnkey engineering solutions"]
  }
];

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const HIRING_PROCESS: ProcessStep[] = [
  {
    step: "01",
    title: "Requirement Analysis",
    description: "We dive deep into your tech stack, team dynamics, project goals, and company culture to draft an accurate ideal candidate profile."
  },
  {
    step: "02",
    title: "Talent Sourcing",
    description: "Our recruiters tap into active professional networks, private talent databases, and industry-specific hubs to source elite candidates."
  },
  {
    step: "03",
    title: "Candidate Screening",
    description: "Every candidate undergoes strict technical screening, code evaluations, and soft-skill assessments by our senior engineering advisors."
  },
  {
    step: "04",
    title: "Interview Coordination",
    description: "We handle all scheduling, briefing, feedback loops, and interview debriefs, freeing up your engineering managers' calendars."
  },
  {
    step: "05",
    title: "Offer Management",
    description: "We act as a trusted intermediary to align compensation packages, handle counteroffers, and secure high candidate acceptance rates."
  },
  {
    step: "06",
    title: "Successful Placement",
    description: "We support the onboarding process to ensure smooth transition, rapid integration, and early productivity in your development cycles."
  }
];

export interface IndustryItem {
  name: string;
  description: string;
  icon: string;
  roles: string[];
}

export const INDUSTRIES_SERVED: IndustryItem[] = [
  {
    name: "Software Development",
    description: "Full-stack web, mobile, and desktop engineers trained in modern programming frameworks.",
    icon: "Code2",
    roles: ["Senior React/Next.js Devs", "Node.js Engineers", "Go & Rust Systems Devs"]
  },
  {
    name: "Cloud Computing",
    description: "Architects and administrators fluent in managing global multi-cloud infrastructures.",
    icon: "Cloud",
    roles: ["AWS Solutions Architects", "Azure Engineers", "Cloud Migration Specialists"]
  },
  {
    name: "Cybersecurity",
    description: "Security experts protecting digital assets, implementing compliance, and auditing codebases.",
    icon: "Lock",
    roles: ["SecOps Engineers", "Penetration Testers", "CISO & Security Managers"]
  },
  {
    name: "Artificial Intelligence",
    description: "Engineers specialized in building, tuning, and deploying LLMs, neural networks, and ML models.",
    icon: "Cpu",
    roles: ["Machine Learning Engineers", "NLP Scientists", "Computer Vision Specialists"]
  },
  {
    name: "Data Engineering",
    description: "Architects managing modern data pipelines, data warehouses, and analytics platforms.",
    icon: "Database",
    roles: ["Data Pipeline Engineers", "Snowflake & Spark Devs", "BI Architects"]
  },
  {
    name: "DevOps",
    description: "Automation professionals building continuous integration pipelines and scalable infra.",
    icon: "GitBranch",
    roles: ["DevOps Architects", "Kubernetes Administrators", "Platform Engineers"]
  },
  {
    name: "FinTech",
    description: "IT experts with financial domain knowledge, blockchain expertise, and payment systems experience.",
    icon: "CreditCard",
    roles: ["Blockchain Developers", "Payment Gateway Integrators", "Quantitative Devs"]
  },
  {
    name: "HealthTech",
    description: "Specialized developers familiar with HIPAA, HL7 integrations, and medical data security standards.",
    icon: "Activity",
    roles: ["EHR Integration Experts", "Health Data Architects", "Mobile Health Developers"]
  }
];

export const WHY_CHOOSE_US = [
  {
    title: "Specialized IT Recruitment",
    description: "We only recruit for technology roles. Our recruiters understand what Docker, Kubernetes, Next.js, and CI/CD actually mean."
  },
  {
    title: "Fast Turnaround Time",
    description: "Receive your first curated, pre-screened profiles in as little as 48 hours. We value speed without sacrificing placement quality."
  },
  {
    title: "Pre-Vetted Candidates",
    description: "We run technical screening assessments before sharing resumes. You will only interview developers who have proven coding skills."
  },
  {
    title: "Industry Expertise",
    description: "Our advisors are former technical managers, allowing us to align engineering needs with top-tier candidate skill sets."
  },
  {
    title: "Scalable Hiring Solutions",
    description: "From hiring a single contract developer to launching complete offshore development hubs, we adapt to your growth strategy."
  },
  {
    title: "Dedicated Account Management",
    description: "A single point of contact who knows your team, your culture, and your roadmap, ensuring high-quality communications."
  }
];

export const TESTIMONIALS = [
  {
    quote: "Staffyn Solution transformed our engineering recruitment. They understood our requirement for Go developer positions immediately and delivered three high-quality hires within two weeks.",
    author: "Sarah Jenkins",
    role: "VP of Engineering",
    company: "CloudVibe SaaS",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80"
  },
  {
    quote: "We struggled to find qualified remote ML engineers in our time zone. Staffyn sourced pre-vetted AI specialists who integrated smoothly with our internal team.",
    author: "David Chen",
    role: "Co-Founder & CTO",
    company: "Vertex.AI",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80"
  },
  {
    quote: "Their contract staffing model is exceptional. They supplied our DevOps squad in less than 72 hours, helping us deliver a critical cloud migration on schedule.",
    author: "Marcus Vance",
    role: "Head of Infrastructure",
    company: "FinFlow Technologies",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80"
  }
];

export const FAQS = [
  {
    question: "What is your average timeline to present candidates?",
    answer: "For contract staffing, we typically submit qualified profiles within 48 to 72 hours. For direct permanent hiring roles, we present pre-vetted candidates within 5 to 7 business days."
  },
  {
    question: "How do you screen and vet developers?",
    answer: "Every candidate undergoes a multi-stage review: an initial recruitment screen, a technical interview conducted by one of our engineering advisors, and a structured coding task matching your stack."
  },
  {
    question: "What happens if a placed candidate is not a good fit?",
    answer: "We offer a direct-hire guarantee period (typically 90 days). If a permanent placement leaves or doesn't meet performance metrics within this timeframe, we will find a suitable replacement at no extra charge."
  },
  {
    question: "Can we transition a contract developer to permanent?",
    answer: "Yes, we support contract-to-hire arrangements. This model allows both parties to evaluate performance, communication style, and cultural alignment before committing to long-term employment."
  }
];
