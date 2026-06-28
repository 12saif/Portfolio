import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Freelance | MD SAIF",
  description: "Hire MD SAIF for freelance React.js and React Native development.",
};

const services = [
  {
    title: "React.js Web Development",
    description: "Building fast, responsive, production-ready web applications with modern React patterns, hooks, and state management.",
    deliverables: [
      "Component architecture",
      "API integration",
      "State management (Redux/Zustand)",
      "Responsive UI",
    ],
    price: "Starting at ₹24,999",
  },
  {
    title: "React Native Mobile App",
    description: "Cross-platform iOS and Android mobile development using React Native — from MVP to full-featured apps ready for store submission.",
    deliverables: [
      "iOS & Android builds",
      "Expo or CLI setup",
      "Navigation & auth flows",
      "App Store submission support",
    ],
    price: "Starting at ₹79,999",
  },
  {
    title: "UI/UX Implementation",
    description: "Pixel-perfect translation of Figma/XD designs into clean, maintainable React code with micro-animations and polished interactions.",
    deliverables: [
      "Figma-to-code handoff",
      "Tailwind CSS / Material UI",
      "Motion animations",
      "Dark/Light mode support",
    ],
    price: "Starting at ₹18,999",
  },
  {
    title: "Code Review & Consulting",
    description: "Comprehensive code reviews, architecture improvements, debugging, and mentoring to improve code quality and performance.",
    deliverables: [
      "Architecture review",
      "Performance audit",
      "Best practices guide",
      "1-on-1 consulting session",
    ],
    price: "₹2,499 / hour",
  },
  {
    title: "Next.js Development",
    description: "SEO-friendly, server-side rendered web applications using Next.js with App Router and API routes.",
    deliverables: [
      "SSR & SSG",
      "SEO optimization",
      "Authentication",
      "Deployment (Vercel/AWS)",
    ],
    price: "Starting at ₹34,999",
  },
  {
    title: "Full Stack Web Development",
    description: "Complete web application development using React, Node.js, Express, and MongoDB or PostgreSQL.",
    deliverables: [
      "Frontend & Backend",
      "REST API",
      "Authentication",
      "Database integration",
    ],
    price: "Starting at ₹99,999",
  },
  {
    title: "REST API Development",
    description: "Secure, scalable REST APIs with authentication, validation, and database integration.",
    deliverables: [
      "Express.js APIs",
      "JWT Authentication",
      "MongoDB/MySQL",
      "API Documentation",
    ],
    price: "Starting at ₹34,999",
  },
  {
    title: "Website Maintenance & Support",
    description: "Monthly maintenance plans to keep your website secure, updated, and running smoothly.",
    deliverables: [
      "Bug fixes",
      "Performance monitoring",
      "Security updates",
      "Feature enhancements",
    ],
    price: "Starting at ₹9,999/month",
  },
  {
    title: "Performance Optimization",
    description: "Improve Core Web Vitals, page speed, rendering performance, and overall user experience.",
    deliverables: [
      "Lighthouse optimization",
      "Bundle size reduction",
      "Lazy loading",
      "Caching strategies",
    ],
    price: "Starting at ₹14,999",
  },
  {
    title: "Website Redesign",
    description: "Modernize your existing website with improved UI, UX, responsiveness, and performance.",
    deliverables: [
      "Responsive redesign",
      "UI modernization",
      "Accessibility improvements",
      "SEO-friendly structure",
    ],
    price: "Starting at ₹29,999",
  },
  {
    title: "E-commerce Development",
    description: "Custom online stores with secure payments, inventory management, and order tracking.",
    deliverables: [
      "Product management",
      "Payment gateway integration",
      "Shopping cart",
      "Admin dashboard",
    ],
    price: "Starting at ₹79,999",
  },
  {
    title: "Admin Dashboard Development",
    description: "Professional dashboards with analytics, charts, authentication, and role-based access control.",
    deliverables: [
      "Charts & reports",
      "User management",
      "Role permissions",
      "Responsive dashboard",
    ],
    price: "Starting at ₹39,999",
  },
  {
    title: "Firebase Integration",
    description: "Integrate Firebase services into your web or mobile application.",
    deliverables: [
      "Authentication",
      "Cloud Firestore",
      "Push notifications",
      "Cloud Storage",
    ],
    price: "Starting at ₹12,999",
  },
  {
    title: "CMS Development",
    description: "Build content-managed websites using Headless CMS or WordPress.",
    deliverables: [
      "Content management",
      "Blog system",
      "SEO optimization",
      "Admin panel",
    ],
    price: "Starting at ₹29,999",
  },
  {
    title: "Cloud Deployment & DevOps",
    description: "Deploy applications with CI/CD pipelines on modern cloud platforms.",
    deliverables: [
      "AWS/DigitalOcean/Vercel",
      "Docker setup",
      "GitHub Actions",
      "SSL & domain configuration",
    ],
    price: "Starting at ₹22,999",
  },
  {
    title: "Bug Fixing & Feature Development",
    description: "Resolve bugs, add new features, refactor legacy code, and improve application stability.",
    deliverables: [
      "Critical bug fixes",
      "Feature implementation",
      "Code refactoring",
      "Testing & QA",
    ],
    price: "Starting at ₹5,999",
  },
  {
    title: "WordPress Website Development",
    description: "Custom WordPress websites for businesses, portfolios, blogs, and e-commerce stores with responsive design and SEO best practices.",
    deliverables: [
      "Custom WordPress website",
      "Responsive design",
      "SEO-friendly setup",
      "Speed optimization",
    ],
    price: "Starting at ₹24,999",
  },
  {
    title: "WordPress Theme Customization",
    description: "Customize existing WordPress themes to match your brand and business requirements without compromising performance.",
    deliverables: [
      "Theme customization",
      "Custom layouts",
      "Plugin compatibility",
      "Responsive design",
    ],
    price: "Starting at ₹9,999",
  },
  {
    title: "WooCommerce Store Development",
    description: "Build secure and scalable online stores using WooCommerce with payment gateways, shipping, and inventory management.",
    deliverables: [
      "WooCommerce setup",
      "Payment gateway integration",
      "Shipping configuration",
      "Product management",
    ],
    price: "Starting at ₹34,999",
  },
  {
    title: "WordPress Maintenance & Security",
    description: "Keep your WordPress website secure, updated, and running smoothly with regular maintenance and backups.",
    deliverables: [
      "Plugin & theme updates",
      "Website backups",
      "Security monitoring",
      "Performance optimization",
    ],
    price: "Starting at ₹4,999/month",
  },
  {
    title: "WordPress Speed Optimization",
    description: "Improve website loading speed, Core Web Vitals, and overall performance for a better user experience and SEO.",
    deliverables: [
      "Caching setup",
      "Image optimization",
      "Database optimization",
      "Core Web Vitals improvements",
    ],
    price: "Starting at ₹8,999",
  },
  {
    title: "WordPress Migration",
    description: "Safely migrate WordPress websites between hosting providers or domains with zero data loss and minimal downtime.",
    deliverables: [
      "Website migration",
      "Database migration",
      "Domain transfer",
      "SSL configuration",
    ],
    price: "Starting at ₹7,999",
  },
  {
    title: "Elementor Website Development",
    description: "Create beautiful, responsive websites using Elementor with custom sections, animations, and reusable templates.",
    deliverables: [
      "Elementor Pro setup",
      "Landing pages",
      "Custom templates",
      "Responsive design",
    ],
    price: "Starting at ₹14,999",
  },
  {
    title: "WordPress Bug Fixes",
    description: "Fix WordPress errors, plugin conflicts, broken layouts, malware issues, and performance problems.",
    deliverables: [
      "Bug fixing",
      "Plugin conflict resolution",
      "Error troubleshooting",
      "Security fixes",
    ],
    price: "Starting at ₹3,999",
  },
];

const WhatsappIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
  </svg>
);

export default function FreelancePage() {
  return (
    <main className="min-h-screen bg-[#050505] pt-28 pb-32">
      <div className="w-full max-w-[2000px] mx-auto px-6 md:px-12 lg:px-24">
        <div className="mb-16 max-w-3xl">
          <span className="text-sm font-medium tracking-widest text-emerald-400 uppercase">Available for Hire</span>
          <h1 className="mt-3 text-5xl md:text-7xl font-black tracking-tight text-white mb-6">
            Let's work<br /><span className="text-emerald-400">together.</span>
          </h1>
          <p className="text-xl text-neutral-400 font-light leading-relaxed">
            I take on freelance projects for startups, agencies, and founders who need high-quality React.js or React Native development done right.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-20">
          {services.map((service, i) => (
            <div
              key={i}
              className="group p-8 rounded-3xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] hover:border-white/[0.08] transition-all duration-500"
            >
              <div className="flex items-start justify-between mb-4">
                <h2 className="text-xl font-bold text-white group-hover:text-emerald-300 transition-colors duration-300 leading-snug">
                  {service.title}
                </h2>
              </div>
              <p className="text-neutral-400 font-light leading-relaxed mb-6 text-sm">{service.description}</p>
              <ul className="space-y-2 mb-6">
                {service.deliverables.map((d) => (
                  <li key={d} className="flex items-center gap-2.5 text-sm text-neutral-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    {d}
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-white/[0.05]">
                <span className="text-emerald-400 font-semibold">{service.price}</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center p-12 rounded-3xl bg-white/[0.02] border border-white/[0.05]">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Ready to start?</h2>
          <p className="text-neutral-400 font-light mb-8 max-w-xl mx-auto">
            Drop me a message on WhatsApp or email — I'll get back to you within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/919170613062?text=Hi%20Saif!%20I%20saw%20your%20portfolio%20and%20I%20have%20a%20freelance%20project%20for%20you."
              target="_blank"
              rel="noreferrer"
              className="group relative flex items-center justify-center gap-3 px-8 py-4 bg-emerald-500/10 text-emerald-400 rounded-full font-medium hover:bg-emerald-500 hover:text-black transition-all duration-500 overflow-hidden"
            >
              <WhatsappIcon />
              Message on WhatsApp
            </a>
            <a
              href="mailto:mdsaif9170.0@gmail.com?subject=Freelance%20Inquiry"
              className="flex items-center justify-center gap-3 px-8 py-4 bg-white/[0.03] text-white border border-white/[0.08] rounded-full font-medium hover:bg-white/[0.08] transition-all duration-300"
            >
              Send an Email
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
