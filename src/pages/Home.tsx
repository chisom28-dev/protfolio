import { useState, useMemo } from 'react';
import { ArrowRight, MessageCircle, Send, Github, Linkedin, ExternalLink, Code2, Zap, Target, Sparkles, Layout, Monitor, Wrench, Terminal, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { projects } from '../data/projects';
// import projects from '../../public/Chisom.png'

export default function Home() {
  const [selectedTag, setSelectedTag] = useState('All');

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    projects.forEach(p => p.tags.forEach(t => tags.add(t)));
    return ['All', ...Array.from(tags)];
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedTag === 'All') return projects;
    return projects.filter(p => p.tags.includes(selectedTag));
  }, [selectedTag]);

  return (
    <main className="relative pt-24 md:pt-32 pb-24 px-6 overflow-hidden min-h-screen">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 right-0 -z-10 w-full h-full pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -mr-64 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary-container/20 rounded-full blur-[100px] -ml-40 -mb-40"></div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <section className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20 py-12 lg:py-24">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-[40%] flex flex-col items-start gap-8 shrink-0"
          >
            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl lg:text-[27px] font-bold tracking-tight text-on-surface font-headline italic opacity-80">
                I'm <span className="text-primary not-italic">Chisom</span>
              </h2>
              <h1 className="text-4xl md:text-6xl lg:text-[42px] leading-[1.1] font-bold tracking-tighter text-on-surface font-headline">
                Building <span className="text-primary">fast</span>, responsive, and <br className="hidden lg:block" /> <span className="text-primary italic">user‑focused</span> apps.
              </h1>
            </div>
            
            <p className="text-base md:text-lg lg:text-base text-on-surface-variant max-w-xl leading-relaxed font-body">
              A Frontend Developer specializing in <span className="text-on-surface font-semibold underline decoration-primary/30 underline-offset-4">React</span>, <span className="text-on-surface font-semibold underline decoration-primary/30 underline-offset-4">JavaScript</span>, and <span className="text-on-surface font-semibold underline decoration-primary/30 underline-offset-4">Tailwind CSS</span>. 
              Converting complex visions into high‑performance digital reality.
            </p>

            <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-4 mt-4">
              <a
                href="#projects"
                className="group w-full sm:w-auto px-6 py-3 rounded-xl bg-primary text-on-primary font-bold text-base shadow-lg shadow-primary/20 hover:shadow-primary/30 active:scale-95 transition-all text-center flex items-center justify-center gap-2"
              >
                View Projects
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
              </a>
              <Link
                to="/contact"
                className="w-full sm:w-auto px-6 py-3 rounded-xl border-2 border-outline-variant bg-white text-[#003043] font-bold text-base hover:bg-surface-variant hover:border-primary transition-all text-center flex items-center justify-center gap-2 backdrop-blur-sm"
              >
                Contact Me
                <Send size={16} className="opacity-70" />
              </Link>
            </div>

            <div className="flex items-center gap-6 mt-4">
              <a 
                href="https://github.com/chisom28-dev" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2 group"
                aria-label="GitHub"
              >
                <div className="p-2 rounded-full border border-outline-variant group-hover:border-primary group-hover:bg-primary/5 transition-all">
                  <Github size={20} />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all font-body">GitHub</span>
              </a>
              <a 
                href="https://linkedin.com/in/chisom28-dev" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2 group"
                aria-label="LinkedIn"
              >
                <div className="p-2 rounded-full border border-outline-variant group-hover:border-primary group-hover:bg-primary/5 transition-all">
                  <Linkedin size={20} />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all font-body">LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* Visual Element / Profile */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="flex-1 relative w-full lg:max-w-2xl aspect-square lg:aspect-[4/3]"
          >
            <div className="absolute inset-0 bg-primary/10 rounded-[3rem] rotate-6 scale-95 -z-10 blur-sm"></div>
            <div className="absolute inset-0 border-2 border-primary/20 rounded-[3rem] -rotate-3 -z-10 scale-105"></div>
            <div className="w-full h-full rounded-[3rem] overflow-hidden shadow-2xl shadow-primary/10 border-4 border-background bg-surface-container relative">
              <img
                className="w-full h-full object-cover transition-all duration-1000 object-top hover:scale-110"
                alt="Chisom - Frontend Developer"
                      src="/Chisom.png"
                
              />
              <div className="absolute bottom-10 left-10 right-10 p-6 bg-background/80 backdrop-blur-md rounded-3xl border border-outline-variant/30 hidden lg:block">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                    <Code2 size={20} />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-on-surface">Precision Frontend</div>
                    <div className="text-[0.65rem] text-on-surface-variant font-body">Crafted with React & Tailwind</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* About Section */}
        <section className="py-24 px-6 relative" id="about">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
              {/* Image & Key Strengths */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="flex-1 w-full max-w-md"
              >
                <div className="relative">
                  <div className="absolute -inset-4 bg-primary/5 rounded-[2.5rem] -rotate-2 -z-10"></div>
                  <div className="w-full aspect-[4/5] rounded-[2rem] overflow-hidden border-2 border-outline-variant/30 shadow-xl">
                    <img
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                      alt="Chisom - Frontend Developer"
                      src="/Chisom.png"
                      loading="lazy"
                    />
                  </div>
                  
                  {/* Strength Badges */}
                  <div className="absolute -right-8 top-12 flex flex-col gap-3" style={{ width: '146.017px', height: '184px' }}>
                    <div className="bg-surface-container-highest/80 backdrop-blur-md p-4 rounded-2xl border border-outline-variant/50 shadow-lg flex items-center gap-3">
                      <div className="text-primary"><Code2 size={24} /></div>
                      <div className="font-headline font-bold text-xs uppercase tracking-wider">Clean Code</div>
                    </div>
                    <div className="bg-surface-container-highest/80 backdrop-blur-md p-4 rounded-2xl border border-outline-variant/50 shadow-lg flex items-center gap-3 translate-x-4">
                      <div className="text-primary"><Layout size={24} /></div>
                      <div className="font-headline font-bold text-xs uppercase tracking-wider">Responsive</div>
                    </div>
                    <div className="bg-surface-container-highest/80 backdrop-blur-md p-4 rounded-2xl border border-outline-variant/50 shadow-lg flex items-center gap-3 translate-x-8">
                      <div className="text-primary"><Target size={24} /></div>
                      <div className="font-headline font-bold text-xs uppercase tracking-wider">UX Focused</div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Text Content */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="flex-1 flex flex-col gap-10"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3 text-primary font-bold tracking-widest uppercase text-[0.7rem] font-body">
                    <span className="w-10 h-[2px] bg-primary"></span>
                    My Story
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold tracking-tight font-headline text-on-surface">
                    Bridging the gap between <span className="text-primary">design</span> and <span className="text-primary">engineering</span>.
                  </h2>
                </div>

                <div className="flex flex-col gap-8 text-on-surface-variant font-body leading-relaxed">
                  <p className="text-lg">
                    I'm a frontend developer driven by the pursuit of perfection in the digital space. 
                    My work is centered around creating seamless, high-performance web applications 
                    that solve real problems and provide delightful user experiences.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-2 text-on-surface font-bold font-headline">
                        <Zap size={20} className="text-primary" />
                        Specialization
                      </div>
                      <p className="text-sm">
                        Deep expertise in React ecosystem, building scalable components, and crafting custom UI systems with Tailwind CSS.
                      </p>
                    </div>
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-2 text-on-surface font-bold font-headline">
                        <Sparkles size={20} className="text-primary" />
                        Current Focus
                      </div>
                      <p className="text-sm">
                        Currently deep-diving into performance optimization, accessibility standards, and advanced animation techniques.
                      </p>
                    </div>
                  </div>

                  <div className="p-6 bg-surface-container-high rounded-2xl border border-outline-variant/30">
                    <div className="font-bold text-on-surface mb-2 font-headline">The Philosophy</div>
                    <p className="text-sm italic">
                      "Great design is invisible—it just works. I believe the best code is the simplest that accomplishes the goal with maximum efficiency."
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="py-24 px-6 bg-surface-container-low -mx-12" id="skills">
          <div className="max-w-7xl mx-auto flex flex-col gap-12">
            <div className="flex flex-col gap-4 text-center items-center">
              <div className="flex items-center gap-3 text-primary font-bold tracking-widest uppercase text-[0.7rem] font-body">
                <span className="w-10 h-[2px] bg-primary"></span>
                Expertise
                <span className="w-10 h-[2px] bg-primary"></span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight font-headline text-on-surface">
                My technical <span className="text-primary italic">toolkit.</span>
              </h2>
              <p className="text-on-surface-variant max-w-xl font-body">
                A comprehensive collection of technologies and tools I use to bring modern web applications to life.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Frontend Development */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-surface-container-lowest p-8 rounded-[2rem] border border-outline-variant/30 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 rounded-2xl bg-primary/10 text-primary">
                    <Monitor size={32} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold font-headline text-on-surface">Frontend Development</h3>
                    <p className="text-sm text-on-surface-variant font-body">Core web technologies & frameworks</p>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-3">
                  {[
                    { name: 'React', level: '95%' },
                    { name: 'JavaScript', level: '90%' },
                    { name: 'TypeScript', level: '85%' },
                    { name: 'HTML5', level: '95%' },
                    { name: 'CSS3', level: '90%' },
                    { name: 'Tailwind CSS', level: '95%' }
                  ].map((skill) => (
                    <div 
                      key={skill.name}
                      className="group relative flex flex-col gap-2 p-4 bg-surface-container rounded-2xl border border-transparent hover:border-primary/30 transition-all flex-1 min-w-[120px]"
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-on-surface font-body not-italic">{skill.name}</span>
                        <span className="text-[0.6rem] font-black text-primary/60 opacity-0 group-hover:opacity-100 transition-opacity">{skill.level}</span>
                      </div>
                      <div className="h-1 w-full bg-outline-variant/20 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: skill.level }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.5 }}
                          className="h-full bg-primary"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Tools & Environment */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-surface-container-lowest p-8 rounded-[2rem] border border-outline-variant/30 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 rounded-2xl bg-primary/10 text-primary">
                    <Wrench size={32} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold font-headline text-on-surface">Tools & Ecosystem</h3>
                    <p className="text-sm text-on-surface-variant font-body">Development & design workflow</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    { name: 'Git', desc: 'Version Control', icon: <Terminal size={18} /> },
                    { name: 'Firebase', desc: 'Backend as a Service', icon: <Cpu size={18} /> },
                    { name: 'Figma', desc: 'Interface Design', icon: <Layout size={18} /> },
                    { name: 'Vite', desc: 'Build Tooling', icon: <Zap size={18} /> }
                  ].map((item) => (
                    <div key={item.name} className="flex items-start gap-4 p-4 rounded-2xl bg-surface-container border border-transparent hover:border-primary/20 transition-all">
                      <div className="mt-1 text-primary/70">{item.icon}</div>
                      <div>
                        <div className="font-bold text-on-surface text-sm not-italic">{item.name}</div>
                        <div className="text-[0.65rem] text-on-surface-variant uppercase tracking-tighter opacity-70">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section className="bg-surface-container-low py-20 px-6 -mx-12 mb-24" id="projects">
          <div className="max-w-7xl mx-auto flex flex-col gap-12">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <h2 className="text-4xl font-bold tracking-tight font-headline text-on-surface">Curated Works</h2>
                <p className="text-on-surface-variant text-sm tracking-wide font-body">
                  SELECTED EXHIBITIONS (2022—2024)
                </p>
              </div>
              
              {/* Filter Buttons */}
              <div className="flex flex-wrap gap-3">
                {allTags.map(tag => (
                  <button
                    key={tag}
                    onClick={() => setSelectedTag(tag)}
                    className={`px-5 py-2 rounded-full text-sm font-bold font-body transition-all duration-300 ${
                      selectedTag === tag
                        ? 'bg-primary text-on-primary shadow-md'
                        : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="group flex flex-col gap-5 transition-all duration-500 hover:-translate-y-2"
                >
                  <div className="relative bg-surface-container-lowest rounded-[1.5rem] overflow-hidden transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-primary/10 border border-outline-variant/10 aspect-[4/3]">
                    {project.featured && (
                      <div className="absolute top-6 left-6 z-20 bg-primary/90 text-on-primary px-4 py-1.5 rounded-full text-[0.6rem] font-black uppercase tracking-[0.2em] backdrop-blur-md border border-on-primary/10 shadow-lg pointer-events-none">
                        Featured Exhibit
                      </div>
                    )}
                    
                    <Link
                      to={`/project/${project.id}`}
                      className="block w-full h-full"
                    >
                      <img
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[0.3] group-hover:grayscale-0"
                        alt={project.title}
                        src={project.coverImage}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </Link>

                    {/* Actions Overlay - Separated from Link to prevent nested <a> tags */}
                    <div className="absolute inset-0 flex items-end p-8 pointer-events-none z-10">
                      <div className="flex gap-4 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 opacity-0 group-hover:opacity-100 pointer-events-auto">
                        <a 
                          href={project.liveLink} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="p-3 rounded-full bg-primary text-on-primary hover:bg-primary-dim transition-colors shadow-xl"
                          aria-label="View Live Project"
                        >
                          <ExternalLink size={20} />
                        </a>
                        <a 
                          href={project.githubLink} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="p-3 rounded-full bg-surface-container text-on-surface hover:bg-surface-variant transition-colors shadow-xl border border-outline-variant/50"
                          aria-label="View GitHub Repository"
                        >
                          <Github size={20} />
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-4 px-2">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="bg-surface-variant/50 text-on-surface-variant px-4 py-1 rounded-full text-[0.65rem] font-bold uppercase tracking-wider font-body border border-outline-variant/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex justify-between items-start gap-4">
                      <div className="space-y-2">
                        <h3 className="text-2xl font-bold font-headline text-on-surface leading-none">
                          {project.title}
                        </h3>
                        <p className="text-on-surface-variant text-base leading-relaxed font-body max-w-xl">
                          {project.shortDescription}
                        </p>
                      </div>
                      <Link
                        to={`/project/${project.id}`}
                        className="p-4 rounded-full border border-outline-variant text-primary hover:bg-primary hover:text-on-primary transition-all duration-300 shrink-0"
                      >
                        <ArrowRight size={24} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* See More Button */}
            <div className="flex justify-center mt-16">
              <motion.a
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                href="https://github.com/chisom28-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 px-10 py-5 rounded-2xl bg-surface border-2 border-outline-variant hover:border-primary hover:bg-primary/5 transition-all text-on-surface font-bold text-lg shadow-sm"
              >
                See More on GitHub
                <Github className="group-hover:scale-110 transition-transform text-primary" size={24} />
              </motion.a>
            </div>
          </div>
        </section>

        {/* CTA / Contact Section */}
        <section className="bg-on-surface text-surface py-20 px-8 md:px-16 rounded-3xl overflow-hidden mb-24" id="contact">
          <div className="flex flex-col md:flex-row gap-10 justify-between items-center">
            <div className="space-y-4 max-w-xl">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tighter leading-tight font-headline text-surface">
                Ready to curate your next vision?
              </h2>
              <p className="text-surface-variant/70 text-lg font-body">
                Currently accepting commissions for Q3 2024.
              </p>
            </div>
            <div className="flex flex-col gap-4 w-full md:w-auto shrink-0">
              <Link
                to="/contact"
                className="bg-primary text-on-primary px-10 py-5 rounded-lg font-bold text-xl flex justify-center items-center gap-3 hover:bg-primary-dim transition-colors"
              >
                Get in Touch
                <Send size={24} />
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* FAB (Mobile only) */}
      <div className="fixed bottom-6 right-6 md:hidden z-40">
        <Link
          to="/contact"
          className="bg-primary text-on-primary w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all active:scale-90"
        >
          <MessageCircle size={24} />
        </Link>
      </div>
    </main>
  );
}
