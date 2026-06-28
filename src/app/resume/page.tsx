import type { Metadata } from "next";
import { Download, Briefcase, GraduationCap, Code2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Resume | MD SAIF",
  description: "Professional resume of MD SAIF — Lead Front-End Developer.",
};

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-[#050505] pt-28 pb-32">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="text-sm font-medium tracking-widest text-emerald-400 uppercase">Résumé</span>
            <h1 className="mt-3 text-5xl md:text-7xl font-black tracking-tight text-white">MD SAIF</h1>
            <p className="text-xl text-neutral-400 font-light mt-2">Lead Front-End Developer</p>
          </div>
          <a
            href="/resume.pdf"
            download
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500 hover:text-black font-medium transition-all duration-300 w-fit"
          >
            <Download className="w-4 h-4" />
            Download PDF
          </a>
        </div>

        <div className="flex flex-wrap gap-4 mb-16 text-sm text-neutral-400">
          <span>📍 Indore, M.P, India</span>
          <span>✉️ mdsaif9170.0@gmail.com</span>
          <span>📞 +91 9170613062</span>
          <a href="https://www.linkedin.com/in/mdsaif3/" target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline">LinkedIn</a>
          <a href="https://github.com/12saif" target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline">GitHub</a>
        </div>

        <div className="space-y-16">
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400"><Code2 className="w-5 h-5" /></div>
              <h2 className="text-2xl font-bold text-white">Professional Summary</h2>
            </div>
            <p className="text-neutral-400 leading-relaxed text-lg border-l-2 border-emerald-500/30 pl-6">
              A dedicated Front-End Developer with a strong foundation in building responsive and user-friendly web and mobile applications using React.js and React Native. Passionate about modern web technologies including JavaScript (ES6+), HTML5, and CSS3. Experienced in API integration and state management, with a keen eye for design consistency.
            </p>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400"><Briefcase className="w-5 h-5" /></div>
              <h2 className="text-2xl font-bold text-white">Work Experience</h2>
            </div>
            <div className="space-y-8">
              <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/[0.05]">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-3 gap-2">
                  <h3 className="text-xl font-bold text-white">Lead Front-End Developer</h3>
                  <span className="text-sm font-medium text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full w-fit">AUG 2023 – PRESENT</span>
                </div>
                <p className="text-indigo-300 font-medium mb-1">Cohezo Health</p>
                <p className="text-neutral-500 text-sm mb-4">G19 Harmony Plaza, Sapna Sangeeta Road, Indore M.P – 452001</p>
                <ul className="space-y-2 text-neutral-400 text-sm">
                  <li className="flex gap-2"><span className="text-emerald-400 mt-0.5">▸</span>Led development of the Patients App (React Native), launched on Play Store and App Store.</li>
                  <li className="flex gap-2"><span className="text-emerald-400 mt-0.5">▸</span>Built a cross-platform Doctor Dashboard with OHIF Viewer integration for DICOM image analysis.</li>
                  <li className="flex gap-2"><span className="text-emerald-400 mt-0.5">▸</span>Designed and developed a comprehensive Dental EMR module with interactive odontogram visualization.</li>
                  <li className="flex gap-2"><span className="text-emerald-400 mt-0.5">▸</span>Managed CI/CD pipelines and maintained Git & GitHub version control for collaborative workflows.</li>
                </ul>
                <div className="flex flex-wrap gap-2 mt-5">
                  {["React.js", "React Native", "Material UI", "API Integration", "CI/CD", "Git"].map(s => (
                    <span key={s} className="text-xs font-medium text-neutral-400 bg-white/[0.04] border border-white/[0.06] px-3 py-1 rounded-lg">{s}</span>
                  ))}
                </div>
              </div>

              <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/[0.05]">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-3 gap-2">
                  <h3 className="text-xl font-bold text-white">Front-End Developer</h3>
                  <span className="text-sm font-medium text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full w-fit">JAN 2023 – JUL 2023</span>
                </div>
                <p className="text-indigo-300 font-medium mb-1">SONICAPEX ONLINE SERVICES (OPC) PVT LTD</p>
                <p className="text-neutral-500 text-sm mb-4">#99/1, At Street Cubbon Pet, Bangalore – 560002, Karnataka</p>
                <ul className="space-y-2 text-neutral-400 text-sm">
                  <li className="flex gap-2"><span className="text-emerald-400 mt-0.5">▸</span>Developed responsive web applications using React.js and React-Remix.</li>
                  <li className="flex gap-2"><span className="text-emerald-400 mt-0.5">▸</span>Implemented complex state management with Redux across multiple product modules.</li>
                  <li className="flex gap-2"><span className="text-emerald-400 mt-0.5">▸</span>Built reusable UI components with Material UI adhering to design system guidelines.</li>
                </ul>
                <div className="flex flex-wrap gap-2 mt-5">
                  {["React.js", "React-Remix", "Redux", "Material UI", "Git"].map(s => (
                    <span key={s} className="text-xs font-medium text-neutral-400 bg-white/[0.04] border border-white/[0.06] px-3 py-1 rounded-lg">{s}</span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400"><GraduationCap className="w-5 h-5" /></div>
              <h2 className="text-2xl font-bold text-white">Education</h2>
            </div>
            <div className="space-y-4">
              <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/[0.05] flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-white">M.Sc (Information Technology)</h3>
                  <p className="text-neutral-400 text-sm">Mangalayatan University, Aligarh</p>
                </div>
                <span className="text-sm font-medium text-purple-400 bg-purple-400/10 px-3 py-1 rounded-full w-fit">2022 – 2025</span>
              </div>
              <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/[0.05] flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-white">BCA (Bachelor of Computer Applications)</h3>
                  <p className="text-neutral-400 text-sm">Khwaja Moinuddin Chishti Language University, Lucknow</p>
                </div>
                <span className="text-sm font-medium text-purple-400 bg-purple-400/10 px-3 py-1 rounded-full w-fit">2019 – 2022</span>
              </div>
            </div>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400"><Code2 className="w-5 h-5" /></div>
              <h2 className="text-2xl font-bold text-white">Technical Skills</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: "Languages", items: ["HTML", "CSS", "JavaScript (ES6+)"] },
                { label: "Frameworks & Libraries", items: ["React.js", "React Native", "React-Remix", "Redux", "Bootstrap", "Material UI", "Chakra UI", "Node.js"] },
                { label: "Databases", items: ["MongoDB", "Firebase"] },
                { label: "Tools & Version Control", items: ["Git", "GitHub", "CI/CD Pipelines"] },
              ].map((cat) => (
                <div key={cat.label} className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05]">
                  <h3 className="text-sm font-semibold text-emerald-400 uppercase tracking-widest mb-4">{cat.label}</h3>
                  <div className="flex flex-wrap gap-2">
                    {cat.items.map(s => (
                      <span key={s} className="text-xs font-medium text-neutral-300 bg-white/[0.04] border border-white/[0.06] px-3 py-1 rounded-lg">{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
