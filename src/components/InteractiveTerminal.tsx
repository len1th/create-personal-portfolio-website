import React, { useState, useRef, useEffect, KeyboardEvent } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { terminalCommands, experiencesData, skillCategoriesData, simulatedCloudNodes } from '../data/portfolioData';
import { Terminal as TerminalIcon, CornerDownLeft, Sparkles, AlertCircle } from 'lucide-react';
import { contactLinks, mailtoLink } from '../data/contactLinks';

interface OutputItem {
  id: string;
  command: string;
  timestamp: string;
  content: React.ReactNode;
}

export const InteractiveTerminal: React.FC = () => {
  const { lang, t } = useLanguage();
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [outputs, setOutputs] = useState<OutputItem[]>([]);
  const [rebooting, setRebooting] = useState(false);
  const terminalBottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Initial greeting banner
  useEffect(() => {
    setOutputs([
      {
        id: 'welcome',
        command: 'init --system axionix',
        timestamp: new Date().toLocaleTimeString(),
        content: (
          <div className="text-slate-300 font-['JetBrains_Mono'] space-y-1 text-xs sm:text-sm">
            <p className="text-cyan-400 font-bold">╔══════════════════════════════════════════════════════════════════════╗</p>
            <p className="text-cyan-300 font-bold">║ AXIONIX CLOUD & ENGINEERING KERNEL v2.5.8 (Debian Linux GNU/x86_64)   ║</p>
            <p className="text-cyan-400 font-bold">╚══════════════════════════════════════════════════════════════════════╝</p>
            <p className="text-emerald-400 font-semibold">&gt; System initialized for Mustafa Berk ASLAN (Founder of Axionix).</p>
            <p className="text-slate-400">&gt; Remote Server Nodes [Berlin DE-01] &amp; [Marmara TR-02] online.</p>
            <p className="text-amber-300">&gt; Type <strong className="text-white underline font-extrabold cursor-pointer" onClick={() => executeCommand('help')}>help</strong> or click quick commands below to explore credentials &amp; logs.</p>
          </div>
        )
      }
    ]);
  }, [lang]);

  useEffect(() => {
    terminalBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [outputs, rebooting]);

  const executeCommand = (cmdText: string) => {
    const cleanCmd = cmdText.trim().toLowerCase();
    if (!cleanCmd) return;

    if (cleanCmd !== history[0]) {
      setHistory((prev) => [cleanCmd, ...prev]);
    }
    setHistoryIndex(-1);

    if (cleanCmd === 'clear' || cleanCmd === 'cls') {
      setOutputs([]);
      setInput('');
      return;
    }

    if (cleanCmd === 'sudo reboot' || cleanCmd === 'reboot') {
      setInput('');
      setRebooting(true);
      setTimeout(() => {
        setRebooting(false);
        setOutputs([
          {
            id: Date.now().toString(),
            command: 'systemctl restart axionix.service',
            timestamp: new Date().toLocaleTimeString(),
            content: (
              <div className="text-emerald-400 font-bold font-['JetBrains_Mono']">
                [OK] All core hosting engines &amp; container clusters successfully rebooted to 100% efficiency.
              </div>
            )
          }
        ]);
      }, 1500);
      return;
    }

    let outputContent: React.ReactNode = null;

    if (cleanCmd === 'help' || cleanCmd === '?') {
      outputContent = (
        <div className="space-y-2 py-1">
          <p className="text-amber-300 font-bold text-xs sm:text-sm">═══ AVAILABLE KERNEL COMMANDS ═══</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1.5 font-['JetBrains_Mono'] text-xs sm:text-sm">
            {terminalCommands.map((c) => (
              <div key={c.cmd} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                <span 
                  className="text-cyan-400 font-bold cursor-pointer hover:underline bg-cyan-950/40 px-1.5 py-0.5 rounded w-fit"
                  onClick={() => executeCommand(c.cmd)}
                >
                  {c.cmd}
                </span>
                <span className="text-slate-400 text-xs">{c.description[lang]}</span>
              </div>
            ))}
          </div>
        </div>
      );
    } else if (cleanCmd === 'whoami' || cleanCmd === 'cat bio.txt') {
      outputContent = (
        <div className="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/40 space-y-2.5 my-1 text-xs sm:text-sm font-['JetBrains_Mono']">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-cyan-400 font-extrabold text-base">MUSTAFA BERK ASLAN</span>
            <span className="text-emerald-400 font-bold px-2 py-0.5 bg-emerald-950 rounded border border-emerald-600/30">ACTUALLY ONLINE</span>
          </div>
          <p className="text-slate-200">
            <strong>{t('hero.tagline')}</strong>
          </p>
          <p className="text-slate-400 leading-relaxed">
            {t('about.p1')}
          </p>
          <p className="text-slate-400 leading-relaxed">
            {t('about.p3')}
          </p>
          <div className="pt-2 flex flex-wrap gap-2 text-[11px]">
            <span className="bg-purple-950 text-purple-300 px-2 py-1 rounded">📍 Berlin, Germany (Remote)</span>
            <span className="bg-blue-950 text-blue-300 px-2 py-1 rounded">📍 Adana / Izmit, Turkey</span>
            <span className="bg-amber-950 text-amber-300 px-2 py-1 rounded">🚀 Founder @ Axionix</span>
          </div>
        </div>
      );
    } else if (cleanCmd === 'skills') {
      outputContent = (
        <div className="space-y-3 my-1">
          <p className="text-cyan-400 font-bold text-xs sm:text-sm">&gt;&gt; TECHNICAL COMPETENCY MATRIX (TOP SKILLS LOADED):</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-['JetBrains_Mono']">
            {skillCategoriesData.flatMap(cat => cat.skills).map((skill, i) => (
              <div key={i} className="p-2 rounded bg-slate-900 border border-slate-800 flex items-center justify-between">
                <span className="text-slate-200 font-semibold">{skill.name}</span>
                <span className="text-cyan-400 font-bold">{skill.level}%</span>
              </div>
            ))}
          </div>
        </div>
      );
    } else if (cleanCmd === 'axionix --status' || cleanCmd === 'axionix') {
      outputContent = (
        <div className="space-y-3 my-1 text-xs sm:text-sm font-['JetBrains_Mono']">
          <div className="p-3 bg-cyan-950/50 border border-cyan-500/40 rounded-xl">
            <span className="text-cyan-300 font-bold block mb-1">AXIONIX MULTICLOUD ENGINE DIAGNOSTIC REPORT:</span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-2">
              {simulatedCloudNodes.map(node => (
                <div key={node.id} className="p-2.5 rounded bg-slate-950/80 border border-slate-800">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-slate-200 text-xs">{node.region}</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  </div>
                  <div className="text-[10px] text-slate-400 space-y-0.5">
                    <p>IP: <span className="text-cyan-400">{node.ip}</span></p>
                    <p>OS: <span className="text-amber-300">{node.os}</span></p>
                    <p>Load: <span className="text-emerald-400">{node.load}% optimal</span></p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    } else if (cleanCmd === 'systemctl status atlas-host' || cleanCmd === 'atlas') {
      const atlasExp = experiencesData.find(e => e.id === 'exp-atlas-host');
      outputContent = (
        <div className="p-3 bg-purple-950/30 border border-purple-500/40 rounded-xl space-y-2 text-xs sm:text-sm font-['JetBrains_Mono']">
          <p className="text-purple-300 font-bold">● atlas-host-manager.service - Hosting Management &amp; Client/Server Supervisor</p>
          <p className="text-slate-300">&nbsp;&nbsp;Loaded: loaded (/usr/lib/systemd/system/atlas.service; enabled; vendor preset: enabled)</p>
          <p className="text-emerald-400 font-bold">&nbsp;&nbsp;Status: ARCHIVED EXCELLENCE (2 Years 3 Months Experience - Oct 2023 to Dec 2025)</p>
          <div className="text-slate-300 pl-3 border-l-2 border-purple-500/50 space-y-1 mt-2 text-xs">
            {atlasExp?.description[lang].map((desc, idx) => (
              <p key={idx}>[INFO] {desc}</p>
            ))}
          </div>
        </div>
      );
    } else if (cleanCmd === 'contact --quick' || cleanCmd === 'contact') {
      outputContent = (
        <div className="p-4 bg-slate-900 border border-emerald-500/40 rounded-xl text-xs sm:text-sm font-['JetBrains_Mono'] space-y-2">
          <p className="text-emerald-400 font-extrabold">&gt;&gt; DIRECT ENCRYPTED CONTACT CHANNELS:</p>
          <p className="text-slate-200">E-mail Endpoint: <a href={mailtoLink} className="text-cyan-400 underline font-bold">{contactLinks.email}</a></p>
          <p className="text-slate-200">Axionix Headquarters: <span className="text-purple-300">Berlin, Germany &amp; Adana, Turkey (Remote Grid)</span></p>
          <p className="text-slate-400 text-xs">Scroll to bottom or click <a href="#contact" className="text-white underline font-bold">#contact</a> to send a direct message via secure API.</p>
        </div>
      );
    } else {
      outputContent = (
        <div className="text-rose-400 font-['JetBrains_Mono'] text-xs sm:text-sm py-1 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
          <span>bash: command not found: <strong className="text-white">{cleanCmd}</strong>. Type <strong className="text-cyan-400 underline cursor-pointer" onClick={() => executeCommand('help')}>help</strong> to view valid system instructions.</span>
        </div>
      );
    }

    setOutputs((prev) => [
      ...prev,
      {
        id: Date.now().toString() + Math.random(),
        command: cmdText,
        timestamp: new Date().toLocaleTimeString(),
        content: outputContent
      }
    ]);
    setInput('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0 && historyIndex < history.length - 1) {
        const nextIdx = historyIndex + 1;
        setHistoryIndex(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(history[nextIdx]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput('');
      }
    }
  };

  return (
    <section id="terminal" className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider mb-2">
            <TerminalIcon className="w-4 h-4 animate-bounce" />
            <span>INTERACTIVE SHELL INTERFACE</span>
          </div>
          <h2 className="font-['Outfit'] font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
            {t('terminal.title')}
          </h2>
        </div>
        <p className="text-slate-400 text-sm sm:text-base max-w-md font-['Inter']">
          {t('terminal.subtitle')}
        </p>
      </div>

      {/* Terminal Window Container */}
      <div className="relative rounded-2xl bg-slate-950 border-2 border-slate-800/90 shadow-2xl shadow-cyan-950/30 overflow-hidden text-slate-100 font-['JetBrains_Mono']">
        
        {/* Terminal Top Bar */}
        <div className="bg-slate-900 border-b border-slate-800 px-4 py-3 flex items-center justify-between select-none">
          <div className="flex items-center gap-2">
            <div className="w-3.5 h-3.5 rounded-full bg-rose-500 hover:opacity-80 transition-opacity cursor-pointer" onClick={() => executeCommand('clear')} title="Clear Terminal" />
            <div className="w-3.5 h-3.5 rounded-full bg-amber-500 hover:opacity-80 transition-opacity cursor-pointer" onClick={() => executeCommand('help')} title="Help Commands" />
            <div className="w-3.5 h-3.5 rounded-full bg-emerald-500 hover:opacity-80 transition-opacity cursor-pointer" onClick={() => executeCommand('whoami')} title="Who Am I" />
            <span className="ml-2 text-xs font-bold text-slate-300 tracking-wide flex items-center gap-1.5">
              <span className="text-cyan-400">axionix-sysop</span>@<span className="text-purple-400">berk-workstation</span>:~
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-3 text-[11px] text-slate-400 font-semibold">
            <span className="flex items-center gap-1 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-ping" />
              ONLINE
            </span>
            <span>|</span>
            <span>BASH x86_64</span>
            <span>|</span>
            <button 
              onClick={() => executeCommand('clear')}
              className="text-slate-400 hover:text-white underline text-xs transition-colors"
            >
              [clear screen]
            </button>
          </div>
        </div>

        {/* Quick Chip Commands Toolbar */}
        <div className="bg-slate-950/80 border-b border-slate-800/60 px-4 py-2.5 flex flex-wrap items-center gap-2 overflow-x-auto text-xs">
          <span className="text-slate-400 font-bold flex items-center gap-1 shrink-0">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            {t('terminal.quickCommands')}
          </span>
          {[
            { cmd: 'help', label: '❓ help', color: 'bg-indigo-950/80 text-indigo-300 border-indigo-500/40' },
            { cmd: 'whoami', label: '👤 whoami', color: 'bg-cyan-950/80 text-cyan-300 border-cyan-500/40' },
            { cmd: 'skills', label: '⚡ skills', color: 'bg-amber-950/80 text-amber-300 border-amber-500/40' },
            { cmd: 'axionix --status', label: '☁️ axionix status', color: 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40' },
            { cmd: 'systemctl status atlas-host', label: '🏢 atlas host logs', color: 'bg-purple-950/80 text-purple-300 border-purple-500/40' },
            { cmd: 'contact --quick', label: '📬 contact', color: 'bg-blue-950/80 text-blue-300 border-blue-500/40' },
            { cmd: 'sudo reboot', label: '🔄 reboot (matrix)', color: 'bg-rose-950/80 text-rose-300 border-rose-500/40' },
          ].map((item) => (
            <button
              key={item.cmd}
              onClick={() => executeCommand(item.cmd)}
              className={`px-2.5 py-1 rounded-md border text-xs font-bold font-['JetBrains_Mono'] hover:scale-105 active:scale-95 transition-all shadow-sm shrink-0 ${item.color}`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Console Content Screen */}
        <div 
          className="p-4 sm:p-6 min-h-[360px] max-h-[500px] overflow-y-auto space-y-4 bg-slate-950 font-['JetBrains_Mono'] relative"
          onClick={() => inputRef.current?.focus()}
        >
          {rebooting ? (
            <div className="py-24 flex flex-col items-center justify-center text-center space-y-4 animate-pulse">
              <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin" />
              <p className="text-cyan-400 text-lg font-extrabold tracking-widest uppercase">&gt;&gt; CYBER REBOOTING INFRASTRUCTURE KERNELS &lt;&lt;</p>
              <p className="text-slate-400 text-xs">Reloading Linux configuration, DNS zones, and Docker daemons...</p>
            </div>
          ) : (
            <>
              {outputs.map((item) => (
                <div key={item.id} className="space-y-1.5 animate-fadeIn">
                  {/* Command Line Echo */}
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
                    <span className="text-cyan-400 font-bold">axionix-sysop@berk:~$</span>
                    <span className="text-white font-bold">{item.command}</span>
                    <span className="text-[10px] text-slate-500 ml-auto hidden sm:inline">[{item.timestamp}]</span>
                  </div>
                  {/* Output content */}
                  <div className="pl-0 sm:pl-4 text-slate-300">
                    {item.content}
                  </div>
                </div>
              ))}
              <div ref={terminalBottomRef} />
            </>
          )}
        </div>

        {/* Terminal Input Line */}
        <div className="bg-slate-900/90 border-t border-slate-800 px-4 sm:px-6 py-3.5 flex items-center gap-2 sm:gap-3">
          <span className="text-cyan-400 font-extrabold text-xs sm:text-sm flex items-center gap-1 shrink-0">
            <span>mustafa-berk</span>
            <span className="text-rose-500">❯</span>
          </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={t('terminal.placeholder')}
            className="flex-1 bg-transparent text-white placeholder-slate-500 font-['JetBrains_Mono'] text-xs sm:text-sm focus:outline-none focus:ring-0 font-medium tracking-wide"
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            spellCheck="false"
          />
          <button
            onClick={() => executeCommand(input)}
            className="px-3.5 py-1.5 rounded bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 font-bold text-xs border border-cyan-500/30 flex items-center gap-1 shrink-0 transition-colors"
          >
            <span>Run</span>
            <CornerDownLeft className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </section>
  );
};
