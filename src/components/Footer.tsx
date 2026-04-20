import { Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-16 px-6 border-t border-outline-variant/10 bg-background transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-8">
        <div className="text-2xl font-bold text-on-surface font-headline tracking-tighter">
          Chisom<span className="text-primary">.</span>
        </div>

        <div className="flex items-center gap-8">
          <a
            href="https://github.com/chisom28-dev"
            target="_blank"
            rel="noopener noreferrer"
            className="text-on-surface-variant hover:text-primary transition-colors p-2 rounded-full hover:bg-primary/5"
            aria-label="GitHub"
          >
            <Github size={20} />
          </a>
          <a
            href="https://linkedin.com/in/chisom28-dev"
            target="_blank"
            rel="noopener noreferrer"
            className="text-on-surface-variant hover:text-primary transition-colors p-2 rounded-full hover:bg-primary/5"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="mailto:chisomssimeomfavour@gmail.com"
            className="text-on-surface-variant hover:text-primary transition-colors p-2 rounded-full hover:bg-primary/5"
            aria-label="Email"
          >
            <Mail size={20} />
          </a>
        </div>

        <div className="text-sm font-body text-on-surface-variant/60 tracking-wide text-center">
          &copy; {currentYear} Chisom. Built with purpose & performance.
        </div>
      </div>
    </footer>
  );
}
