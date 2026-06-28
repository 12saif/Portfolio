import { ArrowUpRight } from "lucide-react";

export function Projects() {
  const projects = [
    {
      title: "Cohezo Health – Patients App",
      category: "React Native Mobile App",
      description: "A comprehensive health monitoring app with custom dashboards and telehealth integrations.",
      link: "https://play.google.com/store/apps/details?id=in.cohesivehealth.patients.mobile&hl=en_IN",
    },
    {
      title: "Doctor Dashboard",
      category: "React.js / React Native",
      description: "Cross-platform EMR dashboard for managing appointments, records, and diagnostic reports via OHIF Viewer.",
      link: "https://www.doctors.cohezohealth.in/login",
    },
    {
      title: "Dental EMR Module",
      category: "React.js Web App",
      description: "Advanced odontogram visualization and dental practice management for BDS practitioners.",
      link: "#",
    },
    {
      title: "Pharmacy Management System",
      category: "Full Stack Web",
      description: "Responsive system for computerizing pharmacy workflows and eliminating paper-based processes.",
      link: "#",
    },
    {
      title: "YouTube Clone",
      category: "React JS / Material UI",
      description: "Modern YouTube UI clone featuring rapid API integration and state management.",
      link: "#",
    },
    {
      title: "LinkedIn Clone",
      category: "React Redux / Firebase",
      description: "Social media interface clone with Firebase Authentication and real-time database.",
      link: "#",
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-24 pb-32">
      <div className="mb-16">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-4">
          Selected Work
        </h2>
        <p className="text-xl text-neutral-400 font-light">
          A showcase of my recent projects.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, i) => (
          <a
            key={i}
            href={project.link !== "#" ? project.link : undefined}
            target={project.link !== "#" ? "_blank" : undefined}
            rel={project.link !== "#" ? "noreferrer" : undefined}
            className={`group relative flex flex-col justify-between p-8 md:p-12 h-80 rounded-3xl bg-white/[0.03] border border-white/[0.05] backdrop-blur-xl overflow-hidden hover:bg-white/[0.05] transition-colors duration-500 ${project.link !== "#" ? "cursor-pointer" : "cursor-default"}`}
          >
            {/* Subtle glow effect on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative z-10 flex justify-between items-start">
              <span className="text-sm font-medium tracking-widest text-emerald-400 uppercase">
                {project.category}
              </span>
              {project.link !== "#" && (
                <div className="p-3 rounded-full bg-white/[0.05] group-hover:bg-white/[0.1] transition-colors duration-300">
                  <ArrowUpRight className="w-5 h-5 text-white" />
                </div>
              )}
            </div>

            <div className="relative z-10">
              <h3 className="text-3xl font-bold text-white mb-3 group-hover:text-emerald-300 transition-colors duration-300">
                {project.title}
              </h3>
              <p className="text-neutral-400 font-light leading-relaxed">
                {project.description}
              </p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
