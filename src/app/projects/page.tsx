import type { Metadata } from "next";
import { ArrowUpRight, Star, GitFork, Building2, Lock } from "lucide-react";
import contributions from "@/data/contributions.json";

export const metadata: Metadata = {
  title: "Projects | MD SAIF",
  description: "A showcase of web and mobile projects built by MD SAIF.",
};

// Revalidate this page every hour so new GitHub projects appear automatically
export const revalidate = 3600;

interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  private: boolean;
  owner: {
    login: string;
  };
}

interface ContribProject {
  name: string;
  fullName: string;
  description: string;
  language: string;
  isPrivate: boolean;
  link: string;
  tags: string[];
}

export default async function ProjectsPage() {
  // ── 1. Fetch personal repos from GitHub dynamically ──
  let personalRepos: GitHubRepo[] = [];

  try {
    const headers: HeadersInit = {};
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const res = await fetch(
      "https://api.github.com/users/12saif/repos?sort=updated&per_page=1000",
      { headers, next: { revalidate: 3600 } }
    );

    if (res.ok) {
      const data = await res.json();
      personalRepos = data.filter(
        (repo: GitHubRepo) => !repo.fork && repo.name !== "12saif"
      );
    }
  } catch (error) {
    console.error("Failed to fetch GitHub repos:", error);
  }

  // ── 2. Load organization contribution projects from config ──
  const orgProjects: ContribProject[] = contributions;

  return (
    <main className="min-h-screen bg-[#050505] pt-28 pb-32">
      <div className="w-full max-w-[2000px] mx-auto px-6 md:px-12 lg:px-24">
        {/* Page Header */}
        <div className="mb-16">
          <span className="text-sm font-medium tracking-widest text-emerald-400 uppercase">
            Work
          </span>
          <h1 className="mt-3 text-5xl md:text-7xl font-black tracking-tight text-white mb-6">
            Selected Projects
          </h1>
          <p className="text-xl text-neutral-400 font-light max-w-2xl leading-relaxed">
            A complete showcase of my organizational contributions and
            open-source personal projects.
          </p>
        </div>

        {/* ═══ Organizational Contribution Projects ═══ */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400">
              <Building2 className="w-5 h-5" />
            </div>
            <h2 className="text-3xl font-bold text-white">
              Organizational Contribution Projects
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
            {orgProjects.map((project) => {
              const hasLink = project.link && project.link.length > 0;
              const formattedName = project.name
                .replace(/[-_]/g, " ")
                .replace(/\b\w/g, (c) => c.toUpperCase());

              return (
                <a
                  key={project.fullName}
                  href={hasLink ? project.link : undefined}
                  target={hasLink ? "_blank" : undefined}
                  rel={hasLink ? "noreferrer" : undefined}
                  className={`group relative flex flex-col justify-between p-8 md:p-10 rounded-3xl bg-white/[0.03] border border-white/[0.05] backdrop-blur-xl overflow-hidden hover:bg-white/[0.06] transition-all duration-500 ${
                    hasLink ? "cursor-pointer" : "cursor-default"
                  }`}
                >
                  {/* Hover glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Top row */}
                  <div className="relative z-10 flex justify-between items-start mb-6">
                    <div className="flex gap-3 items-center">
                      {project.isPrivate && (
                        <span className="flex items-center gap-1.5 text-xs font-bold tracking-widest text-amber-400 bg-amber-400/10 px-3 py-1.5 rounded-full uppercase">
                          <Lock className="w-3 h-3" /> Private
                        </span>
                      )}
                    </div>
                    {hasLink && (
                      <div className="p-2.5 rounded-full bg-white/[0.05] group-hover:bg-emerald-500/20 transition-all duration-300">
                        <ArrowUpRight className="w-4 h-4 text-white group-hover:text-emerald-400" />
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="relative z-10 flex-1 flex flex-col justify-end">
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors duration-300">
                      {formattedName}
                    </h3>
                    <span className="text-xs font-mono text-neutral-500 mb-4">
                      {project.fullName}
                    </span>
                    <p className="text-neutral-400 font-light leading-relaxed mb-6">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-auto">
                      {project.language && (
                        <span className="text-xs font-medium text-emerald-400 bg-emerald-400/[0.08] border border-emerald-400/[0.12] px-3 py-1 rounded-lg">
                          {project.language}
                        </span>
                      )}
                      {project.tags.map((t) => (
                        <span
                          key={t}
                          className="text-xs font-medium text-neutral-400 bg-white/[0.04] border border-white/[0.06] px-3 py-1 rounded-lg"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        {/* ═══ Personal GitHub Repositories ═══ */}
        {personalRepos.length > 0 && (
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400">
                <GitFork className="w-5 h-5" />
              </div>
              <h2 className="text-3xl font-bold text-white">
                Personal GitHub Repositories
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
              {personalRepos.map((project) => {
                const link = project.homepage || project.html_url;
                const formattedName = project.name
                  .replace(/[-_]/g, " ")
                  .replace(/\b\w/g, (c) => c.toUpperCase());

                const techTags: string[] = [];
                if (project.language) techTags.push(project.language);
                if (project.topics?.length > 0)
                  techTags.push(...project.topics);

                return (
                  <a
                    key={project.id}
                    href={link}
                    target="_blank"
                    rel="noreferrer"
                    className="group relative flex flex-col justify-between p-8 md:p-10 rounded-3xl bg-white/[0.03] border border-white/[0.05] backdrop-blur-xl overflow-hidden hover:bg-white/[0.05] transition-all duration-500 cursor-pointer"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="relative z-10 flex justify-between items-start mb-6">
                      <div className="flex gap-3 items-center flex-wrap">
                        {project.private ? (
                          <span className="flex items-center gap-1.5 text-xs font-bold tracking-widest text-amber-400 bg-amber-400/10 px-3 py-1.5 rounded-full uppercase">
                            <Lock className="w-3 h-3" /> Private
                          </span>
                        ) : (
                          <span className="flex items-center gap-1.5 text-xs font-bold tracking-widest text-emerald-400 bg-emerald-400/10 px-3 py-1.5 rounded-full uppercase">
                            Public
                          </span>
                        )}
                        {project.stargazers_count > 0 && (
                          <span className="flex items-center gap-1.5 text-xs font-medium text-indigo-400 bg-indigo-400/10 px-3 py-1.5 rounded-full">
                            <Star className="w-3.5 h-3.5" />{" "}
                            {project.stargazers_count}
                          </span>
                        )}
                        {project.forks_count > 0 && (
                          <span className="flex items-center gap-1.5 text-xs font-medium text-neutral-400 bg-white/[0.05] px-3 py-1.5 rounded-full">
                            <GitFork className="w-3.5 h-3.5" />{" "}
                            {project.forks_count}
                          </span>
                        )}
                      </div>

                      <div className="p-2.5 rounded-full bg-white/[0.05] group-hover:bg-indigo-500/20 transition-all duration-300">
                        <ArrowUpRight className="w-4 h-4 text-white group-hover:text-indigo-400" />
                      </div>
                    </div>

                    <div className="relative z-10 flex-1 flex flex-col justify-end">
                      <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors duration-300">
                        {formattedName}
                      </h3>
                      <span className="text-xs font-mono text-neutral-500 mb-4">
                        {project.full_name}
                      </span>
                      <p className="text-neutral-400 font-light leading-relaxed mb-6 line-clamp-3">
                        {project.description || "No description provided."}
                      </p>

                      {techTags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-auto">
                          {techTags.map((t) => (
                            <span
                              key={t}
                              className="text-xs font-medium text-neutral-400 bg-white/[0.04] border border-white/[0.06] px-3 py-1 rounded-lg"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        )}

        {personalRepos.length === 0 && orgProjects.length === 0 && (
          <div className="text-center py-20">
            <p className="text-neutral-500 text-lg">
              No repositories found or GitHub API rate limit reached.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
