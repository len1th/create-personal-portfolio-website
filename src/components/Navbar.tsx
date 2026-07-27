import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Terminal, Server, Shield, Cpu, Code2, Menu, X, Globe, ExternalLink, FileText } from 'lucide-react';
import { contactLinks } from '../data/contactLinks';

interface NavbarProps {
  onOpenQuickTerminal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuickTerminal }) => {
  const { lang, toggleLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav.about'), href: '#about', icon: Shield },
    { name: t('nav.terminal'), href: '#terminal', icon: Terminal, highlight: true },
    { name: t('nav.cloudLab'), href: '#cloud-lab', icon: Server, badge: 'LIVE' },
    { name: t('nav.experience'), href: '#experience', icon: Cpu },
    { name: t('nav.skills'), href: '#skills', icon: Code2 },
    { name: t('nav.projects'), href: '#projects', icon: ExternalLink },
    { name: t('nav.contact'), href: '#contact', icon: Globe },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-slate-950/90 backdrop-blur-md py-3.5 border-b border-cyan-500/20 shadow-xl shadow-black/60' 
        : 'bg-gradient-to-b from-slate-950 via-slate-950/80 to-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & Status Badge */}
          <div className="flex items-center gap-3">
            <a href="#" className="flex items-center gap-3 group">
              <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 p-[1px] shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-400/40 transition-all">
                <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center font-['Outfit'] font-extrabold text-xl tracking-tight text-white group-hover:text-cyan-400 transition-colors">
                  MB<span className="text-cyan-400 group-hover:text-white transition-colors">A</span>
                </div>
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-slate-950 animate-pulse" />
              </div>
              <div>
                <span className="font-['Outfit'] font-bold text-lg text-slate-100 tracking-wide block group-hover:text-cyan-400 transition-colors">
                  Mustafa Berk ASLAN
                </span>
                <span className="text-xs font-['JetBrains_Mono'] text-cyan-400 font-medium hidden sm:block">
                  Founder of Axionix • Cloud & Software Sys
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-2 rounded-lg text-xs font-medium tracking-wide transition-all duration-200 flex items-center gap-1.5 ${
                    link.highlight
                      ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 hover:bg-cyan-500/20 shadow-sm shadow-cyan-500/10'
                      : 'text-slate-300 hover:text-cyan-400 hover:bg-slate-900/60'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{link.name}</span>
                  {link.badge && (
                    <span className="px-1.5 py-0.5 text-[9px] font-bold bg-emerald-500/20 text-emerald-400 rounded-full border border-emerald-500/30 animate-pulse">
                      {link.badge}
                    </span>
                  )}
                </a>
              );
            })}
          </nav>

          {/* Actions: TR/EN & CV Modal */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Language Toggle Button */}
            <button
              onClick={toggleLang}
              className="px-3 py-2 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-700 hover:border-cyan-500/50 text-slate-200 text-xs font-['JetBrains_Mono'] font-bold tracking-wider uppercase flex items-center gap-1.5 transition-all shadow-sm group"
              title="Dili Değiştir / Switch Language"
            >
              <Globe className="w-3.5 h-3.5 text-cyan-400 group-hover:rotate-45 transition-transform" />
              <span>{lang === 'tr' ? '🇹🇷 TR' : '🇬🇧 EN'}</span>
            </button>

            {/* Resume Button */}
            <a
              href={contactLinks.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-['Outfit'] font-bold text-xs tracking-wide shadow-md shadow-cyan-500/25 flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95"
            >
              <FileText className="w-3.5 h-3.5 text-slate-950 font-bold" />
              <span>{t('nav.resume')}</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={toggleLang}
              className="px-2.5 py-1.5 rounded-lg bg-slate-900 text-slate-200 border border-slate-700 font-['JetBrains_Mono'] text-xs font-bold sm:hidden"
            >
              {lang === 'tr' ? 'TR' : 'EN'}
            </button>
            
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 text-cyan-400" />}
            </button>
          </div>

        </div>
      </div>

      {/* Live Status Bar snippet at the bottom of header */}
      <div className="w-full bg-gradient-to-r from-cyan-950/40 via-blue-950/30 to-indigo-950/40 border-y border-cyan-500/10 py-1 text-center font-['JetBrains_Mono'] text-[11px] text-slate-300 hidden md:flex items-center justify-center gap-6 shadow-inner">
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-ping" />
          <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block -ml-4" />
          <strong className="text-emerald-400">AXIONIX CLOUD NETWORK:</strong> {t('nav.serverStatus')}
        </span>
        <span className="text-slate-600">|</span>
        <span className="flex items-center gap-1.5 text-slate-300">
          <span className="text-cyan-400 font-bold">● Node Locations:</span> Berlin (DE) & Izmit / Adana (TR)
        </span>
        <span className="text-slate-600">|</span>
        <button 
          onClick={onOpenQuickTerminal}
          className="text-cyan-400 underline hover:text-cyan-300 font-bold cursor-pointer transition-colors flex items-center gap-1"
        >
          <Terminal className="w-3 h-3" /> [&gt;_ Launch Fast Terminal]
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-950/95 backdrop-blur-xl border-b border-cyan-500/30 px-4 py-6 shadow-2xl animate-fadeIn">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-3 rounded-xl bg-slate-900/70 hover:bg-cyan-500/10 border border-slate-800/80 hover:border-cyan-500/40 text-slate-200 font-medium flex items-center gap-3 transition-colors"
                >
                  <Icon className="w-5 h-5 text-cyan-400" />
                  <span className="text-base font-['Outfit']">{link.name}</span>
                  {link.badge && (
                    <span className="ml-auto px-2 py-0.5 text-xs font-bold bg-emerald-500/20 text-emerald-400 rounded-full">
                      {link.badge}
                    </span>
                  )}
                </a>
              );
            })}
            <div className="mt-4 pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
              <a
                href={contactLinks.cv}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-['Outfit'] font-bold rounded-xl text-sm shadow-md shadow-cyan-500/30 flex items-center justify-center gap-2"
              >
                <FileText className="w-4 h-4" />
                <span>{t('nav.resume')}</span>
              </a>
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenQuickTerminal(); }}
                className="px-4 py-3 bg-slate-900 border border-cyan-500/40 text-cyan-400 font-['JetBrains_Mono'] font-bold rounded-xl text-xs flex items-center justify-center gap-2"
              >
                <Terminal className="w-4 h-4" />
                <span>&gt;_ CLI</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
