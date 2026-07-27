import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { educationData } from '../data/portfolioData';
import { GraduationCap, BookOpen, Sparkles } from 'lucide-react';

export const EducationSection: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <section id="education" className="py-16 bg-slate-950 border-y border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-cyan-400 font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider mb-2">
            <GraduationCap className="w-4 h-4" />
            <span>ACADEMIC ROOTS &amp; SOFTWARE DISCIPLINE</span>
          </div>
          <h2 className="font-['Outfit'] font-extrabold text-3xl sm:text-4xl text-white tracking-tight mb-3">
            {t('edu.title')}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-['Inter']">
            {t('edu.subtitle')}
          </p>
        </div>

        {/* Education Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {educationData.map((edu) => (
            <div 
              key={edu.id}
              className="p-8 rounded-3xl bg-slate-900/50 hover:bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 transition-all duration-300 shadow-xl flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
                  <span className="px-3 py-1 rounded-full text-xs font-['JetBrains_Mono'] font-bold bg-cyan-950/80 text-cyan-300 border border-cyan-500/30">
                    🎓 {edu.period}
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-['JetBrains_Mono'] font-extrabold bg-purple-950 text-purple-300 uppercase">
                    {edu.status[lang].split('&')[0]}
                  </span>
                </div>

                <h3 className="font-['Outfit'] font-extrabold text-xl sm:text-2xl text-white mb-2 group-hover:text-cyan-400 transition-colors">
                  {edu.school}
                </h3>
                
                <p className="font-['JetBrains_Mono'] text-sm font-medium text-amber-300 mb-6 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 shrink-0" />
                  <span>{edu.field[lang]}</span>
                </p>

                {/* Acquired Technical Fundamentals */}
                <div className="space-y-2">
                  <p className="text-xs font-['JetBrains_Mono'] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{lang === 'tr' ? 'Kazandığı Özel Kompetanslar:' : 'Mastered Technical Foundations:'}</span>
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {edu.skills.map((s, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 text-xs font-['JetBrains_Mono'] font-medium"
                      >
                        ⚡ {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-800/60 flex items-center justify-between text-[11px] font-['JetBrains_Mono'] text-slate-400">
                <span>SYSTEM &amp; SOFTWARE ROADMAP</span>
                <span className="text-emerald-400 font-bold">● SUCCESSFUL</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
