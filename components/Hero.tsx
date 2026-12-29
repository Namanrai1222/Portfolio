'use client';

import { useState } from 'react';
import { motion, useReducedMotion, useSpring } from 'framer-motion';
import Image from 'next/image';
import { ArrowDown, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { SOCIAL } from '@/lib/constants';
import { useAchievements } from './AchievementTracker';

const links = [
  { href: SOCIAL.github, icon: Github, label: 'GitHub' },
  { href: SOCIAL.linkedin, icon: Linkedin, label: 'LinkedIn' },
  { href: SOCIAL.email, icon: Mail, label: 'Email' },
];

export default function Hero() {
  const { unlock } = useAchievements();
  const [color, setColor] = useState(false);
  const reducedMotion = useReducedMotion();
  const waveX = useSpring(0, { stiffness: 130, damping: 24 });
  const waveY = useSpring(0, { stiffness: 130, damping: 24 });

  function followPointer(event: React.PointerEvent<HTMLElement>) {
    if (reducedMotion || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    waveX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 72);
    waveY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 56);
  }

  return (
    <section id="hero" aria-labelledby="name" className="overflow-clip"
      onPointerMove={followPointer}
      onPointerLeave={() => {
        waveX.set(0);
        waveY.set(0);
      }}>
      <div className="container-max hero-layout">
        <div className="relative z-10">
          <h1 id="name" className="font-syne font-bold">Naman Rai</h1>
          <p className="hero-role text-accent">Data Scientist &amp; Brand Strategist</p>
          <p className="mt-5 max-w-[29rem] text-text2 leading-relaxed md:text-lg">
            I build tools that show which words influence a news classifier’s predictions.
            At Indevaa Studio, I automate lead research and plan social campaigns.
          </p>
          <div className="mt-8 flex gap-3">
            <a className="action primary" href="#work">
              View projects <ArrowDown size={17} aria-hidden />
            </a>
            <a className="action" href={SOCIAL.resume} download="Naman_Rai_CV.pdf"
              onClick={() => unlock('cv_downloaded')}>
              <Download size={17} aria-hidden /> Download CV
            </a>
          </div>
          <div className="mt-6 -ml-3 flex items-center text-text2">
            {links.map(({ href, icon: Icon, label }) => (
              <a key={label} href={href} aria-label={label}
                target={label === 'Email' ? undefined : '_blank'} rel="noopener noreferrer"
                onClick={() => unlock('social_connect')}
                className="grid size-11 place-items-center hover:text-accent">
                <Icon size={20} strokeWidth={1.7} aria-hidden />
              </a>
            ))}
            <span className="ml-2 flex items-center gap-1.5 border-l border-border pl-4 text-sm">
              <MapPin size={15} aria-hidden /> Greater Noida, India
            </span>
          </div>
        </div>
        <div className="portrait">
          <motion.svg style={{ x: waveX, y: waveY }} viewBox="0 0 800 600" fill="none" stroke="currentColor" aria-hidden="true">
            {Array.from({ length: 32 }, (_, i) => (
              <path key={i} d={`M 0 ${500 + i * 3} C 230 ${515 - i * 9}, 120 ${130 + i * 15}, 365 300 S 640 ${70 + i * 11}, 800 ${55 + i * 4}`} />
            ))}
          </motion.svg>
          <button className="block w-full rounded-2xl" aria-pressed={color}
            aria-label="Show portrait in color" onClick={() => setColor(!color)}>
            <Image src="/naman.jpg" width={800} height={800} priority
              sizes="(max-width: 767px) 180px, (max-width: 1100px) 35vw, 384px"
              alt="Naman Rai working on his laptop" />
          </button>
          <p className="availability flex items-center gap-2 text-sm text-text2">
            <span className="size-2 rounded-full bg-accent2" aria-hidden />
            Open to internships
          </p>
        </div>
      </div>
    </section>
  );
}
