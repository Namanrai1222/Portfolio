import React from 'react';

// ─── Project ────────────────────────────────────────────────────────────────
export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  github?: string;
  live?: string;
  preview?: string;
}

// ─── Nav ────────────────────────────────────────────────────────────────────
export interface NavItem {
  label: string;
  href: string;
}

// ─── Motion ─────────────────────────────────────────────────────────────────
export type MotionDirection = 'up' | 'down' | 'left' | 'right' | 'scale' | 'clip-up';

// ─── ScrollReveal Props ──────────────────────────────────────────────────────
export interface ScrollRevealProps {
  children: React.ReactNode;
  direction?: MotionDirection;
  delay?: number;
  className?: string;
  stagger?: number;
}

// ─── Certification ──────────────────────────────────────────────────────────
export interface Certification {
  issuer: string;
  title: string;
}

// ─── Experience ─────────────────────────────────────────────────────────────
export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  website?: string;
  bullets: string[];
}
