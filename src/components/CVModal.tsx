import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { experiencesData, educationData, skillCategoriesData } from '../data/portfolioData';
import { Printer, X, ShieldCheck, Mail, MapPin, Globe } from 'lucide-react';
import { contactLinks } from '../data/contactLinks';

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CVModal: React.FC<CVModalProps> = ({ isOpen, onClose }) => {
  const { lang, t } = useLanguage();

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-cyan-500/40 rounded-3xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden text-left font-['Inter']">
        
        {/* Modal Toolbar */}
        <div className="p-4 sm:p-6 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2 font-['JetBrains_Mono'] text-xs text-cyan-400 font-extrabold">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
            <span className="truncate">{t('cv.title')}</span>
          </div>
          
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-['Outfit'] font-extrabold text-xs flex items-center gap-2 shadow-md transition-all active:scale-95"
            >
              <Printer className="w-4 h-4" />
              <span className="hidden sm:inline">{t('cv.downloadBtn')}</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800"
              aria-label={t('cv.close')}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Content Container */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8 bg-slate-900 text-slate-200 print:bg-white print:text-black">
          
          {/* Header */}
          <div className="border-b-2 border-cyan-500/50 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-['Outfit'] font-extrabold text-3xl sm:text-4xl text-white print:text-black tracking-tight">
                Mustafa Berk ASLAN
              </h2>
              <p className="font-['JetBrains_Mono'] font-bold text-base text-cyan-400 print:text-cyan-700 mt-1">
                Founder of Axionix | Software Engineer | Cloud Infrastructure | Linux &amp; Windows Server
              </p>
            </div>
            <div className="font-['JetBrains_Mono'] text-xs space-y-1.5 text-slate-400 print:text-slate-700 shrink-0">
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-rose-500" />
                <span>Berlin, Germany &amp; Adana, Turkey</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                <span>{contactLinks.email}</span>
              </p>
              <p className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-emerald-400" />
                <span>axionix enterprise operations</span>
              </p>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="space-y-2">
            <h3 className="font-['Outfit'] font-extrabold text-lg uppercase tracking-wider text-white print:text-black border-l-4 border-cyan-500 pl-3">
              {lang === 'tr' ? 'Profesyonel Özet' : 'Executive Summary'}
            </h3>
            <p className="text-sm text-slate-300 print:text-slate-800 leading-relaxed">
              {t('about.p1')} {t('about.p2')} {t('about.p3')}
            </p>
          </div>

          {/* Work Experience */}
          <div className="space-y-6">
            <h3 className="font-['Outfit'] font-extrabold text-lg uppercase tracking-wider text-white print:text-black border-l-4 border-cyan-500 pl-3">
              {lang === 'tr' ? 'Profesyonel İş Deneyimim' : 'Professional Work Experience'}
            </h3>

            <div className="space-y-6">
              {experiencesData.map((exp) => (
                <div key={exp.id} className="space-y-2 border-b border-slate-800/80 pb-5 print:border-slate-300">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between text-sm">
                    <span className="font-bold text-white print:text-black text-base font-['Outfit']">
                      {exp.role[lang]} — <strong className="text-purple-400 print:text-purple-700">{exp.company[lang]}</strong>
                    </span>
                    <span className="font-['JetBrains_Mono'] text-xs text-slate-400 print:text-slate-600 font-semibold">
                      {exp.date[lang]} ({exp.duration[lang]}) • {exp.location[lang]}
                    </span>
                  </div>

                  <ul className="list-disc pl-5 text-xs text-slate-300 print:text-slate-700 space-y-1 leading-relaxed">
                    {exp.description[lang].map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>

                  <p className="font-['JetBrains_Mono'] text-[11px] text-cyan-400 print:text-cyan-800 pt-1">
                    <strong>Teknikler &amp; Araçlar:</strong> {exp.skills.join(' • ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="space-y-4">
            <h3 className="font-['Outfit'] font-extrabold text-lg uppercase tracking-wider text-white print:text-black border-l-4 border-cyan-500 pl-3">
              {lang === 'tr' ? 'Eğitim ve Altyapı' : 'Education and Training'}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {educationData.map((edu) => (
                <div key={edu.id} className="p-4 rounded-2xl bg-slate-950 print:bg-slate-100 border border-slate-800 print:border-slate-300 space-y-1 text-xs">
                  <span className="font-bold text-white print:text-black text-sm block">{edu.school}</span>
                  <span className="text-amber-300 print:text-amber-800 font-semibold block">{edu.field[lang]}</span>
                  <span className="text-slate-400 print:text-slate-600 block">{edu.period}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Skills */}
          <div className="space-y-3">
            <h3 className="font-['Outfit'] font-extrabold text-lg uppercase tracking-wider text-white print:text-black border-l-4 border-cyan-500 pl-3">
              {lang === 'tr' ? 'Uzmanlaşılmış Beceriler Matrixi' : 'Core Technological Arsenal'}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {skillCategoriesData.map((cat) => (
                <div key={cat.id} className="space-y-1 text-xs">
                  <span className="font-['JetBrains_Mono'] font-bold text-cyan-400 print:text-cyan-800 block">
                    ● {cat.name[lang]}
                  </span>
                  <p className="text-slate-300 print:text-slate-700 font-['JetBrains_Mono'] leading-relaxed">
                    {cat.skills.map(s => s.name.split(' ')[0]).join(' • ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-6 text-center border-t border-slate-800 print:border-slate-300 font-['JetBrains_Mono'] text-[11px] text-slate-500">
            © {new Date().getFullYear()} Mustafa Berk ASLAN — Founder &amp; Systems Engineer @ Axionix. All rights reserved.
          </div>

        </div>

      </div>
    </div>
  );
};
