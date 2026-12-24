// src/data/pricingData.ts

export interface PricingService {
  title: string;
  price: string;
  description?: string;
  featured?: boolean;
}

export interface PricingCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  services: PricingService[];
}

export const pricingCategories: PricingCategory[] = [
  {
    id: "websites",
    title: "Website Development",
    subtitle: "Professional websites built for speed, scalability, and growth.",
    icon: "Globe",
    services: [
      {
        title: "One-Page Landing Website",
        price: "GHS 1,500",
      },
      {
        title: "Personal Portfolio Website",
        price: "GHS 2,000",
      },
      {
        title: "Business Website (5–10 Pages)",
        price: "GHS 3,500",
      },
      {
        title: "Corporate Website",
        price: "GHS 5,000",
      },
      {
        title: "NGO Website",
        price: "GHS 3,500",
      },
      {
        title: "School Website",
        price: "GHS 4,000",
      },
      {
        title: "Church Website",
        price: "GHS 4,000",
      },
      {
        title: "E-commerce Website",
        price: "GHS 4,500",
      },
      {
        title: "Custom Web Platform",
        price: "From GHS 3,000",
        featured: true,
      },
    ],
  },

  {
    id: "software",
    title: "Custom Software Development",
    subtitle: "Tailored software solutions designed around your business.",
    icon: "Code2",
    services: [
      {
        title: "Inventory Management System",
        price: "From GHS 8,000",
      },
      {
        title: "School Management System",
        price: "From GHS 12,000",
      },
      {
        title: "Hospital Management System",
        price: "From GHS 18,000",
      },
      {
        title: "Customer Relationship Management (CRM)",
        price: "From GHS 10,000",
      },
      {
        title: "Booking & Reservation System",
        price: "From GHS 8,000",
      },
      {
        title: "Business Management System",
        price: "From GHS 15,000",
      },
      {
        title: "Custom Web Application",
        price: "From GHS 5,000",
      },
    ],
  },

  {
    id: "mobile",
    title: "Mobile App Development",
    subtitle: "Native and cross-platform mobile experiences.",
    icon: "Smartphone",
    services: [
      {
        title: "Basic Mobile App",
        price: "From GHS 10,000",
      },
      {
        title: "Business Mobile App",
        price: "From GHS 15,000",
      },
      {
        title: "E-commerce Mobile App",
        price: "From GHS 15,000",
      },
      {
        title: "Educational App",
        price: "From GHS 12,000",
      },
      {
        title: "Healthcare App",
        price: "From GHS 20,000",
      },
      {
        title: "Custom Mobile Solution",
        price: "From GHS 15,000",
        featured: true,
      },
    ],
  },

  {
    id: "ai",
    title: "AI Solutions",
    subtitle: "Practical AI tools that automate work and improve efficiency.",
    icon: "Bot",
    services: [
      {
        title: "AI Chatbot Integration",
        price: "From GHS 5,000",
      },
      {
        title: "AI Business Automation",
        price: "From GHS 8,000",
      },
      {
        title: "AI Document Processing",
        price: "From GHS 8,000",
      },
      {
        title: "Custom AI Solution",
        price: "From GHS 15,000",
        featured: true,
      },
      {
        title: "AI Consulting",
        price: "GHS 600/hour",
      },
    ],
  },

  {
    id: "branding",
    title: "Branding & Creative Design",
    subtitle: "Build a memorable identity that reflects your business.",
    icon: "Palette",
    services: [
      {
        title: "Logo Design",
        price: "GHS 600",
      },
      {
        title: "Brand Identity Package",
        price: "GHS 2,000",
      },
      {
        title: "Flyer / Poster Design",
        price: "GHS 250",
      },
      {
        title: "Social Media Design (10 Posts)",
        price: "GHS 800",
      },
      {
        title: "Business Card Design",
        price: "GHS 200",
      },
      {
        title: "Company Profile Design",
        price: "GHS 1,200",
      },
      {
        title: "Pitch Deck Design",
        price: "GHS 1,500",
      },
    ],
  },

  {
    id: "uiux",
    title: "UI / UX Design",
    subtitle: "Beautiful digital experiences focused on usability.",
    icon: "PenTool",
    services: [
      {
        title: "Landing Page UI",
        price: "GHS 1,000",
      },
      {
        title: "Website UI Design",
        price: "GHS 2,500",
      },
      {
        title: "Mobile App UI/UX",
        price: "GHS 4,000",
      },
      {
        title: "Web Application UI/UX",
        price: "GHS 5,000",
      },
      {
        title: "Interactive Prototype",
        price: "From GHS 2,000",
      },
    ],
  },

  {
    id: "marketing",
    title: "Digital Marketing",
    subtitle: "Grow your online presence and reach the right audience.",
    icon: "TrendingUp",
    services: [
      {
        title: "SEO Setup",
        price: "GHS 1,500",
      },
      {
        title: "Social Media Graphics",
        price: "GHS 1000/month",
      },
      {
        title: "Content Design",
        price: "From GHS 500",
      },
      {
        title: "Email Campaign Design",
        price: "From GHS 700",
      },
      {
        title: "Landing Page Optimization",
        price: "From GHS 1,000",
      },
    ],
  },

  {
    id: "consulting",
    title: "Technology Consulting",
    subtitle: "Strategic guidance for businesses embracing technology.",
    icon: "Lightbulb",
    services: [
      {
        title: "Initial Consultation (30 mins)",
        price: "Free",
        featured: true,
      },
      {
        title: "Business Technology Consultation",
        price: "GHS 500/hour",
      },
      {
        title: "Product Strategy Session",
        price: "GHS 750/session",
      },
      {
        title: "Digital Transformation Consulting",
        price: "Custom Quote",
      },
    ],
  },

  {
    id: "hosting",
    title: "Hosting & Maintenance",
    subtitle: "Reliable maintenance and infrastructure management.",
    icon: "Server",
    services: [
      {
        title: "Website Maintenance",
        price: "From GHS 300/month",
      },
      {
        title: "Website Hosting Management",
        price: "From GHS 500/year",
      },
      {
        title: "Website Security Monitoring",
        price: "From GHS 200/month",
      },
      {
        title: "Website Backup Services",
        price: "From GHS 150/month",
      },
    ],
  },

  {
    id: "training",
    title: "Training & Workshops",
    subtitle: "Empowering teams with practical digital skills.",
    icon: "GraduationCap",
    services: [
      {
        title: "AI for Business Workshop",
        price: "Custom Quote",
      },
      {
        title: "Website Development Training",
        price: "Custom Quote",
      },
      {
        title: "Digital Literacy Training",
        price: "Custom Quote",
      },
      {
        title: "Corporate Technology Training",
        price: "Custom Quote",
      },
    ],
  },
];

export const includedFeatures = [
  "Professional Consultation",
  "Responsive Design",
  "Basic SEO Setup",
  "Performance Optimization",
  "User Training (where applicable)",
  "Post-launch Support",
  "Quality Assurance Testing",
];

export const processSteps = [
  {
    step: "01",
    title: "Discovery Call",
  },
  {
    step: "02",
    title: "Requirements Gathering",
  },
  {
    step: "03",
    title: "Proposal & Quotation",
  },
  {
    step: "04",
    title: "Project Kick-off",
  },
  {
    step: "05",
    title: "Design & Development",
  },
  {
    step: "06",
    title: "Testing & Review",
  },
  {
    step: "07",
    title: "Launch",
  },
  {
    step: "08",
    title: "Ongoing Support",
  },
];

export const paymentTerms = [
  {
    percentage: "40%",
    title: "Project Kick-off",
    description: "Upfront payment to begin development.",
  },
  {
    percentage: "40%",
    title: "Development Milestone",
    description: "Paid upon completion of the agreed milestone.",
  },
  {
    percentage: "20%",
    title: "Deployment & Handover",
    description: "Final payment before launch and project delivery.",
  },
];

export const faqData = [
  {
    question: "Are these fixed prices?",
    answer:
      "No. These are starting prices. Your final quotation depends on project scope, required features, integrations, and timelines.",
  },
  {
    question: "Do you offer payment plans?",
    answer:
      "Yes. Flexible payment arrangements are available for larger projects after consultation.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Project duration varies depending on complexity. Small websites may take 2–4 weeks, while larger software solutions require more time.",
  },
  {
    question: "Can you redesign an existing website or application?",
    answer:
      "Absolutely. We can modernize, redesign, optimize, or completely rebuild existing digital products.",
  },
  {
    question: "Do you provide support after launch?",
    answer:
      "Yes. Every project includes a post-launch support period, with optional maintenance plans for continued assistance.",
  },
  {
    question: "How do I get a quotation?",
    answer:
      "Book a free discovery call with our team. We'll discuss your goals and provide a tailored proposal within 24 hours.",
  },
];

export const pricingHero = {
  badge: "Transparent Pricing",
  title: "Pricing Built Around Your Vision",
  subtitle:
    "Whether you're launching a startup, modernizing an organization, or building the next big product, ClueCode provides transparent pricing with solutions tailored to your goals.",
  primaryButton: "Get a Custom Quote",
  secondaryButton: "Book Discovery Call",
};

export const pricingPageInfo = {
  title: "ClueCode Pricing Guide",
  description:
    "Transparent pricing for websites, software, AI solutions, mobile apps, branding, UI/UX, consulting, hosting, and digital transformation services.",
  note:
    "All prices shown are starting rates and may vary depending on project requirements, complexity, integrations, and delivery timelines.",
};