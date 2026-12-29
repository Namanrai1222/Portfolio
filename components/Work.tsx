import Image from 'next/image';
import { ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS } from '@/lib/constants';

export default function Work() {
  return (
    <section id="work" className="section">
      <div className="container-max">
        <h2 className="mb-8">Selected projects</h2>
        {PROJECTS.map(project => (
          <article key={project.id} className="project-row">
            <div>
              <h3 className="font-syne font-bold text-2xl md:text-3xl">{project.title}</h3>
              <p className="mt-1.5 text-sm text-accent">{project.tags.join(', ')}</p>
            </div>
            <p className="text-text2 leading-relaxed">{project.description}</p>
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer"
                aria-label={`Play ${project.title}`} className="project-link flex-col items-start">
                {project.preview && (
                  <Image src={project.preview} width={1280} height={800} sizes="(min-width: 768px) 140px, 320px"
                    className="w-full max-w-xs rounded-lg" alt="" />
                )}
                <span className="inline-flex items-center gap-2">Play game <ArrowUpRight size={17} aria-hidden /></span>
              </a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer"
                aria-label={`${project.title} on GitHub`} className="project-link">
                <Github size={17} aria-hidden /> GitHub
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
