import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { experiencesData } from '../data/portfolioData';
import { Briefcase, Calendar, MapPin, CheckCircle2, ShieldAlert } from 'lucide-react';

export const ExperienceTimeline: React.FC = () => {
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<string>('all');

  const filteredExperiences = activeTab === 'all' 
    ? experiencesData 
    : experiencesData.filter(exp => exp.id === activeTab);

  return (
    <section id="experience" className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider mb-2">
            <Briefcase className="w-4 h-4" />
            <span>PROFESSIONAL TRACK RECORD</span>
          </div>
          <h2 className="font-['Outfit'] font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            {t('exp.title')}
          </h2>
        </div>
        
        {/* Filter Toolbar */}
        <div className="flex flex-wrap items-center gap-2 bg-slate-900 p-1.5 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-['JetBrains_Mono'] font-bold transition-all ${
              activeTab === 'all'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            {lang === 'tr' ? '🔥 Tüm Kariyer' : '🔥 All Careers'}
          </button>
          {experiencesData.map((exp) => (
            <button
              key={exp.id}
              onClick={() => setActiveTab(exp.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-['JetBrains_Mono'] font-bold transition-all flex items-center gap-1.5 ${
                activeTab === exp.id
                  ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <span>{exp.logoText}</span>
              <span className="hidden sm:inline">- {exp.company[lang].split(' ')[0]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Timeline Layout */}
      <div className="relative border-l-2 border-cyan-500/30 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-12">
        {filteredExperiences.map((item) => (
          <div 
            key={item.id} 
            className="relative group animate-fadeIn"
          >
            {/* Timeline Node Ring */}
            <span className="absolute -left-[35px] sm:-left-[51px] top-1.5 w-7 h-7 rounded-full bg-slate-950 border-4 border-cyan-500 flex items-center justify-center shadow-lg group-hover:scale-125 group-hover:border-emerald-400 transition-all duration-300">
              <span className="w-2 h-2 rounded-full bg-cyan-400 group-hover:bg-emerald-300 animate-pulse" />
            </span>

            {/* Content Card */}
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/60 hover:bg-slate-900/90 border border-slate-800 hover:border-cyan-500/40 transition-all duration-300 shadow-xl backdrop-blur-md">
              
              {/* Card Header: Role & Company Logo */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-6 mb-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="px-3 py-1 rounded-full text-xs font-['JetBrains_Mono'] font-bold bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                      {item.type[lang]}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-['JetBrains_Mono'] font-bold bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                      ⏱ {item.duration[lang]}
                    </span>
                  </div>
                  <h3 className="font-['Outfit'] font-extrabold text-2xl sm:text-3xl text-white tracking-tight group-hover:text-cyan-400 transition-colors">
                    {item.role[lang]}
                  </h3>
                  <p className="font-['JetBrains_Mono'] text-sm sm:text-base font-semibold text-purple-300 mt-1">
                    🏢 {item.company[lang]}
                  </p>
                </div>

                {/* Date and Location Badge */}
                <div className="flex flex-col sm:items-end text-xs sm:text-sm font-['JetBrains_Mono'] text-slate-400 space-y-1 shrink-0 bg-slate-950/70 p-3.5 rounded-2xl border border-slate-800/80">
                  <div className="flex items-center gap-1.5 text-slate-200 font-bold">
                    <Calendar className="w-4 h-4 text-cyan-400" />
                    <span>{item.date[lang]}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <MapPin className="w-4 h-4 text-rose-400" />
                    <span>{item.location[lang]}</span>
                  </div>
                </div>
              </div>

              {/* Responsibilities bullet points */}
              <div className="space-y-3 mb-8">
                <p className="font-['JetBrains_Mono'] text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  {lang === 'tr' ? 'ÖNE ÇIKAN YÜKÜMLÜLÜKLER & BAŞARILAR:' : 'KEY RESPONSIBILITIES & OPERATIONAL SUCCESS:'}
                </p>
                {item.description[lang].map((point, index) => (
                  <div key={index} className="flex items-start gap-3 text-slate-300 text-sm sm:text-base leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              {/* Skills Tags Matrix */}
              <div className="pt-6 border-t border-slate-800/80">
                <p className="font-['JetBrains_Mono'] text-xs font-bold text-cyan-400 mb-3 flex items-center gap-1.5">
                  <span>🛠 {lang === 'tr' ? 'KULLANILAN TEKNİK ALTYAPI & YETENEKLER:' : 'APPLIED TECHNOLOGIES & COMPETENCIES:'}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {item.skills.map((skill, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 hover:border-cyan-500/60 text-slate-300 hover:text-white font-['JetBrains_Mono'] text-xs font-medium transition-all shadow-sm"
                    >
                      #{skill}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* Quick Summary footnote */}
      <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-cyan-950/40 via-purple-950/30 to-indigo-950/40 border border-cyan-500/30 text-center flex flex-col sm:flex-row items-center justify-between gap-4 font-['JetBrains_Mono']">
        <div className="flex items-center gap-3">
          <ShieldAlert className="w-6 h-6 text-cyan-400 shrink-0 animate-bounce" />
          <span className="text-slate-200 font-medium text-xs sm:text-sm text-left">
            {lang === 'tr'
              ? 'Mevcutta hem Kendi İşim Axionix liderliğinde kurumsal altyapı hizmeti üretiyor, hem de seçkin freelance projelerde üstün yazılım mimarileri uyguluyorum.'
              : 'Currently leading enterprise infrastructures at Axionix while contracting high-tier client freelance software engineering missions.'}
          </span>
        </div>
        <a 
          href="#contact" 
          className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shrink-0 shadow-md transition-all"
        >
          {lang === 'tr' ? 'Proje Teklifi Gönder' : 'Request Collaboration'}
        </a>
      </div>

    </section>
  );
};
