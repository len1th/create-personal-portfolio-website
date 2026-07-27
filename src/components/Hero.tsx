import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Terminal, Shield, Server, ArrowRight, Mail, Cpu, CheckCircle } from 'lucide-react';
import { contactLinks, mailtoLink } from '../data/contactLinks';

const GithubIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5V13.2a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

interface HeroProps {
  onOpenQuickTerminal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuickTerminal }) => {
  const { t } = useLanguage();

  const stats = [
    { value: t('stat.experience'), label: t('stat.experience.label'), color: 'text-cyan-400' },
    { value: t('stat.uptime'), label: t('stat.uptime.label'), color: 'text-emerald-400' },
    { value: t('stat.founder'), label: t('stat.founder.label'), color: 'text-purple-400' },
    { value: t('stat.techs'), label: t('stat.techs.label'), color: 'text-amber-400' },
  ];

  return (
    <section className="relative pt-32 pb-20 md:pt-44 md:pb-28 overflow-hidden">
      {/* Background cyber illustration & overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/hero-bg.jpg" 
          alt="Cyber Cloud Tech Background" 
          className="w-full h-full object-cover object-center opacity-20 filter brightness-75 scale-105 transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/95 via-slate-950/80 to-slate-950" />
        
        {/* Glow ambient spots */}
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />
        <div className="absolute top-1/3 right-10 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none animate-pulse-glow" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-10 left-1/3 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Hero Content Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Box (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Cyber Security/Role Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/40 text-cyan-300 font-['JetBrains_Mono'] text-xs font-semibold mb-6 shadow-sm shadow-cyan-500/10 hover:border-cyan-400 transition-all">
              <Shield className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span className="tracking-wide uppercase">{t('hero.badge')}</span>
            </div>

            {/* Greeting & Name */}
            <h1 className="font-['Outfit'] font-extrabold text-4xl sm:text-6xl md:text-7xl tracking-tight text-white mb-4 leading-[1.1]">
              {t('hero.greeting')} <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 text-glow-cyan drop-shadow-md">
                {t('hero.name')}
              </span>
            </h1>

            {/* Tagline / Title bar */}
            <div className="w-full bg-slate-900/80 border-l-4 border-cyan-500 px-4 py-2.5 rounded-r-xl mb-6 shadow-md">
              <p className="font-['JetBrains_Mono'] text-sm sm:text-base md:text-lg font-medium text-slate-200 tracking-tight flex flex-wrap items-center gap-x-2">
                <span className="text-cyan-400 font-bold">Founder of Axionix</span>
                <span className="text-slate-600">|</span>
                <span className="text-purple-300">Software Engineer</span>
                <span className="text-slate-600">|</span>
                <span className="text-emerald-400">Cloud Infrastructure</span>
                <span className="text-slate-600">|</span>
                <span className="text-amber-300">Linux & Windows Server</span>
              </p>
            </div>

            {/* Bio Snippet */}
            <p className="text-slate-300 font-normal text-base sm:text-lg leading-relaxed mb-8 max-w-2xl">
              {t('hero.bioSnippet')}
            </p>

            {/* Call To Actions */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 w-full sm:w-auto">
              {/* Terminal Quick Button */}
              <button 
                onClick={onOpenQuickTerminal}
                className="flex-1 sm:flex-initial px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-600 text-slate-950 font-['Outfit'] font-extrabold text-sm sm:text-base shadow-lg shadow-cyan-500/25 hover:shadow-cyan-400/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 group"
              >
                <Terminal className="w-5 h-5 text-slate-950 font-extrabold" />
                <span>{t('hero.cta.terminal')}</span>
                <ArrowRight className="w-4 h-4 text-slate-950 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Try Server Simulator */}
              <a 
                href="#cloud-lab" 
                className="flex-1 sm:flex-initial px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800/80 border border-slate-700 hover:border-cyan-500/50 text-slate-200 font-['Outfit'] font-bold text-sm sm:text-base transition-all duration-200 flex items-center justify-center gap-2 shadow-sm"
              >
                <Server className="w-5 h-5 text-cyan-400" />
                <span>{t('hero.cta.lab')}</span>
              </a>
            </div>

            {/* Quick Social / Connect links & Location Info */}
            <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-between w-full gap-4 text-xs text-slate-400">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>Berlin & Adana Operations (Remote)</span>
                </span>
                <span className="hidden sm:inline text-slate-700">•</span>
                <span className="flex items-center gap-1.5 text-cyan-400 font-semibold">
                  <span>Axionix Tech Ecosystem</span>
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <a 
                  href={contactLinks.github}
                  target="_blank" 
                  rel="noopener noreferrer" 
                  aria-label="Mustafa Berk ASLAN GitHub Profile"
                  title="Mustafa Berk ASLAN GitHub"
                  className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500 text-slate-300 hover:text-cyan-400 transition-colors"
                >
                  <GithubIcon />
                </a>
                <a 
                  href={contactLinks.linkedin}
                  target="_blank" 
                  rel="noopener noreferrer" 
                  aria-label="Mustafa Berk ASLAN LinkedIn Profile"
                  title="Mustafa Berk ASLAN LinkedIn"
                  className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500 text-slate-300 hover:text-cyan-400 transition-colors"
                >
                  <LinkedinIcon />
                </a>
                <a 
                  href={mailtoLink}
                  aria-label="Send E-mail to Mustafa Berk ASLAN"
                  title="E-mail Mustafa Berk ASLAN"
                  className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500 text-slate-300 hover:text-cyan-400 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Visual Card / Avatar / Tech Spec (5 Cols) */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="relative w-full max-w-md">
              
              {/* Outer Cyber Glow Box */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-cyan-500 via-indigo-600 to-purple-600 opacity-40 blur-xl group-hover:opacity-60 transition duration-1000 animate-pulse-glow" />
              
              {/* Glass Card Container */}
              <div className="relative rounded-3xl bg-slate-900/90 border border-cyan-500/30 overflow-hidden shadow-2xl p-6 backdrop-blur-xl">
                
                {/* Top header line */}
                <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-rose-500" />
                    <div className="w-3 h-3 rounded-full bg-amber-500" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500" />
                    <span className="ml-2 font-['JetBrains_Mono'] text-[11px] font-semibold text-slate-400">root@axionix-dev:~</span>
                  </div>
                  <div className="px-2.5 py-0.5 rounded bg-cyan-950/70 border border-cyan-500/40 text-cyan-300 text-[10px] font-['JetBrains_Mono'] font-bold">
                    ACTIVE SYS
                  </div>
                </div>

                {/* Profile Image & Axionix emblem overlay */}
                <div className="relative w-full h-64 sm:h-72 rounded-2xl overflow-hidden mb-5 bg-slate-950 group">
                  <img 
                    src="/images/profile-avatar.jpg" 
                    alt="Mustafa Berk ASLAN - Software Engineer" 
                    className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Axionix Badge Overlay */}
                  <div className="absolute top-3 right-3 bg-slate-950/90 border border-cyan-500/50 rounded-xl p-2.5 flex items-center gap-2 shadow-lg backdrop-blur-md">
                    <img src="/images/axionix-logo.png" alt="Axionix Logo" className="w-7 h-7 rounded object-cover" />
                    <div>
                      <span className="block font-['Outfit'] font-extrabold text-xs text-white uppercase tracking-wider">AXIONIX</span>
                      <span className="block text-[9px] font-['JetBrains_Mono'] text-cyan-400 font-semibold">ENTERPRISE</span>
                    </div>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent p-4 flex flex-col justify-end">
                    <h3 className="font-['Outfit'] text-lg font-bold text-white tracking-wide">Mustafa Berk ASLAN</h3>
                    <p className="font-['JetBrains_Mono'] text-xs text-cyan-400">Founder & Cloud Infrastructure Lead</p>
                  </div>
                </div>

                {/* Simulated Server Spec / Quick Stack */}
                <div className="grid grid-cols-2 gap-3 text-xs font-['JetBrains_Mono']">
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/90 flex flex-col justify-between">
                    <span className="text-slate-400 text-[10px] mb-1">HOSTING ENGINE</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5" /> Linux & Windows
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/90 flex flex-col justify-between">
                    <span className="text-slate-400 text-[10px] mb-1">CORE LANGUAGES</span>
                    <span className="text-cyan-400 font-bold flex items-center gap-1">
                      <span>TS / JS / Python / PHP</span>
                    </span>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>

        {/* Stats Section underneath Hero */}
        <div className="mt-16 sm:mt-20 pt-10 border-t border-slate-900 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((item, index) => (
            <div 
              key={index}
              className="p-5 rounded-2xl bg-slate-900/50 hover:bg-slate-900/90 border border-slate-800 hover:border-cyan-500/30 transition-all duration-300 shadow-md group"
            >
              <div className={`font-['Outfit'] text-3xl sm:text-4xl font-extrabold tracking-tight mb-1.5 ${item.color} group-hover:scale-105 transition-transform origin-left`}>
                {item.value}
              </div>
              <div className="font-['JetBrains_Mono'] text-xs sm:text-sm text-slate-400 font-medium leading-snug">
                {item.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
