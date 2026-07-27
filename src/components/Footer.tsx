import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ArrowUp, Terminal, Shield, Server } from 'lucide-react';

interface FooterProps {
  onOpenQuickTerminal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenQuickTerminal }) => {
  const { lang } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-900 text-slate-400 font-['Inter'] py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-10 border-b border-slate-900">
          
          {/* Logo & Description */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-3 mb-2">
              <img src="/images/axionix-logo.png" alt="Axionix Enterprise Logo" className="w-8 h-8 rounded-lg object-cover" />
              <span className="font-['Outfit'] font-extrabold text-2xl text-white tracking-tight">
                Mustafa Berk <span className="text-cyan-400">ASLAN</span>
              </span>
            </div>
            <p className="font-['JetBrains_Mono'] text-xs text-slate-500 max-w-md">
              Founder of Axionix | Software Engineer | Cloud Infrastructure | Linux &amp; Windows Server
            </p>
          </div>

          {/* Shortcuts & Back to top */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={onOpenQuickTerminal}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-cyan-500/30 text-cyan-400 font-['JetBrains_Mono'] font-bold text-xs flex items-center gap-2 transition-all shadow"
            >
              <Terminal className="w-4 h-4" />
              <span>{lang === 'tr' ? 'Terminali Aç (>_)' : 'Launch CLI (>_)'}</span>
            </button>

            <a
              href="#cloud-lab"
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-emerald-500/40 text-slate-300 hover:text-emerald-400 font-['Outfit'] font-bold text-xs flex items-center gap-2 transition-all shadow"
            >
              <Server className="w-4 h-4" />
              <span>{lang === 'tr' ? 'Sunucu Lab' : 'Server Lab'}</span>
            </a>

            <button
              onClick={scrollToTop}
              className="p-3 rounded-xl bg-gradient-to-r from-cyan-500 to-sky-600 text-slate-950 font-bold hover:scale-105 transition-all shadow-md shadow-cyan-500/25"
              aria-label="Back to top"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-['JetBrains_Mono'] text-xs text-slate-500 text-center sm:text-left">
          <div className="flex items-center gap-1.5">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span>© {new Date().getFullYear()} Mustafa Berk ASLAN (@Axionix). {lang === 'tr' ? 'Tüm Hakları Saklıdır.' : 'All Rights Reserved.'}</span>
          </div>

          <div className="flex items-center gap-1 text-slate-500">
            <span>Built with React &amp; Tailwind • Engineered for High-Performance Uptime</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
