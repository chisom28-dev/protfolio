import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Code2, Github } from 'lucide-react';
import { projects } from '../data/projects';
import { useEffect } from 'react';

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const project = projects.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="pt-24 md:pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-screen">
      <Link
        to="/#projects"
        className="inline-flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors mb-8 font-body font-medium"
      >
        <ArrowLeft size={20} />
        Back to Projects
      </Link>

      <div className="flex flex-col gap-12 lg:gap-20">
        {/* Header Section */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap gap-2 mb-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="bg-surface-variant text-on-surface-variant px-4 py-1 rounded-full text-xs font-medium font-body"
              >
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight font-headline text-on-surface">
            {project.title}
          </h1>
          <p className="text-xl md:text-2xl text-on-surface-variant max-w-3xl leading-relaxed font-body">
            {project.shortDescription}
          </p>
          <div className="flex flex-wrap gap-4 mt-4">
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-on-primary px-6 py-3 rounded-xl font-bold hover:bg-primary-dim transition-all active:scale-95 shadow-lg shadow-primary/20"
            >
              <ExternalLink size={20} />
              Live Demo
            </a>
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-outline-variant bg-surface text-on-surface px-6 py-3 rounded-xl font-bold hover:bg-surface-variant hover:border-primary transition-all active:scale-95"
            >
              <Github size={20} />
              GitHub Repository
            </a>
          </div>
        </div>

        {/* Main Image */}
        <div className="w-full aspect-video rounded-2xl overflow-hidden bg-surface-container-low border border-outline-variant/20">
          <img
            src={project.coverImage}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Details Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-24">
          <div className="lg:col-span-2 flex flex-col gap-8">
            <h2 className="text-3xl font-bold font-headline text-on-surface">Project Overview</h2>
            <div className="prose prose-lg dark:prose-invert max-w-none font-body text-on-surface-variant leading-relaxed">
              <p>{project.fullDescription}</p>
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <div className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/20">
              <h3 className="text-xl font-bold font-headline text-on-surface mb-6 flex items-center gap-2">
                <Code2 className="text-primary" size={24} />
                Technologies
              </h3>
              <ul className="flex flex-col gap-4">
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="flex items-center gap-3 text-on-surface-variant font-body"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/50"></span>
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Image Gallery */}
        {project.gallery && project.gallery.length > 0 && (
          <div className="flex flex-col gap-8 mt-8">
            <h2 className="text-3xl font-bold font-headline text-on-surface">Gallery</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.gallery.map((image, index) => (
                <div
                  key={index}
                  className={`rounded-2xl overflow-hidden bg-surface-container-low border border-outline-variant/20 ${
                    index === 0 ? 'md:col-span-2 aspect-video' : 'aspect-[4/3]'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${project.title} gallery image ${index + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
