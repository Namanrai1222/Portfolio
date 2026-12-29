'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS, FILTER_TABS } from '@/lib/constants';
import type { Project } from '@/lib/types';

function ProjectDetails({ project }: { project: Project }) {
  return (
    <>
      <div>
        <h3 className="font-syne font-bold text-2xl md:text-3xl">{project.title}</h3>
        <p className="mt-1.5 text-sm text-accent">{project.tags.join(', ')}</p>
      </div>
      <p className="text-text2 leading-relaxed">{project.description}</p>
      <div className="flex items-center gap-6">
        {project.live && (
          <a href={project.live} target="_blank" rel="noopener noreferrer"
            aria-label={`Live demo of ${project.title}`} className="project-link">
            Live demo <ArrowUpRight size={17} aria-hidden />
          </a>
        )}
        {project.github ? (
          <a href={project.github} target="_blank" rel="noopener noreferrer"
            aria-label={`${project.title} on GitHub`} className="project-link">
            <Github size={17} aria-hidden /> GitHub
          </a>
        ) : (
          <a href="#experience" className="project-link">View experience</a>
        )}
      </div>
    </>
  );
}

export default function Work() {
  const [filter, setFilter] = useState<string>('all');
  const filtered = PROJECTS.filter(project => filter === 'all' || project.category === filter);
  const featured = filtered.filter((project): project is Project & { preview: string; live: string } => Boolean(project.preview && project.live));
  const others = filtered.filter(project => !project.preview);

  return (
    <section id="work" className="section">
      <div className="container-max">
        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <h2>Selected projects</h2>
          <div className="flex flex-wrap gap-x-1 text-sm" role="group" aria-label="Project filters">
            {FILTER_TABS.map(tab => (
              <button key={tab.value} onClick={() => setFilter(tab.value)}
                aria-pressed={filter === tab.value}
                className="filter-button h-11 text-text2 hover:text-text1 aria-pressed:text-accent">
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        <div key={filter} className="project-results" aria-live="polite">
          {featured.length > 0 && (
            <div className={featured.length === 1 ? 'single-preview' : 'grid gap-10 md:grid-cols-2'}>
              {featured.map(project => (
                <article key={project.id} className="featured">
                  <a href={project.live} target="_blank" rel="noopener noreferrer"
                    className="preview" aria-label={`Open ${project.title}`}>
                    <Image src={project.preview} width={1280} height={800}
                      sizes="(max-width: 767px) 100vw, 550px" alt="" />
                  </a>
                  <ProjectDetails project={project} />
                </article>
              ))}
            </div>
          )}
          {others.map(project => (
            <article className="project-row" key={project.id}>
              <ProjectDetails project={project} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
