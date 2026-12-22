import React, { useState, useRef, useEffect } from 'react';
import { useSound } from '../context/SoundContext';
import { PERSONAL_INFO, PROJECTS, EXPERIENCES, CERTIFICATIONS } from '../data/portfolioData';
import { Terminal as TerminalIcon, CornerDownLeft, Trash2 } from 'lucide-react';

interface TerminalLine {
  id: string;
  type: 'input' | 'output' | 'system' | 'error';
  content: React.ReactNode;
}

export const Terminal: React.FC<{ embedded?: boolean }> = ({ embedded = false }) => {
  const { triggerSound } = useSound();
  const [inputVal, setInputVal] = useState('');
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 'init-1',
      type: 'system',
      content: 'Antigravity Kernel v2.4 initialized. Loaded modules: PyTorch 2.2, FastAPI, Next.js, CUDA.'
    },
    {
      id: 'init-2',
      type: 'system',
      content: 'Type \'help\' or click command chips below to inspect engineering diagnostics.'
    }
  ]);

  const logsContainerRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (logsContainerRef.current) {
      logsContainerRef.current.scrollTo({
        top: logsContainerRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [lines]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    if (!trimmed) return;

    triggerSound('terminal');

    // Add User Input Line
    const inputLine: TerminalLine = {
      id: `in-${Date.now()}`,
      type: 'input',
      content: (
        <span className="flex items-center gap-2">
          <span className="text-brand-400 font-bold">nithin@portfolio:~$</span>
          <span className="text-slate-100">{cmd}</span>
        </span>
      )
    };

    let outputContent: React.ReactNode = null;
    let lineType: 'output' | 'error' = 'output';

    switch (trimmed) {
      case 'help':
        outputContent = (
          <div className="space-y-1 text-slate-300">
            <div className="text-brand-400 font-bold">Available System Commands:</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 pl-2">
              <div><strong className="text-amber-400">about</strong> : Candidate profile & education</div>
              <div><strong className="text-amber-400">skills</strong> : Categorized technical competencies</div>
              <div><strong className="text-amber-400">projects</strong> : Curated engineering case studies</div>
              <div><strong className="text-amber-400">experience</strong> : Internships & verified tracks</div>
              <div><strong className="text-amber-400">certs</strong> : Industry certifications & drive vault</div>
              <div><strong className="text-amber-400">resume</strong> : List role-targeted resumes (AI vs Software)</div>
              <div><strong className="text-amber-400">resume ai</strong> : Open AI Engineer & GenAI resume PDF</div>
              <div><strong className="text-amber-400">resume swe</strong> : Open Software Engineer resume PDF</div>
              <div><strong className="text-cyan-400">speakinggym</strong> : Launch Speaking Gym live production app</div>
              <div><strong className="text-emerald-400">speakskool</strong> : Launch SpeakSkool 1-on-1 coaching platform</div>
              <div><strong className="text-amber-400">cutzix</strong> : Launch Cutzix (BlackBox) live platform</div>
              <div><strong className="text-amber-400">contact</strong> : Direct recruiter channels</div>
              <div><strong className="text-amber-400">github</strong> : Open GitHub profile (@Nithinreddy44)</div>
              <div><strong className="text-amber-400">clear</strong> : Reset terminal output</div>
            </div>
          </div>
        );
        break;

      case 'about':
        outputContent = (
          <div className="space-y-1 text-slate-300">
            <div className="font-bold text-brand-400">{PERSONAL_INFO.name}</div>
            <div className="text-slate-400">{PERSONAL_INFO.role}</div>
            <div className="text-slate-300 mt-1">Education: B.E. Computer Science & Engineering (2022-2026)</div>
            <div className="text-slate-400">Institution: Saveetha School of Engineering, Chennai</div>
            <div className="text-slate-400">Focus: AI, Machine Learning, Deep Neural Networks & Full-Stack Web Systems</div>
          </div>
        );
        break;

      case 'skills':
      case 'stack':
        outputContent = (
          <div className="space-y-1 text-slate-300">
            <div className="text-brand-400 font-bold">Technical Competency Stack:</div>
            <div>• <strong className="text-emerald-400">AI / ML:</strong> PyTorch, Scikit-Learn, XGBoost, LangChain, RAG, OpenAI API</div>
            <div>• <strong className="text-cyan-400">Backend:</strong> Python (FastAPI), Java (Spring Boot), Node.js, REST APIs</div>
            <div>• <strong className="text-neural-400">Frontend:</strong> Next.js, React, TypeScript, Tailwind CSS, Three.js / WebGL</div>
            <div>• <strong className="text-amber-400">Databases:</strong> MySQL 8.0, PostgreSQL, Pinecone, ChromaDB, SQLite</div>
            <div>• <strong className="text-rose-400">Tools:</strong> Git, Docker, Linux/Unix CLI, VS Code</div>
          </div>
        );
        break;

      case 'projects':
      case 'repos':
        outputContent = (
          <div className="space-y-2 text-slate-300">
            <div className="text-brand-400 font-bold">Curated Engineering Case Studies:</div>
            {PROJECTS.slice(0, 5).map((p, idx) => (
              <div key={idx} className="pl-2 border-l border-brand-500/30">
                <span className="font-bold text-slate-100">{idx + 1}. {p.title}</span>
                <div className="text-[11px] text-slate-400">{p.tagline}</div>
                <div className="text-[10px] text-brand-300 font-mono">Tech: {p.technologies.slice(0, 4).join(', ')}</div>
              </div>
            ))}
          </div>
        );
        break;

      case 'experience':
        outputContent = (
          <div className="space-y-2 text-slate-300">
            <div className="text-brand-400 font-bold">Verified Career & Internship Track:</div>
            {EXPERIENCES.map((exp, idx) => (
              <div key={idx} className="pl-2 border-l border-brand-500/30">
                <span className="font-bold text-slate-100">{exp.role} @ {exp.company}</span>
                <span className="text-[11px] text-slate-400 block font-mono">{exp.period} • {exp.badge}</span>
              </div>
            ))}
          </div>
        );
        break;

      case 'certs':
      case 'certifications':
        outputContent = (
          <div className="space-y-1 text-slate-300">
            <div className="text-brand-400 font-bold">Verified Credentials:</div>
            {CERTIFICATIONS.map((c, idx) => (
              <div key={idx} className="pl-2">
                • <strong className="text-slate-100">{c.title}</strong> ({c.issuer}) — {c.issueDate}
              </div>
            ))}
            <div className="text-[11px] text-brand-300 mt-2">
              Drive Vault: {PERSONAL_INFO.resumeDriveUrl || PERSONAL_INFO.resumeUrl}
            </div>
          </div>
        );
        break;

      case 'resume':
      case 'cv':
      case 'resumes':
        outputContent = (
          <div className="space-y-3 text-slate-300">
            <div className="text-brand-400 font-bold">Role-Targeted Candidate Resumes:</div>
            
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-100">1. AI Engineer & Generative AI Developer</span>
                <span className="text-[10px] font-mono text-brand-400 bg-brand-500/10 px-2 py-0.5 rounded border border-brand-500/20">GenAI & ML</span>
              </div>
              <div className="text-xs text-slate-400">Python • LLMs • RAG • Prompt Engineering • PyTorch • Embeddings</div>
              <div className="text-xs pt-1 flex items-center gap-3">
                <a href="/resume-ai-engineer.pdf" target="_blank" rel="noopener noreferrer" className="text-brand-300 hover:underline">
                  ↗ Open PDF
                </a>
                <span className="text-slate-600">|</span>
                <a href="/resume-ai-engineer.pdf" download="Nithin_Kumar_AI_Engineer_Resume.pdf" className="text-emerald-400 hover:underline">
                  ↓ Direct Download
                </a>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-100">2. Software Engineer & Full Stack Developer</span>
                <span className="text-[10px] font-mono text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded border border-violet-500/20">Full-Stack & Web</span>
              </div>
              <div className="text-xs text-slate-400">Java • Spring Boot • React.js • REST APIs • MySQL • JavaScript</div>
              <div className="text-xs pt-1 flex items-center gap-3">
                <a href="/resume-software-engineer.pdf" target="_blank" rel="noopener noreferrer" className="text-violet-300 hover:underline">
                  ↗ Open PDF
                </a>
                <span className="text-slate-600">|</span>
                <a href="/resume-software-engineer.pdf" download="Nithin_Kumar_Software_Engineer_Resume.pdf" className="text-emerald-400 hover:underline">
                  ↓ Direct Download
                </a>
              </div>
            </div>

            <div className="text-xs text-slate-400 pt-1">
              Tip: Type <strong className="text-amber-400">resume ai</strong> or <strong className="text-amber-400">resume swe</strong> for quick opening.
            </div>
          </div>
        );
        break;

      case 'resume ai':
      case 'resume-ai':
      case 'ai resume':
        window.open('/resume-ai-engineer.pdf', '_blank');
        outputContent = (
          <div className="space-y-1 text-slate-300">
            <div className="text-brand-400 font-bold">AI Engineer & Generative AI Developer Resume:</div>
            <div className="text-emerald-400">Opening AI resume PDF in new tab...</div>
            <div>• Direct Link: <a href="/resume-ai-engineer.pdf" target="_blank" rel="noopener noreferrer" className="text-brand-300 underline">/resume-ai-engineer.pdf</a></div>
            <div>• Download: <a href="/resume-ai-engineer.pdf" download="Nithin_Kumar_AI_Engineer_Resume.pdf" className="text-emerald-400 underline">Nithin_Kumar_AI_Engineer_Resume.pdf</a></div>
          </div>
        );
        break;

      case 'resume swe':
      case 'resume-swe':
      case 'resume fullstack':
      case 'swe resume':
        window.open('/resume-software-engineer.pdf', '_blank');
        outputContent = (
          <div className="space-y-1 text-slate-300">
            <div className="text-violet-400 font-bold">Software Engineer & Full Stack Developer Resume:</div>
            <div className="text-emerald-400">Opening Software Engineer resume PDF in new tab...</div>
            <div>• Direct Link: <a href="/resume-software-engineer.pdf" target="_blank" rel="noopener noreferrer" className="text-violet-300 underline">/resume-software-engineer.pdf</a></div>
            <div>• Download: <a href="/resume-software-engineer.pdf" download="Nithin_Kumar_Software_Engineer_Resume.pdf" className="text-emerald-400 underline">Nithin_Kumar_Software_Engineer_Resume.pdf</a></div>
          </div>
        );
        break;

      case 'tripora':
        window.open('https://tripora-snowy-nu.vercel.app/', '_blank');
        outputContent = (
          <div className="space-y-1 text-slate-300">
            <div className="text-sky-400 font-bold">TRIPORA — AI Travel Discovery, Planning &amp; 3D Platform:</div>
            <div className="text-emerald-400">Opening live production deployment in new tab...</div>
            <div>• Live URL: <a href="https://tripora-snowy-nu.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-sky-300 underline">https://tripora-snowy-nu.vercel.app/</a></div>
            <div>• GitHub: <a href="https://github.com/Nithinreddy44/Tripora" target="_blank" rel="noopener noreferrer" className="text-slate-300 underline">Nithinreddy44/Tripora</a></div>
            <div>• Stack: Next.js, React 19, TypeScript, FastAPI, Three.js / R3F, MapLibre GL, RAG AI, PostgreSQL</div>
          </div>
        );
        break;

      case 'autohiru':
      case 'auto-hiru':
      case 'auto hiru':
        window.open('https://app.autohiru.workers.dev/', '_blank');
        outputContent = (
          <div className="space-y-1 text-slate-300">
            <div className="text-emerald-400 font-bold">AutoHirU — Multi-Portal Job-Application Platform:</div>
            <div className="text-cyan-400">Opening live production deployment in new tab...</div>
            <div>• URL: <a href="https://app.autohiru.workers.dev/" target="_blank" rel="noopener noreferrer" className="text-emerald-300 underline">https://app.autohiru.workers.dev/</a></div>
            <div>• Platform: Next.js, TypeScript, Tailwind, Clerk, PostgreSQL, Chrome Extension, Cloudflare Workers</div>
          </div>
        );
        break;

      case 'speakinggym':
      case 'speaking-gym':
      case 'speaking gym':
        window.open('https://speaking-gym-eta.vercel.app/', '_blank');
        outputContent = (
          <div className="space-y-1 text-slate-300">
            <div className="text-cyan-400 font-bold">Speaking Gym — Spoken-English &amp; Interview Platform:</div>
            <div className="text-emerald-400">Opening live production deployment in new tab...</div>
            <div>• URL: <a href="https://speaking-gym-eta.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-cyan-300 underline">https://speaking-gym-eta.vercel.app/</a></div>
            <div>• GitHub: <a href="https://github.com/Nithinreddy44/SpeakingGym" target="_blank" rel="noopener noreferrer" className="text-slate-300 underline">Nithinreddy44/SpeakingGym</a></div>
          </div>
        );
        break;

      case 'cutzix':
      case 'blackbox':
      case 'black-box':
        window.open('https://black-box-peach.vercel.app/', '_blank');
        outputContent = (
          <div className="space-y-1 text-slate-300">
            <div className="text-amber-400 font-bold">Cutzix (BlackBox) — Real-Time Salon &amp; Chair Booking:</div>
            <div className="text-emerald-400">Opening live production deployment in new tab...</div>
            <div>• URL: <a href="https://black-box-peach.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">https://black-box-peach.vercel.app/</a></div>
          </div>
        );
        break;

      case 'speakskool':
      case 'speak-skool':
      case 'speak skool':
        window.open('https://speakskool.vercel.app/', '_blank');
        outputContent = (
          <div className="space-y-1 text-slate-300">
            <div className="text-emerald-400 font-bold">SpeakSkool — 1-on-1 Communication Coaching Platform:</div>
            <div className="text-cyan-400">Opening live production deployment in new tab...</div>
            <div>• URL: <a href="https://speakskool.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-emerald-300 underline">https://speakskool.vercel.app/</a></div>
            <div>• Program: 2-Month Intensive Communication Coaching &amp; Diagnostic Assessment</div>
          </div>
        );
        break;

      case 'contact':
        outputContent = (
          <div className="space-y-1 text-slate-300">
            <div className="text-brand-400 font-bold">Recruiter Contact Direct Channels:</div>
            <div>• Email: <a href={`mailto:${PERSONAL_INFO.email}`} className="text-brand-300 underline">{PERSONAL_INFO.email}</a></div>
            <div>• Phone: <a href={`tel:${PERSONAL_INFO.phone}`} className="text-brand-300 underline">{PERSONAL_INFO.phone}</a></div>
            <div>• Location: {PERSONAL_INFO.location}</div>
            <div>• LinkedIn: {PERSONAL_INFO.linkedinUrl}</div>
          </div>
        );
        break;

      case 'github':
        window.open(PERSONAL_INFO.githubUrl, '_blank');
        outputContent = (
          <div className="text-emerald-400">
            Opening GitHub profile: {PERSONAL_INFO.githubUrl}...
          </div>
        );
        break;

      case 'linkedin':
        window.open(PERSONAL_INFO.linkedinUrl, '_blank');
        outputContent = (
          <div className="text-emerald-400">
            Opening LinkedIn profile: {PERSONAL_INFO.linkedinUrl}...
          </div>
        );
        break;

      case 'clear':
        setLines([]);
        setInputVal('');
        return;

      case 'whoami':
      case 'user':
        outputContent = <div>nithin_guest_recruiter (Role: Technical Reviewer, Permissions: Read-Only)</div>;
        break;

      case 'sudo':
        outputContent = <div className="text-amber-400">User is not in the sudoers file. This incident will be reported to Kamireddy Nithin Kumar.</div>;
        break;

      default:
        lineType = 'error';
        outputContent = (
          <div className="text-rose-400">
            Command not recognized: '{cmd}'. Type <strong className="text-amber-400 underline cursor-pointer" onClick={() => handleCommand('help')}>'help'</strong> to see available commands.
          </div>
        );
        break;
    }

    setLines(prev => [
      ...prev,
      inputLine,
      { id: `out-${Date.now()}`, type: lineType, content: outputContent }
    ]);
    setInputVal('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(inputVal);
    }
  };

  const commandChips = ['help', 'about', 'skills', 'projects', 'experience', 'certs', 'resume', 'contact', 'clear'];

  const terminalShell = (
    <div className="max-w-4xl mx-auto rounded-2xl overflow-hidden border border-slate-300 dark:border-white/10 shadow-2xl bg-[#0b0b0f] text-left font-mono">
      <div className="flex items-center justify-between px-4 py-3 bg-[#111116] border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-rose-500/80" />
          <span className="w-3 h-3 rounded-full bg-amber-500/80" />
          <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
          <span className="text-xs text-slate-400 ml-2 font-mono hidden sm:inline">
            nithin@ai-lab-workstation: ~ (zsh)
          </span>
        </div>
        <button
          type="button"
          onClick={() => {
            triggerSound('click');
            setLines([]);
          }}
          className="p-1.5 text-slate-400 hover:text-slate-200"
          aria-label="Clear terminal output"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
      <div
        ref={logsContainerRef}
        className="p-4 sm:p-6 max-h-[380px] overflow-y-auto space-y-3 text-xs sm:text-sm text-slate-300"
      >
        {lines.map((line) => (
          <div key={line.id} className="leading-relaxed">
            {line.content}
          </div>
        ))}
      </div>
      <div className="px-4 py-2 bg-[#0e0e13] border-t border-white/5 flex flex-wrap gap-1.5">
        <span className="text-[11px] text-slate-500 py-1 mr-1">Quick Run:</span>
        {commandChips.map((chip) => (
          <button
            type="button"
            key={chip}
            onClick={() => handleCommand(chip)}
            className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-white/5 hover:bg-white/10 text-brand-300 border border-white/5 transition-colors"
          >
            {chip}
          </button>
        ))}
      </div>
      <div className="p-4 bg-[#111116] border-t border-white/10 flex items-center gap-2">
        <span className="text-brand-400 font-bold text-xs sm:text-sm flex-shrink-0">
          nithin@portfolio:~$
        </span>
        <input
          ref={inputRef}
          type="text"
          aria-label="Interactive terminal command input"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="type 'help', 'skills', 'projects'..."
          className="flex-1 bg-transparent text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none min-w-0"
          autoComplete="off"
          spellCheck="false"
        />
        <button
          type="button"
          onClick={() => handleCommand(inputVal)}
          className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded bg-indigo-500/20 text-indigo-300 hover:bg-indigo-500/30 dark:bg-[#d1fe17]/15 dark:text-[#d1fe17] dark:hover:bg-[#d1fe17]/25 shrink-0"
          aria-label="Run command"
        >
          <CornerDownLeft className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );

  if (embedded) return terminalShell;

  return (
    <section id="terminal" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-600 dark:text-brand-400 text-xs font-mono font-medium mb-3">
            <TerminalIcon className="w-3.5 h-3.5" />
            <span>DEVELOPER CLI SHELL</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 dark:text-white tracking-tight">
            Interactive Developer <span className="gradient-text">Terminal</span>
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-2xl">
            Query background metrics, repositories, skills, and contact details directly through the CLI interface.
          </p>
        </div>

        {/* Terminal Box Shell */}
        <div className="max-w-4xl mx-auto rounded-2xl overflow-hidden border border-slate-300 dark:border-white/10 shadow-2xl bg-[#0b0b0f] text-left font-mono">
          
          {/* Header Bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#111116] border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="text-xs text-slate-400 ml-2 font-mono hidden sm:inline">
                nithin@ai-lab-workstation: ~ (zsh)
              </span>
            </div>
            <button
              onClick={() => {
                triggerSound('click');
                setLines([]);
              }}
              className="p-1 text-slate-400 hover:text-slate-200"
              title="Clear Terminal"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Terminal Logs View */}
          <div 
            ref={logsContainerRef}
            className="p-4 sm:p-6 max-h-[380px] overflow-y-auto space-y-3 text-xs sm:text-sm text-slate-300"
          >
            {lines.map((line) => (
              <div key={line.id} className="leading-relaxed">
                {line.content}
              </div>
            ))}
          </div>

          {/* Quick Command Chips */}
          <div className="px-4 py-2 bg-[#0e0e13] border-t border-white/5 flex flex-wrap gap-1.5">
            <span className="text-[11px] text-slate-500 py-1 mr-1">Quick Run:</span>
            {commandChips.map((chip) => (
              <button
                key={chip}
                onClick={() => handleCommand(chip)}
                className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-white/5 hover:bg-white/10 text-brand-300 border border-white/5 transition-colors"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Input Prompt Row */}
          <div className="p-4 bg-[#111116] border-t border-white/10 flex items-center gap-2">
            <span className="text-brand-400 font-bold text-xs sm:text-sm flex-shrink-0">
              nithin@portfolio:~$
            </span>
            <input
              ref={inputRef}
              type="text"
              aria-label="Interactive terminal command input"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="type 'help', 'skills', 'projects'..."
              className="flex-1 bg-transparent text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none min-w-0"
              autoComplete="off"
              spellCheck="false"
            />
            <button
              type="button"
              onClick={() => handleCommand(inputVal)}
              className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded bg-indigo-500/20 text-indigo-300 hover:bg-indigo-500/30 dark:bg-[#d1fe17]/15 dark:text-[#d1fe17] dark:hover:bg-[#d1fe17]/25 shrink-0"
              aria-label="Run command"
            >
              <CornerDownLeft className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
