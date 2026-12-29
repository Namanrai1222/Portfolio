'use client';

import { useState, useRef, useEffect } from 'react';
import { Terminal, CornerDownLeft } from 'lucide-react';
import { SKILLS, TOOLS } from '@/lib/constants';
import { useAchievements } from './AchievementTracker';

interface TerminalLine {
  text: string;
  type: 'input' | 'output' | 'error' | 'success';
}

export default function Skills() {
  const [commandInput, setCommandInput] = useState('');
  const [history, setHistory] = useState<TerminalLine[]>([
    { text: 'Type "help" or choose a command below.', type: 'output' },
  ]);
  const [commandCount, setCommandCount] = useState(0);

  const { unlock } = useAchievements();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const output = scrollContainerRef.current;
    if (output) output.scrollTop = output.scrollHeight;
  }, [history]);

  const runCommand = (cmdText: string) => {
    const trimmed = cmdText.trim();
    if (!trimmed) return;

    const newHistory = [...history, { text: `guest@naman-rai:~$ ${trimmed}`, type: 'input' as const }];
    const cmd = trimmed.toLowerCase();

    // Increment command counter for achievements
    const count = commandCount + 1;
    setCommandCount(count);
    if (count >= 3) {
      unlock('terminal_pro');
    }

    let responses: TerminalLine[] = [];

    switch (cmd) {
      case 'help':
        responses = [
          { text: 'AVAILABLE BASH UTILITIES:', type: 'success' },
          { text: '  skills       - Render technical skill competencies with visual metrics', type: 'output' },
          { text: '  tools        - Print complete development environment tools', type: 'output' },
          { text: '  predict-news - Execute NLP Fake News Logistic Regression mock run', type: 'output' },
          { text: '  easter-egg   - Query the central Indevaa node database', type: 'output' },
          { text: '  clear        - Clear console output window buffers', type: 'output' },
          { text: '  about        - View person coordinates summary', type: 'output' },
        ];
        break;

      case 'skills':
        responses = [
          { text: 'LOADING SKILLSET CONFIDENCE METRICS...', type: 'success' },
          ...SKILLS.map((s) => {
            const barLength = Math.round(s.level / 10);
            const bar = '█'.repeat(barLength) + '░'.repeat(10 - barLength);
            return {
              text: `  ${s.name.padEnd(16)} [${bar}] ${s.level}%`,
              type: 'output' as const,
            };
          }),
        ];
        break;

      case 'tools':
        responses = [
          { text: 'Tools', type: 'success' },
          { text: `  ${TOOLS.map((t) => t.name).join(', ')}`, type: 'output' },
        ];
        break;

      case 'predict-news':
        responses = [
          { text: 'Example prediction (simulated)', type: 'output' },
          { text: '  [info] Loaded vocabulary size: 40,000 text samples.', type: 'output' },
          { text: '  [info] Processing TF-IDF feature vectors...', type: 'output' },
          { text: '  [prediction] Confidence classification: SATIRE (0.94 probability)', type: 'success' },
          { text: '  [explanation] Main weights: "rocket" (+12%), "alien" (+38%).', type: 'output' },
        ];
        break;

      case 'easter-egg':
        unlock('easter_egg');
        responses = [
          { text: 'ACCESSING INDEVAA STUDIO PRIVATE SECRETS...', type: 'success' },
          { text: '    ______                 __ ', type: 'success' },
          { text: '   /  _/ /_  ___  __ _____/ /', type: 'success' },
          { text: '  _/ //  _ \\/ _ \\/ // / _  / ', type: 'success' },
          { text: ' /___/_//_//_//_/\\_,_/\\_,_/  ', type: 'success' },
          { text: '                              ', type: 'success' },
          { text: '  "We build brands that people stop scrolling for."', type: 'success' },
          { text: '  Indevaa Studio, Dehradun. Joined in November 2025.', type: 'output' },
        ];
        break;

      case 'about':
        responses = [
          { text: 'NAMAN RAI - SYSTEM INFO:', type: 'success' },
          { text: '  - B.Tech CSE (Data Science) @ NIET (AKTU 2024-2028)', type: 'output' },
          { text: '  - Social Media Marketing Manager @ Indevaa Studio, Dehradun', type: 'output' },
          { text: '  - Software Engineer Intern @ Alambrix', type: 'output' },
          { text: '  - Article classifier test accuracy: 94.08%', type: 'output' },
        ];
        break;

      case 'clear':
        setHistory([]);
        setCommandInput('');
        return;

      default:
        responses = [
          { text: `bash: command not found: "${trimmed}". Type "help" for a list of valid commands.`, type: 'error' },
        ];
    }

    setHistory([...newHistory, ...responses]);
    setCommandInput('');
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      runCommand(commandInput);
    }
  };

  const quickPills = ['help', 'skills', 'tools', 'predict-news', 'easter-egg', 'clear'];

  return (
    <section id="skills" className="section">
      <div className="container-max grid gap-10 lg:grid-cols-[2fr_3fr]">
        <div>
          <h2>Technical skills</h2>
          <dl className="mt-8 space-y-5">
            {Object.entries({ languages: 'Languages', ml: 'Machine learning', web: 'Web development' }).map(([group, label]) => (
              <div key={group}>
                <dt className="font-medium">{label}</dt>
                <dd className="text-text2">{SKILLS.filter(skill => skill.group === group).map(skill => skill.name).join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="min-w-0">
          <div className="rounded-xl border border-border bg-surface overflow-hidden">
            <div className="flex items-center gap-2 px-5 py-3 border-b border-border">
              <Terminal size={18} className="text-accent" aria-hidden /> Interactive terminal
            </div>
            <div ref={scrollContainerRef} role="log" aria-label="Command output" tabIndex={0}
              className="p-5 h-48 overflow-y-auto font-mono text-sm leading-relaxed space-y-2">
              {history.map((line, idx) => {
                if (!line) return null;
                let colorClass = 'text-text2';
                if (line.type === 'input') colorClass = 'text-text1 font-semibold';
                if (line.type === 'error') colorClass = 'text-red-400';
                if (line.type === 'success') colorClass = 'text-accent font-semibold';

                return (
                  <div key={idx} className={`${colorClass} break-all whitespace-pre-wrap`}>
                    {line.text}
                  </div>
                );
              })}
            </div>
            <div className="flex items-center gap-3 px-5 py-2 border-t border-border">
              <span className="text-accent" aria-hidden>$</span>
              <input
                aria-label="Terminal command"
                value={commandInput}
                onChange={(e) => setCommandInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Type a command"
                className="min-w-0 flex-1 bg-transparent font-mono text-base placeholder:text-text3"
                autoComplete="off"
                spellCheck={false}
              />
              <button
                onClick={() => runCommand(commandInput)}
                className="grid size-11 place-items-center text-text3 hover:text-accent transition-colors duration-200 disabled:opacity-50"
                title="Send Command"
              >
                <CornerDownLeft size={16} />
              </button>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-x-5">
            {quickPills.map(command => (
              <button key={command} onClick={() => runCommand(command)}
                className="h-11 text-sm text-text2 hover:text-accent">
                {command}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
