export function Experience() {
  const experiences = [
    {
      title: "Lead Front-End Developer",
      company: "Cohezo Health",
      location: "Indore, M.P",
      date: "AUG 2023 - PRESENT",
      description: "Leading the development of cross-platform medical applications including a Doctor Dashboard, Dental EMR module, and a comprehensive Patients App.",
      skills: ["React.js", "React Native", "API Integration", "CI/CD", "Material UI"],
    },
    {
      title: "Front-End Developer",
      company: "SONICAPEX ONLINE SERVICES (OPC) PVT LTD",
      location: "Bangalore, Karnataka",
      date: "JAN 2023 - JUL 2023",
      description: "Developed responsive and user-friendly web applications, integrating complex state management and UI libraries.",
      skills: ["React.js", "React-Remix", "Redux", "Material UI", "Git"],
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-6 md:px-24 py-32">
      <div className="mb-16">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-4">
          Experience
        </h2>
        <p className="text-xl text-neutral-400 font-light">
          My professional journey.
        </p>
      </div>

      <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
        {experiences.map((exp, i) => (
          <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            {/* Timeline dot */}
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-[#050505] shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 group-hover:border-emerald-400/50 transition-colors duration-300 relative z-10">
              <div className="w-3 h-3 bg-emerald-400 rounded-full group-hover:scale-125 transition-transform duration-300"></div>
            </div>
            
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 md:p-8 rounded-3xl bg-white/[0.02] border border-white/[0.05] backdrop-blur-sm hover:bg-white/[0.04] transition-colors duration-300">
              <div className="flex flex-col xl:flex-row xl:items-center justify-between mb-4 gap-2">
                <h3 className="text-2xl font-bold text-white">{exp.title}</h3>
                <span className="text-sm font-medium text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full w-fit whitespace-nowrap">
                  {exp.date}
                </span>
              </div>
              <div className="text-indigo-300 font-medium mb-4">{exp.company} <span className="text-neutral-500 font-light">| {exp.location}</span></div>
              <p className="text-neutral-400 font-light leading-relaxed mb-6">
                {exp.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {exp.skills.map(skill => (
                  <span key={skill} className="text-xs font-medium text-neutral-300 bg-white/5 px-3 py-1 rounded-md border border-white/5">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
