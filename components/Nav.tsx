'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '@/lib/constants';

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = document.querySelectorAll('main > section');
    let observer: IntersectionObserver;
    function observeSections() {
      observer?.disconnect();
      const offset = Math.round(window.innerHeight * 0.32);
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive('#' + entry.target.id);
        }
      }, { rootMargin: `-${offset}px 0px -${window.innerHeight - offset - 1}px 0px` });
      sections.forEach(section => observer.observe(section));
      if (window.innerWidth >= 768) setMenuOpen(false);
    }
    observeSections();
    window.addEventListener('resize', observeSections);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', observeSections);
    };
  }, []);

  function enquire() {
    setMenuOpen(false);
    window.dispatchEvent(new Event('open-enquiry'));
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <nav aria-label="Main" className="container-max flex items-center justify-between h-16 md:h-20"
        onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
        }}
        onKeyDown={event => {
          if (event.key === 'Escape' && menuOpen) {
            setMenuOpen(false);
            toggle.current?.focus();
          }
        }}>
        <a href="#hero" aria-label="Naman Rai home" onClick={() => setMenuOpen(false)}
          className="font-syne font-extrabold text-2xl tracking-tight">
          N<span className="text-accent">R</span>
        </a>
        <button ref={toggle} className="ml-2 grid size-11 place-items-center md:hidden order-last"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}
          aria-controls="navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <div id="navigation" className={`nav-links ${menuOpen ? 'flex' : 'hidden'} md:flex`}>
          {NAV_ITEMS.map(({ href, label }) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}
              aria-current={active === href ? 'location' : undefined}
              className="py-3 text-text2 hover:text-text1 aria-[current]:text-accent">
              {label}
            </a>
          ))}
        </div>
        <button onClick={enquire} className="action nav-contact">
          Let&apos;s talk <ArrowUpRight size={16} aria-hidden />
        </button>
      </nav>
    </header>
  );
}
