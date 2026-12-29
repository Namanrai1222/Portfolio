'use client';

import { useState } from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { SOCIAL } from '@/lib/constants';
import { useAchievements } from './AchievementTracker';

export function ContactForm() {
  const [draftReady, setDraftReady] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `[Portfolio] ${data.get('subject')} from ${data.get('name')}`;
    const body = `Hi Naman,\n\n${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`;
    window.location.href = `${SOCIAL.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraftReady(true);
  }

  return (
    <form className="contact-form grid gap-4" onSubmit={handleSubmit} onChange={() => setDraftReady(false)}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label>Name<input name="name" autoComplete="name" required /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
      </div>
      <label>Subject
        <select name="subject">
          <option>General project enquiry</option>
          <option>Data science or ML internship</option>
          <option>Brand strategy consulting</option>
          <option>Freelance development</option>
        </select>
      </label>
      <label>Message<textarea name="message" rows={4} required /></label>
      <button type="submit" className="action primary"><Mail size={17} aria-hidden /> Open email draft</button>
      {draftReady && <p role="status" className="text-sm text-text2">Review and send the draft in your email app, or email {SOCIAL.email.slice(7)} directly.</p>}
    </form>
  );
}

export default function Contact() {
  const { unlock } = useAchievements();

  return (
    <section id="contact" className="section bg-surface">
      <div className="container-max grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2>Get in touch</h2>
          <p className="mt-5 max-w-sm text-lg text-text2">
            I’m open to internships and freelance projects, including remote work. I respond within 24 hours.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6">
            <a href={SOCIAL.email} className="project-link w-full" onClick={() => unlock('social_connect')}>
              <Mail size={18} aria-hidden /> {SOCIAL.email.slice(7)}
            </a>
            <a href={SOCIAL.linkedin} className="project-link" onClick={() => unlock('social_connect')}>
              <Linkedin size={18} aria-hidden /> LinkedIn
            </a>
            <a href={SOCIAL.github} className="project-link" onClick={() => unlock('social_connect')}>
              <Github size={18} aria-hidden /> GitHub
            </a>
          </div>
          <a className="project-link mt-8 text-text2" href="#hero">Back to top <ArrowUp size={16} aria-hidden /></a>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
