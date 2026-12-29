'use client';

import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Volume2, VolumeX, X } from 'lucide-react';

export interface Achievement {
  id: string;
  title: string;
  description: string;
}

export const ACHIEVEMENTS: Record<string, Achievement> = {
  welcome: {
    id: 'welcome',
    title: 'Hello World!',
    description: 'Entered Naman\'s interactive portfolio space.',
  },
  terminal_pro: {
    id: 'terminal_pro',
    title: 'Terminal Master',
    description: 'Discovered the hidden secrets of the shell.',
  },
  chatbot_friend: {
    id: 'chatbot_friend',
    title: 'Interrogator',
    description: 'Had a detailed chat with virtual Naman.',
  },
  cv_downloaded: {
    id: 'cv_downloaded',
    title: 'Resume Hunter',
    description: 'Grabbed a copy of Naman\'s credentials.',
  },
  social_connect: {
    id: 'social_connect',
    title: 'Networker',
    description: 'Checked out Naman\'s digital coordinates.',
  },
  easter_egg: {
    id: 'easter_egg',
    title: 'Easter Egg Finder',
    description: 'Unlocked the hidden terminal command.',
  },
  theme_switched: {
    id: 'theme_switched',
    title: 'Dimensional Traveler',
    description: 'Switched visual dimensions (color themes).',
  },
};

interface AchievementContextType {
  unlocked: string[];
  unlock: (id: string) => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  theme: string;
  changeTheme: (newTheme: string) => void;
}

const AchievementContext = createContext<AchievementContextType>({
  unlocked: [],
  unlock: () => {},
  soundEnabled: false,
  setSoundEnabled: () => {},
  theme: 'emerald',
  changeTheme: () => {},
});

export const useAchievements = () => useContext(AchievementContext);

// ─── Floating Dev Console Widget Removed ───────────────────────────────────────
// (Removed to reduce visual clutter and performance overhead)

export function AchievementProvider({ children }: { children: React.ReactNode }) {
  const [unlocked, setUnlocked] = useState<string[]>([]);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [theme, setTheme] = useState('emerald');
  const [activeAlert, setActiveAlert] = useState<Achievement | null>(null);
  
  const queue = useRef<Achievement[]>([]);
  const alerted = useRef<string[]>([]);

  // Load achievements from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('naman_achievements');
    let list: string[] = [];
    try {
      const parsed = JSON.parse(saved || '[]');
      if (Array.isArray(parsed)) list = parsed.filter(id => Object.hasOwn(ACHIEVEMENTS, id));
    } catch {
      // Ignore invalid saved progress.
    }
    if (!list.includes('welcome')) list.push('welcome');
    alerted.current = [...list];
    setUnlocked(list);
  }, []);

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('naman_theme') || 'emerald';
    setTheme(savedTheme);
    if (savedTheme === 'emerald') {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', savedTheme);
    }
  }, []);

  const playSynthSound = useCallback(() => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      
      // Chime sequence
      const now = ctx.currentTime;
      
      const playTone = (freq: number, start: number, duration: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);
        
        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(0.12, start + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
        
        osc.start(start);
        osc.stop(start + duration);
      };

      // Play major pentatonic arpeggio (C5, E5, G5, C6)
      playTone(523.25, now, 0.4);       // C5
      playTone(659.25, now + 0.08, 0.4);  // E5
      playTone(783.99, now + 0.16, 0.4);  // G5
      playTone(1046.50, now + 0.24, 0.6); // C6
    } catch (e) {
      console.warn('Audio Context failed to start (interaction required):', e);
    }
  }, [soundEnabled]);

  const processQueue = useCallback(() => {
    if (activeAlert || queue.current.length === 0) return;
    const next = queue.current.shift()!;
    setActiveAlert(next);
    playSynthSound();
  }, [activeAlert, playSynthSound]);

  const unlock = useCallback((id: string) => {
    if (!ACHIEVEMENTS[id]) return;
    setUnlocked((prev) => {
      if (prev.includes(id)) return prev;
      const newUnlocked = [...prev, id];
      try {
        localStorage.setItem('naman_achievements', JSON.stringify(newUnlocked));
      } catch (e) {
        console.error(e);
      }
      return newUnlocked;
    });
  }, []);

  // Listen to unlocked achievements and trigger alerts safely outside render
  useEffect(() => {
    if (unlocked.length === 0) return;
    
    let shouldProcess = false;
    unlocked.forEach((id) => {
      if (!alerted.current.includes(id)) {
        alerted.current.push(id);
        const achievement = ACHIEVEMENTS[id];
        if (achievement) {
          queue.current.push(achievement);
          shouldProcess = true;
        }
      }
    });

    if (shouldProcess) {
      processQueue();
    }
  }, [unlocked, processQueue]);

  const changeTheme = (newTheme: string) => {
    setTheme(newTheme);
    localStorage.setItem('naman_theme', newTheme);
    if (newTheme === 'emerald') {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', newTheme);
    }
    unlock('theme_switched');
  };

  useEffect(() => {
    if (!activeAlert && queue.current.length > 0) {
      const timer = setTimeout(() => {
        processQueue();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [activeAlert, processQueue]);

  return (
    <AchievementContext.Provider value={{ unlocked, unlock, soundEnabled, setSoundEnabled, theme, changeTheme }}>
      {children}
      
      <footer className="container-max py-5 flex flex-wrap items-center justify-between gap-x-6 text-sm text-text2">
        <span>© 2026 Naman Rai</span>
        <div className="flex items-center">
          <span className="mr-3 inline-flex items-center gap-2" title="Achievements">
            <Trophy size={16} aria-label="Achievements" />
            {unlocked.length}/{Object.keys(ACHIEVEMENTS).length}
          </span>
          <button className="grid size-11 place-items-center hover:text-accent"
            onClick={() => setSoundEnabled(!soundEnabled)} aria-pressed={soundEnabled}
            aria-label="Interface sounds">
            {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
          {[
            { id: 'emerald', color: 'bg-[#f39778]', name: 'Coral' },
            { id: 'sunset', color: 'bg-orange-500', name: 'Sunset' },
            { id: 'vaporwave', color: 'bg-pink-500', name: 'Vaporwave' },
          ].map(option => (
            <button key={option.id} onClick={() => changeTheme(option.id)}
              aria-pressed={theme === option.id} aria-label={option.name + ' theme'}
              className="grid size-11 place-items-center">
              <span className={`size-4 rounded-full ${option.color} ${theme === option.id ? 'outline outline-1 outline-offset-4' : ''}`} />
            </button>
          ))}
        </div>
      </footer>
      <AnimatePresence>
        {activeAlert && (
          <motion.div
            role="status"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed bottom-4 right-4 z-50 max-w-[calc(100vw-32px)] bg-surface border border-border rounded-xl p-3 flex gap-3 items-center"
          >
            <Trophy size={18} className="text-accent" aria-hidden />
            <span>{activeAlert.title}</span>
            <button className="grid size-11 place-items-center" onClick={() => setActiveAlert(null)} aria-label="Dismiss achievement">
              <X size={16} />
            </button>
            {/* Micro timer bar */}
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-[3px] bg-accent rounded-b-2xl origin-left"
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: 2.5, ease: 'linear' }}
              onAnimationComplete={() => setActiveAlert(null)}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </AchievementContext.Provider>
  );
}
