import type { Metadata } from "next";
import { Clock, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog | MD SAIF",
  description: "Thoughts, tutorials, and insights on front-end development by MD SAIF.",
};

const posts = [
  {
    title: "Building a Scrollytelling Portfolio with Next.js & Framer Motion",
    excerpt: "How I architected a cinematic scroll-linked animation using HTML5 Canvas, useScroll, and 80 image frames — without a single <video> tag.",
    category: "Next.js",
    readTime: "8 min read",
    date: "June 2025",
    href: "#",
  },
  {
    title: "React Native vs Flutter: My Honest Take After 2 Years of Production",
    excerpt: "I've shipped apps on both. Here's a candid breakdown of performance, DX, ecosystem, and which one I'd choose for different projects.",
    category: "React Native",
    readTime: "6 min read",
    date: "May 2025",
    href: "#",
  },
  {
    title: "DICOM & OHIF Viewer Integration in a React Web App",
    excerpt: "A step-by-step guide to embedding the OHIF Viewer into a React dashboard for viewing medical imaging data like MRIs and X-rays.",
    category: "Healthcare Tech",
    readTime: "10 min read",
    date: "April 2025",
    href: "#",
  },
  {
    title: "State Management in 2025: Redux vs Zustand vs React Context",
    excerpt: "After using Redux for 2+ years in large-scale apps, here's when I'd still choose it — and when I wouldn't.",
    category: "React.js",
    readTime: "7 min read",
    date: "March 2025",
    href: "#",
  },
  {
    title: "Designing Beautiful Dark UIs: My Approach & Principles",
    excerpt: "Dark mode isn't just inverted colors. I walk through the color theory, contrast, layering, and Tailwind patterns I use for premium dark interfaces.",
    category: "UI/UX",
    readTime: "5 min read",
    date: "February 2025",
    href: "#",
  },
];

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-[#050505] pt-28 pb-32">
      <div className="w-full max-w-[2000px] mx-auto px-6 md:px-12 lg:px-24">
        <div className="mb-16">
          <span className="text-sm font-medium tracking-widest text-emerald-400 uppercase">Writing</span>
          <h1 className="mt-3 text-5xl md:text-7xl font-black tracking-tight text-white mb-6">Blog</h1>
          <p className="text-xl text-neutral-400 font-light max-w-xl leading-relaxed">
            Thoughts, tutorials, and insights on front-end development, React Native, and building great products.
          </p>
        </div>

        <div className="space-y-6">
          {posts.map((post, i) => (
            <a
              key={i}
              href={post.href}
              className="group flex flex-col md:flex-row gap-6 p-8 rounded-3xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] hover:border-white/[0.08] transition-all duration-500 cursor-pointer"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-semibold text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full">{post.category}</span>
                  <span className="flex items-center gap-1.5 text-xs text-neutral-500">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </span>
                  <span className="text-xs text-neutral-600">{post.date}</span>
                </div>
                <h2 className="text-xl font-bold text-white mb-3 group-hover:text-emerald-300 transition-colors duration-300 leading-snug">
                  {post.title}
                </h2>
                <p className="text-neutral-400 font-light leading-relaxed text-sm">{post.excerpt}</p>
              </div>
              <div className="flex md:items-start justify-end">
                <div className="p-3 rounded-full bg-white/[0.04] group-hover:bg-emerald-500/20 group-hover:text-emerald-400 transition-all duration-300 text-neutral-500">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
