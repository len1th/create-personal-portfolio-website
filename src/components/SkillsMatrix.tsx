import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { skillCategoriesData } from '../data/portfolioData';
import { Code2, Server, Globe, Shield, Search, Zap } from 'lucide-react';

export const SkillsMatrix: React.FC = () => {
  const { lang, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'server': return Server;
      case 'code': return Code2;
      case 'globe': return Globe;
      case 'shield': return Shield;
      default: return Code2;
    }
  };

  const allSkills = skillCategoriesData.flatMap(cat => 
    cat.skills.map(skill => ({ ...skill, categoryTitle: cat.name[lang], catId: cat.id, catIcon: cat.iconName }))
  );

  const filteredSkills = allSkills.filter(skill => {
    const matchesCat = selectedCategory === 'all' || skill.catId === selectedCategory;
    const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          skill.description[lang].toLowerCase().includes(searchQuery.toLowerCase()) ||
                          skill.experience.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <section id="skills" className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider mb-2">
            <Zap className="w-4 h-4 text-amber-400 animate-pulse" />
            <span>THE TECHNICAL ARSENAL</span>
          </div>
          <h2 className="font-['Outfit'] font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-3">
            {t('skills.title')}
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-xl font-['Inter']">
            {t('skills.subtitle')}
          </p>
        </div>

        {/* Real-time Search Box */}
        <div className="w-full lg:w-80 relative shrink-0">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('skills.search')}
            className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-900 border border-slate-800 focus:border-cyan-500/80 text-white font-['JetBrains_Mono'] text-xs focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-all shadow-inner placeholder:text-slate-500"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white font-['JetBrains_Mono'] text-xs"
            >
              [✕]
            </button>
          )}
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-slate-900 overflow-x-auto">
        <button
          onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-['Outfit'] font-extrabold transition-all shrink-0 ${
            selectedCategory === 'all'
              ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/25'
              : 'bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-900 border border-slate-800'
          }`}
        >
          🌟 {t('skills.all')} ({allSkills.length})
        </button>
        {skillCategoriesData.map(cat => {
          const Icon = getCategoryIcon(cat.iconName);
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-['Outfit'] font-extrabold transition-all flex items-center gap-2 shrink-0 ${
                selectedCategory === cat.id
                  ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/25'
                  : 'bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-900 border border-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{cat.name[lang]}</span>
              <span className="px-1.5 py-0.5 rounded bg-slate-950/60 text-[11px] font-['JetBrains_Mono']">
                {cat.skills.length}
              </span>
            </button>
          );
        })}
      </div>

      {/* Skills Matrix Grid */}
      {filteredSkills.length === 0 ? (
        <div className="p-16 rounded-3xl bg-slate-900/30 border border-slate-800 text-center font-['JetBrains_Mono'] text-slate-400 space-y-3">
          <p className="text-lg font-bold text-amber-400">⚠️ Sonuç Bulunamadı / No Tech Found</p>
          <p className="text-xs">'{searchQuery}' terimine uyan bir yetenek listede görünmedi.</p>
          <button
            onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
            className="px-4 py-2 bg-slate-800 text-cyan-400 hover:bg-slate-700 rounded-xl text-xs font-bold transition-all"
          >
            Filtreleri Sıfırla / Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, index) => {
            const Icon = getCategoryIcon(skill.catIcon);
            return (
              <div
                key={index}
                className="p-6 rounded-3xl bg-slate-900/50 hover:bg-slate-900/90 border border-slate-800 hover:border-cyan-500/40 transition-all duration-300 shadow-xl flex flex-col justify-between group"
              >
                <div>
                  {/* Top line with Category Badge and Experience */}
                  <div className="flex items-center justify-between gap-2 border-b border-slate-800/80 pb-3 mb-4 text-xs font-['JetBrains_Mono']">
                    <span className="flex items-center gap-1 text-slate-400 truncate">
                      <Icon className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span className="truncate">{skill.categoryTitle.split(',')[0]}</span>
                    </span>
                    <span className="px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-500/30 shrink-0 text-[11px]">
                      {skill.experience}
                    </span>
                  </div>

                  {/* Skill Name & Level Counter */}
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h4 className="font-['Outfit'] font-extrabold text-lg sm:text-xl text-white group-hover:text-cyan-400 transition-colors">
                      {skill.name}
                    </h4>
                    <span className="font-['JetBrains_Mono'] font-extrabold text-sm sm:text-base text-cyan-400 bg-cyan-950/80 px-2 py-0.5 rounded-lg border border-cyan-500/30 shrink-0">
                      {skill.level}%
                    </span>
                  </div>

                  {/* Visual Mastery Bar */}
                  <div className="w-full h-2.5 rounded-full bg-slate-950 overflow-hidden border border-slate-800 mb-4 p-[1px]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-500 transform transition-all duration-1000 ease-out group-hover:brightness-125"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>

                  {/* Description */}
                  <p className="text-slate-300 font-['Inter'] text-xs sm:text-sm leading-relaxed mb-4">
                    {skill.description[lang]}
                  </p>
                </div>

                {/* Footer Tag */}
                <div className="pt-3 border-t border-slate-800/60 flex items-center justify-between text-[11px] font-['JetBrains_Mono'] text-slate-400">
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span>VERIFIED MASTERY</span>
                  </span>
                  {skill.featured && (
                    <span className="text-amber-300 font-bold">★ CORE COMPETENCY</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

    </section>
  );
};
