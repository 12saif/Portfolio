import type { Metadata } from "next";
import { Mail, Phone, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact | MD SAIF",
  description: "Get in touch with MD SAIF — Front-End Developer based in Indore, India.",
};

const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const WhatsappIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
  </svg>
);

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#050505] pt-28 pb-32">
      <div className="max-w-6xl mx-auto px-6 md:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left — Details */}
          <div>
            <span className="text-sm font-medium tracking-widest text-emerald-400 uppercase">Get in Touch</span>
            <h1 className="mt-3 text-5xl md:text-7xl font-black tracking-tight text-white mb-6 leading-none">
              Say hello<span className="text-emerald-400">.</span>
            </h1>
            <p className="text-xl text-neutral-400 font-light leading-relaxed mb-12">
              I'm currently open to new opportunities, collaborations, and freelance projects. Whatever you need, just reach out!
            </p>

            <div className="space-y-6 mb-12">
              <a href="mailto:mdsaif9170.0@gmail.com" className="flex items-center gap-4 group">
                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.06] text-neutral-400 group-hover:text-emerald-400 group-hover:border-emerald-500/30 transition-all duration-300">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-neutral-600 uppercase tracking-widest mb-1">Email</p>
                  <p className="text-white font-medium group-hover:text-emerald-400 transition-colors duration-300">mdsaif9170.0@gmail.com</p>
                </div>
              </a>
              <a href="tel:+919170613062" className="flex items-center gap-4 group">
                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.06] text-neutral-400 group-hover:text-emerald-400 group-hover:border-emerald-500/30 transition-all duration-300">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-neutral-600 uppercase tracking-widest mb-1">Phone / WhatsApp</p>
                  <p className="text-white font-medium group-hover:text-emerald-400 transition-colors duration-300">+91 9170613062</p>
                </div>
              </a>
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.06] text-neutral-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-neutral-600 uppercase tracking-widest mb-1">Location</p>
                  <p className="text-white font-medium">Lucknow, Uttar Pradesh, India <span className="text-neutral-500">· Remote</span></p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <a href="https://www.linkedin.com/in/mdsaif3/" target="_blank" rel="noreferrer" className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.06] text-neutral-400 hover:text-white hover:border-white/20 transition-all duration-300">
                <LinkedinIcon />
              </a>
              <a href="https://github.com/12saif" target="_blank" rel="noreferrer" className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.06] text-neutral-400 hover:text-white hover:border-white/20 transition-all duration-300">
                <GithubIcon />
              </a>
              <a href="https://wa.me/919170613062" target="_blank" rel="noreferrer" className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.06] text-neutral-400 hover:text-emerald-400 hover:border-emerald-500/30 transition-all duration-300">
                <WhatsappIcon />
              </a>
            </div>
          </div>

          {/* Right — Quick Actions */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-white mb-6">Quick reach-out</h2>
            <a
              href="https://wa.me/919170613062?text=Hi%20Saif!%20I%20saw%20your%20portfolio%20and%20wanted%20to%20reach%20out."
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between w-full p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:bg-emerald-500/10 hover:border-emerald-500/30 transition-all duration-500"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400"><WhatsappIcon /></div>
                <div>
                  <p className="font-semibold text-white">Chat on WhatsApp</p>
                  <p className="text-sm text-neutral-500">Fastest response, usually within an hour.</p>
                </div>
              </div>
              <span className="text-neutral-600 group-hover:text-emerald-400 transition-colors duration-300">→</span>
            </a>

            <a
              href="mailto:mdsaif9170.0@gmail.com?subject=Portfolio%20Inquiry"
              className="group flex items-center justify-between w-full p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] hover:border-white/[0.1] transition-all duration-500"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-white/[0.06] text-neutral-300"><Mail className="w-5 h-5" /></div>
                <div>
                  <p className="font-semibold text-white">Send an Email</p>
                  <p className="text-sm text-neutral-500">For detailed project inquiries and proposals.</p>
                </div>
              </div>
              <span className="text-neutral-600 group-hover:text-white transition-colors duration-300">→</span>
            </a>

            <a
              href="https://www.linkedin.com/in/mdsaif3/"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between w-full p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:bg-indigo-500/10 hover:border-indigo-500/30 transition-all duration-500"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400"><LinkedinIcon /></div>
                <div>
                  <p className="font-semibold text-white">Connect on LinkedIn</p>
                  <p className="text-sm text-neutral-500">Professional networking and opportunities.</p>
                </div>
              </div>
              <span className="text-neutral-600 group-hover:text-indigo-400 transition-colors duration-300">→</span>
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
