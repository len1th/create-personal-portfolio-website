import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Server, Terminal, Globe, Cpu, CheckCircle2, Award, Zap } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const { lang, t } = useLanguage();

  const pillars = [
    {
      icon: Cpu,
      title: { tr: 'Axionix Kurucusu & Lider Mühendis', en: 'Founder of Axionix & Lead Engineer' },
      desc: { 
        tr: 'Berlin ve Adana ekseninde modern web uygulamaları, özel yazılımlar, bulut altyapıları ve otomasyon robotları tasarlamak amacıyla Axionix firmasını hayata geçirdim.', 
        en: 'Launched Axionix across Berlin and Adana paradigms to deliver custom software suites, zero-lag cloud architectures, and automated artificial intelligence integrations.' 
      },
      color: 'from-cyan-500/20 to-blue-600/20 border-cyan-500/40 text-cyan-400'
    },
    {
      icon: Server,
      title: { tr: 'Linux & Windows Server Uzmanlığı', en: 'Linux & Windows Server Authority' },
      desc: { 
        tr: 'Atlas Host Yöneticiliğinden gelen tecrübe ile istemci/sunucu mimarilerinde sırasıyla Debian/Ubuntu ve Windows Server 2022 sistemlerini %99.99 uptime kararlılığında koştururum.', 
        en: 'Armed with executive hosting operational discipline from Atlas Host, I administer Linux Debian/Ubuntu clusters and Windows Server environments with proven 99.99% reliability.' 
      },
      color: 'from-purple-500/20 to-indigo-600/20 border-purple-500/40 text-purple-400'
    },
    {
      icon: Terminal,
      title: { tr: 'Python Programlama & Otomasyon Botları', en: 'Python Programming & Automation Suites' },
      desc: { 
        tr: '2020 yılından beri serbest geliştirici olarak karmaşık web verilerini kurgulayan özel Python veri kazıma scriptleri, API entegrasyonları ve otomasyon motorları yazdım.', 
        en: 'Since 2020 as a veteran independent contractor, I have engineered complex Python automated scrapers, reactive data processing pipelines, and autonomous Discord/Telegram bots.' 
      },
      color: 'from-emerald-500/20 to-teal-600/20 border-emerald-500/40 text-emerald-400'
    },
    {
      icon: Globe,
      title: { tr: 'Modern Web Geliştirme & İstemci/Sunucu', en: 'Modern Web Architecture & Client/Server' },
      desc: { 
        tr: 'TypeScript, React.js, Node.js ve PHP kalkanlarıyla, veritabanı optimizasyonlu, mobil uyumlu ve siber güvenlik odaklı tam teşekküllü web platformları üretiyorum.', 
        en: 'Developing state-of-the-art web platforms utilizing TypeScript, React, Node.js, and PHP, secured with enterprise SSL policies and ultra-fast database indexing.' 
      },
      color: 'from-amber-500/20 to-orange-600/20 border-amber-500/40 text-amber-400'
    }
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-slate-900/40 border-y border-slate-900 relative overflow-hidden">
      {/* Background glow lines */}
      <div className="absolute -left-32 top-1/2 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -right-32 top-1/3 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/80 border border-cyan-500/30 text-cyan-400 font-['JetBrains_Mono'] text-xs font-semibold uppercase mb-3 shadow">
            <Award className="w-3.5 h-3.5" />
            <span>BIOGRAPHY &amp; VISION</span>
          </div>
          <h2 className="font-['Outfit'] font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-4">
            {t('about.title')}
          </h2>
          <p className="text-slate-400 text-base sm:text-lg font-['Inter']">
            {t('about.subtitle')}
          </p>
        </div>

        {/* Bio Detailed Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-16">
          
          {/* Left Summary Box (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between p-8 rounded-3xl bg-slate-950/80 border border-slate-800 shadow-xl space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
              <span className="w-3 h-3 rounded-full bg-cyan-500 animate-ping" />
              <span className="font-['JetBrains_Mono'] font-bold text-sm text-cyan-400">MUSTAFA BERK ASLAN // EXECUTIVE SUMMARY</span>
            </div>

            <div className="space-y-4 text-slate-300 font-['Inter'] text-base sm:text-lg leading-relaxed">
              <p className="border-l-4 border-cyan-500 pl-4 bg-cyan-950/20 py-1 font-semibold text-white">
                {t('about.p1')}
              </p>
              <p className="pl-4 border-l border-slate-700">
                {t('about.p2')}
              </p>
              <p className="pl-4 border-l border-cyan-500/50 text-slate-200 font-medium">
                {t('about.p3')}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-900 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-['JetBrains_Mono'] text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Berlin &amp; Adana Grid</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Hosting Manager Vet</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Axionix Enterprise</span>
              </div>
            </div>
          </div>

          {/* Right Highlights & Tech Mindset Card (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between p-8 rounded-3xl bg-gradient-to-b from-slate-900/90 to-slate-950/90 border border-cyan-500/30 shadow-xl">
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-['Outfit'] font-bold text-xl text-white">
                  {lang === 'tr' ? 'Teknik Mükemmeliyet İlkeleri' : 'Core Engineering Pillars'}
                </h3>
                <Zap className="w-6 h-6 text-amber-400 animate-bounce" />
              </div>

              <div className="space-y-4 font-['JetBrains_Mono'] text-xs sm:text-sm text-slate-300">
                <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between">
                  <span>Altyapı (Linux/Windows)</span>
                  <span className="text-emerald-400 font-bold">%99.99 Kararlılık</span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between">
                  <span>Sunucu &amp; Client/Server API</span>
                  <span className="text-cyan-400 font-bold">Gecikmesiz Senkron</span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between">
                  <span>Yapay Zekâ &amp; Otomasyon</span>
                  <span className="text-purple-400 font-bold">Aktif Entegrasyon</span>
                </div>
              </div>
            </div>

            <div className="mt-8 p-5 rounded-2xl bg-cyan-950/40 border border-cyan-500/40 text-center font-['Outfit']">
              <p className="text-sm font-extrabold text-cyan-300 mb-1">
                {lang === 'tr' ? '🚀 AXIONIX VİZYONU' : '🚀 THE AXIONIX VISION'}
              </p>
              <p className="text-xs text-slate-300 font-normal leading-relaxed">
                {lang === 'tr'
                  ? '"Geleceğin sistemleri parmak uçlarımızda yazılır, buluttaki sağlam temellerle yükselir."'
                  : '"Tomorrow\'s software ecosystems are codified at our fingertips and forged on resilient cloud foundations."'}
              </p>
            </div>
          </div>

        </div>

        {/* 4 Cards for Competencies */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div 
                key={idx}
                className={`p-6 rounded-2xl bg-gradient-to-br ${p.color} border bg-slate-950/90 hover:scale-[1.03] transition-all duration-300 shadow-lg flex flex-col justify-between group`}
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center mb-5 group-hover:border-cyan-400 transition-colors">
                    <Icon className="w-6 h-6 currentColor" />
                  </div>
                  <h4 className="font-['Outfit'] font-extrabold text-lg text-white mb-3 tracking-tight">
                    {p.title[lang]}
                  </h4>
                  <p className="text-slate-300 text-xs sm:text-sm font-['Inter'] leading-relaxed">
                    {p.desc[lang]}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center justify-between font-['JetBrains_Mono'] text-[11px] text-slate-400">
                  <span>ACTIVE PRODUCTION</span>
                  <span className="text-white font-bold">&gt;&gt;</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
