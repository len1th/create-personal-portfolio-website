import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { projectsData } from '../data/portfolioData';
import { ProjectItem } from '../types';
import { Code2, ExternalLink, Sparkles, Layers, ShieldCheck, X, CheckCircle } from 'lucide-react';

export const ProjectShowcase: React.FC = () => {
  const { lang, t } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider mb-2">
            <Layers className="w-4 h-4 text-purple-400" />
            <span>ENTERPRISE SOLUTIONS &amp; PROJECTS</span>
          </div>
          <h2 className="font-['Outfit'] font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            {t('projects.title')}
          </h2>
        </div>
        <p className="text-slate-400 text-sm sm:text-base max-w-md font-['Inter']">
          {t('projects.subtitle')}
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
        {projectsData.map((project) => (
          <div
            key={project.id}
            className="p-7 rounded-3xl bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-cyan-500/40 transition-all duration-300 shadow-xl flex flex-col justify-between group relative overflow-hidden"
          >
            {/* Ambient cyber border accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-cyan-500/10 via-purple-500/5 to-transparent pointer-events-none" />

            <div>
              {/* Category & Badge */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-['JetBrains_Mono'] font-bold bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                  {project.category[lang]}
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping shrink-0" title="Active & Deployed" />
              </div>

              {/* Title & Description */}
              <h3 className="font-['Outfit'] font-extrabold text-xl sm:text-2xl text-white mb-3 group-hover:text-cyan-400 transition-colors leading-tight">
                {project.title}
              </h3>
              <p className="text-slate-300 font-['Inter'] text-xs sm:text-sm leading-relaxed mb-6">
                {project.description[lang]}
              </p>

              {/* Metrics Box */}
              <div className="grid grid-cols-3 gap-2 py-3.5 px-3 bg-slate-950/80 rounded-2xl border border-slate-800 mb-6 text-center font-['JetBrains_Mono']">
                {project.stats.map((stat, i) => (
                  <div key={i} className="flex flex-col">
                    <span className="text-[10px] text-slate-400 truncate">{stat.label}</span>
                    <span className="text-cyan-400 font-extrabold text-sm mt-0.5">{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              {/* Tech stack Tags */}
              <div className="mb-6">
                <p className="text-[11px] font-['JetBrains_Mono'] font-bold text-slate-400 uppercase mb-2 flex items-center gap-1">
                  <Code2 className="w-3.5 h-3.5 text-purple-400" />
                  <span>{lang === 'tr' ? 'Mimari Bileşenler:' : 'Architectural Tech:'}</span>
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tItem, index) => (
                    <span
                      key={index}
                      className="px-2.5 py-1 rounded-lg bg-slate-950 text-slate-300 border border-slate-800 text-xs font-['JetBrains_Mono'] font-medium"
                    >
                      {tItem}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button to View Architecture */}
              <button
                onClick={() => setSelectedProject(project)}
                className="w-full py-3 px-4 rounded-xl bg-slate-950 hover:bg-cyan-500 hover:text-slate-950 text-cyan-400 border border-cyan-500/40 font-['Outfit'] font-extrabold text-xs tracking-wide uppercase transition-all duration-200 flex items-center justify-center gap-2 shadow-sm group-hover:border-cyan-400"
              >
                <span>{t('projects.inspect')}</span>
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* Interactive Modal for Architecture Deep-Dive */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-slate-900 border border-cyan-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-y-auto max-h-[90vh] text-left">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-xs font-['JetBrains_Mono'] text-cyan-400 mb-2">
              <Sparkles className="w-4 h-4 animate-bounce" />
              <span>SYSTEM ARCHITECTURE BLUEPRINT</span>
            </div>

            <h3 className="font-['Outfit'] font-extrabold text-2xl sm:text-3xl text-white mb-4 pr-8">
              {selectedProject.title}
            </h3>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-slate-300 text-xs sm:text-sm font-['Inter'] mb-6 leading-relaxed">
              {selectedProject.description[lang]}
            </div>

            <div className="space-y-4 font-['JetBrains_Mono']">
              <h4 className="text-sm font-bold text-emerald-400 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5" />
                <span>{lang === 'tr' ? 'Ağ & Altyapı İşleyiş Şeması:' : 'Network & System Pipeline:'}</span>
              </h4>

              <div className="space-y-2.5 text-xs text-slate-300">
                {selectedProject.architecture.map((arch, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-slate-950/90 border-l-4 border-cyan-500 flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{arch}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-800 flex items-center justify-between text-xs font-['JetBrains_Mono'] text-slate-400">
              <span>DESIGNED BY MUSTAFA BERK ASLAN (@AXIONIX)</span>
              <button
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold"
              >
                {lang === 'tr' ? 'Kapat' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
