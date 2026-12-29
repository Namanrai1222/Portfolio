import { ArrowUpRight } from 'lucide-react';
import { EXPERIENCE, SOCIAL } from '@/lib/constants';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container-max">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <h2>Experience</h2>
          <a className="project-link text-text2" href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer">
            View LinkedIn <ArrowUpRight size={17} aria-hidden />
          </a>
        </div>
        {EXPERIENCE.map(job => (
          <article key={job.company} className="job grid gap-3 py-7 border-t border-border md:grid-cols-[26%_1fr]">
            <p className="md:pt-1 text-sm text-text2">{job.period}</p>
            <div>
              <h3 className="font-syne text-2xl font-bold md:text-3xl">{job.company}</h3>
              <p className="mt-1.5 text-lg text-accent">{job.role}</p>
              <div className="flex flex-wrap items-center gap-x-5 text-sm text-text2">
                <p>{job.location}</p>
                {job.website && (
                  <a className="project-link" href={job.website} target="_blank" rel="noopener noreferrer">
                    {new URL(job.website).hostname} <ArrowUpRight size={16} aria-hidden />
                  </a>
                )}
              </div>
              {job.bullets.length > 0 && (
                <ul className="mt-4 max-w-2xl list-disc pl-5 space-y-2 text-text2 marker:text-accent">
                  {job.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}
                </ul>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
