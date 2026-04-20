import { ArrowRight, ExternalLink, Code } from 'lucide-react';

export default function Contact() {
  return (
    <main className="pt-32 md:pt-40 pb-24 px-6 md:px-8 max-w-7xl mx-auto min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        {/* Hero & Info Section */}
        <div className="lg:col-span-5 flex flex-col gap-12">
          <div className="flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-variant text-on-surface-variant rounded-full text-xs font-medium self-start font-body">
              <span className="w-2 h-2 rounded-full bg-primary"></span>
              Currently accepting projects for Q4 2024
            </div>
            <h1 className="text-6xl md:text-7xl font-headline font-bold text-on-background tracking-tight leading-[1.1]">
              Let's collaborate.
            </h1>
            <p className="text-on-surface-variant text-lg max-w-md font-body leading-relaxed">
              Whether you're looking for a bespoke digital experience or a technical partner to
              realize your vision, I'm here to help curate the exceptional.
            </p>
          </div>
          <div className="flex flex-col gap-8">
            <div className="group cursor-pointer">
              <p className="text-xs uppercase tracking-widest text-on-surface-variant mb-2 font-body">
                Direct Inquiry
              </p>
              <a
                href="mailto:chisomsimeomfavour@gmail.com"
                className="text-2xl font-headline font-medium text-primary hover:text-primary-dim transition-colors"
              >
                chisomsimeomfavour@gmail.com
              </a>
            </div>
            <div className="flex flex-col gap-4">
              <p className="text-xs uppercase tracking-widest text-on-surface-variant font-body">
                Social Channels
              </p>
              <div className="flex gap-6">
                <a
                  href="https://linkedin.com/in/chisom28-dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-on-surface hover:text-primary transition-colors font-body"
                >
                  <ExternalLink size={20} />
                  <span className="font-medium">LinkedIn</span>
                </a>
                <a
                  href="https://github.com/chisom28-dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-on-surface hover:text-primary transition-colors font-body"
                >
                  <Code size={20} />
                  <span className="font-medium">GitHub</span>
                </a>
              </div>
            </div>
          </div>
          {/* Decorative Spatial Element */}
          <div className="hidden lg:block relative h-64 w-full bg-surface-container-low rounded-xl overflow-hidden mt-8">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent"></div>
            <img
              className="w-full h-full object-cover opacity-80 mix-blend-multiply object-top"
              alt="Chisomdev"
              src="/profile.jpg"
            />
          </div>
        </div>

        {/* Form Section */}
        <div className="lg:col-span-7 bg-surface-container-lowest p-8 md:p-12 rounded-xl border border-outline-variant/10 shadow-sm">
          <form className="flex flex-col gap-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="relative group">
                <label className="text-xs font-medium uppercase tracking-wider text-on-surface-variant block mb-2 font-body">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Chisomdev"
                  className="w-full bg-transparent border-0 border-b border-outline-variant/40 py-3 px-0 focus:ring-0 focus:border-primary transition-all placeholder:text-outline-variant/60 font-body text-on-surface outline-none"
                />
              </div>
              <div className="relative group">
                <label className="text-xs font-medium uppercase tracking-wider text-on-surface-variant block mb-2 font-body">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="chisomsimeomfavour@gmail.com"
                  className="w-full bg-transparent border-0 border-b border-outline-variant/40 py-3 px-0 focus:ring-0 focus:border-primary transition-all placeholder:text-outline-variant/60 font-body text-on-surface outline-none"
                />
              </div>
            </div>
            <div className="relative group">
              <label className="text-xs font-medium uppercase tracking-wider text-on-surface-variant block mb-2 font-body">
                Project Type
              </label>
              <select className="w-full bg-transparent border-0 border-b border-outline-variant/40 py-3 px-0 focus:ring-0 focus:border-primary transition-all text-on-surface font-body appearance-none outline-none">
                <option>UI/UX Design & Development</option>
                <option>Technical Strategy</option>
                <option>Custom Web Application</option>
                <option>Brand Identity System</option>
              </select>
              <div className="absolute right-0 bottom-4 pointer-events-none text-outline-variant">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </div>
            </div>
            <div className="relative group">
              <label className="text-xs font-medium uppercase tracking-wider text-on-surface-variant block mb-2 font-body">
                Project Message
              </label>
              <textarea
                rows={4}
                placeholder="Briefly describe your vision and timeline..."
                className="w-full bg-transparent border-0 border-b border-outline-variant/40 py-3 px-0 focus:ring-0 focus:border-primary transition-all placeholder:text-outline-variant/60 font-body text-on-surface resize-none outline-none"
              ></textarea>
            </div>
            <div className="pt-4">
              <button
                type="button"
                className="group relative inline-flex items-center gap-3 bg-gradient-to-br from-primary to-primary-dim text-on-primary px-10 py-5 rounded-lg font-headline font-bold text-lg hover:shadow-xl hover:shadow-primary/20 transition-all active:scale-95"
              >
                Send Message
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
