import React from 'react';

// ─── Project ────────────────────────────────────────────────────────────────
export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  category: 'ml' | 'web' | 'automation';
  github?: string;
  live?: string;
  preview?: string;
}

// ─── Skills ─────────────────────────────────────────────────────────────────
export type SkillGroup = 'languages' | 'ml' | 'web';

export interface Skill {
  name: string;
  level: number;
  group: SkillGroup;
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
  bullets: string[];
}

// ─── Tool Pill ───────────────────────────────────────────────────────────────
export interface ToolPill {
  name: string;
}
