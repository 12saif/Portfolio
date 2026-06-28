import { 
  Code2, 
  Layers, 
  Database, 
  GitBranch
} from "lucide-react";

export function Skills() {
  const categories = [
    {
      title: "Languages",
      icon: Code2,
      skills: ["HTML", "CSS", "JavaScript"]
    },
    {
      title: "Frameworks & Libraries",
      icon: Layers,
      skills: ["React.js", "React Native", "React-Remix", "Redux", "BootStrap", "Material UI", "Chakra UI", "Node.js"]
    },
    {
      title: "Databases",
      icon: Database,
      skills: ["MongoDB", "Firebase"]
    },
    {
      title: "Tools & Version Control",
      icon: GitBranch,
      skills: ["Git", "GitHub", "Git Version Control"]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-24 py-32 border-b border-white/[0.05]">
      <div className="mb-16 md:text-center">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-4">
          Technical Arsenal
        </h2>
        <p className="text-xl text-neutral-400 font-light">
          The core technologies and tools I use to build digital experiences.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {categories.map((category, i) => {
          const Icon = category.icon;
          return (
            <div
              key={i}
              className="group p-8 md:p-10 rounded-3xl bg-white/[0.02] border border-white/[0.05] backdrop-blur-sm hover:bg-white/[0.04] hover:border-white/10 transition-all duration-500"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="p-4 rounded-2xl bg-white/[0.05] group-hover:bg-emerald-500/20 group-hover:text-emerald-400 transition-colors duration-500 text-white">
                  <Icon className="w-6 h-6 stroke-[1.5]" />
                </div>
                <h3 className="text-2xl font-bold text-white tracking-tight">
                  {category.title}
                </h3>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, j) => (
                  <span
                    key={j}
                    className="px-4 py-2 rounded-xl text-sm font-medium text-neutral-300 bg-white/[0.03] border border-white/[0.05] hover:border-emerald-500/30 hover:bg-emerald-500/5 hover:text-emerald-300 transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
