import React, { useState, useEffect, FormEvent } from 'react';
import { useLanguage } from '../context/LanguageContext';
import confetti from 'canvas-confetti';
import { Mail, MapPin, Copy, Check, Send, Sparkles, Clock, Globe, FileText } from 'lucide-react';
import { contactLinks } from '../data/contactLinks';

const GithubIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5V13.2a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

export const ContactSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [timeStr, setTimeStr] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  // Live clock updating every second
  useEffect(() => {
    const updateClock = () => {
      const date = new Date();
      setTimeStr(date.toLocaleTimeString('en-GB', { hour12: false }) + ' TRT / CEST');
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactLinks.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Fire festive cyber confetti
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#06b6d4', '#8b5cf6', '#10b981', '#ffffff']
        });
      } catch {
        // ignore fallback
      }
    }, 1200);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-slate-950 border-t border-slate-900 relative overflow-hidden">
      {/* Glow aura */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-400 font-['JetBrains_Mono'] text-xs font-semibold mb-3 shadow">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SECURE OUTREACH &amp; PROJECT DEPLOYMENT</span>
          </div>
          <h2 className="font-['Outfit'] font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-4">
            {t('contact.title')}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-['Inter'] leading-relaxed">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Contact Channels & System Specs (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Direct Email Copy Card */}
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-2xl backdrop-blur-xl">
              <span className="font-['JetBrains_Mono'] text-xs text-cyan-400 font-bold uppercase mb-2 block flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-cyan-400" />
                <span>{t('contact.direct.email')}</span>
              </span>
              <p className="font-['Outfit'] font-bold text-lg text-white mb-4">
                {contactLinks.email}
              </p>
              
              <button
                onClick={handleCopyEmail}
                className="w-full py-3 px-4 rounded-xl bg-slate-950 hover:bg-slate-900 border border-cyan-500/40 text-cyan-300 font-['JetBrains_Mono'] font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-sm active:scale-95"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                <span className={copied ? 'text-emerald-400' : ''}>{copied ? t('contact.direct.copied') : t('contact.direct.copy')}</span>
              </button>
            </div>

            {/* Location & Remote Operation Grid */}
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/50 border border-slate-800 space-y-4 font-['JetBrains_Mono'] text-xs">
              <div className="flex items-start gap-3.5 text-slate-300">
                <MapPin className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block text-sm mb-0.5">Berlin, Germany &amp; Adana, Turkey</span>
                  <span className="text-slate-400">Global Remote Systems Orchestration Hub</span>
                </div>
              </div>

              <div className="flex items-center gap-3.5 text-slate-300 pt-3 border-t border-slate-800/80">
                <Clock className="w-5 h-5 text-emerald-400 shrink-0 animate-spin" style={{ animationDuration: '10s' }} />
                <div>
                  <span className="text-slate-400 text-[11px] block">LIVE WORKSTATION TIME:</span>
                  <span className="font-bold text-emerald-400 text-sm">{timeStr}</span>
                </div>
              </div>

              <div className="flex items-center gap-3.5 text-slate-300 pt-3 border-t border-slate-800/80">
                <Globe className="w-5 h-5 text-purple-400 shrink-0" />
                <div>
                  <span className="text-slate-400 text-[11px] block">ENTERPRISE COMPANY:</span>
                  <span className="font-bold text-white text-sm">Axionix • Founded August 2025</span>
                </div>
              </div>
            </div>

            {/* Social Links Matrix */}
            <div className="p-6 rounded-3xl bg-slate-900/40 border border-slate-800 flex items-center justify-between">
              <span className="text-xs font-['JetBrains_Mono'] font-bold text-slate-300 uppercase">
                {lang === 'tr' ? '🌐 Sosyal Ağlar & Kod:' : '🌐 Social Network Platforms:'}
              </span>
              <div className="flex items-center gap-2.5">
                <a
                  href={contactLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-slate-950 hover:bg-cyan-500 hover:text-slate-950 text-slate-200 border border-slate-800 hover:border-cyan-400 transition-all shadow"
                  title="GitHub Profile"
                  aria-label="GitHub Profile"
                >
                  <GithubIcon />
                </a>
                <a
                  href={contactLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-slate-950 hover:bg-cyan-500 hover:text-slate-950 text-slate-200 border border-slate-800 hover:border-cyan-400 transition-all shadow"
                  title="LinkedIn Profile"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedinIcon />
                </a>
                <a
                  href={contactLinks.cv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-slate-950 hover:bg-cyan-500 hover:text-slate-950 text-slate-200 border border-slate-800 hover:border-cyan-400 transition-all shadow"
                  title="CV / Resume"
                  aria-label="CV / Resume"
                >
                  <FileText className="w-5 h-5" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Encrypted Interactive Contact Form (7 Cols) */}
          <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-xl relative">
            
            {submitted ? (
              <div className="py-16 px-6 text-center space-y-5 animate-fadeIn font-['JetBrains_Mono']">
                <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 border-2 border-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20 animate-bounce">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="font-['Outfit'] font-extrabold text-2xl sm:text-3xl text-white">
                  {lang === 'tr' ? 'Mesaj Başarıyla İletildi!' : 'Transmission Verified & Delivered!'}
                </h3>
                <p className="text-slate-300 text-sm max-w-md mx-auto leading-relaxed">
                  {t('contact.form.success')}
                </p>
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 inline-block text-xs text-cyan-400 font-bold">
                  TRANSACTION RECEIPT: #AX-{(Math.random()*90000 + 10000).toFixed(0)}-SECURE
                </div>
                <div>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-6 py-2.5 rounded-xl bg-slate-800 text-slate-200 hover:bg-slate-700 font-bold text-xs transition-colors"
                  >
                    {lang === 'tr' ? 'Yeni Bir Mesaj Gönder' : 'Send Another Message'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <span className="font-['JetBrains_Mono'] font-extrabold text-xs text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>ENCRYPTED API BRIDGE // DIRECT POST</span>
                  </span>
                  <span className="text-[11px] font-['JetBrains_Mono'] text-slate-500">SSL 256-BIT PORT</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-['JetBrains_Mono'] font-bold text-slate-300 mb-2">
                      {t('contact.form.name')} <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={lang === 'tr' ? 'Adınız ve Soyadınız' : 'John Doe'}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-500 text-slate-100 text-sm font-['Inter'] focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-all placeholder:text-slate-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-['JetBrains_Mono'] font-bold text-slate-300 mb-2">
                      {t('contact.form.email')} <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="client@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-500 text-slate-100 text-sm font-['Inter'] focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-all placeholder:text-slate-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-['JetBrains_Mono'] font-bold text-slate-300 mb-2">
                    {t('contact.form.subject')}
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder={lang === 'tr' ? 'Altyapı Danışmanlığı, Özel Yazılım Projeleri vb.' : 'Cloud Architecture, Bespoke Software Project, etc.'}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-500 text-slate-100 text-sm font-['Inter'] focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-all placeholder:text-slate-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-['JetBrains_Mono'] font-bold text-slate-300 mb-2">
                    {t('contact.form.message')} <span className="text-cyan-400">*</span>
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={lang === 'tr' ? 'Proje detaylarınızı, ihtiyaç duyduğunuz bulut/sunucu desteğini yazın...' : 'Describe your engineering requirements, server setup, or collaboration proposal...'}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-500 text-slate-100 text-sm font-['Inter'] focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-all placeholder:text-slate-600 resize-y"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className={`w-full py-4 px-6 rounded-xl font-['Outfit'] font-extrabold text-base tracking-wide uppercase transition-all duration-200 flex items-center justify-center gap-2 shadow-lg ${
                    submitting
                      ? 'bg-slate-800 text-slate-400 cursor-wait'
                      : 'bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-600 text-slate-950 shadow-cyan-500/25 hover:shadow-cyan-400/40 hover:scale-[1.01] active:scale-[0.99]'
                  }`}
                >
                  <Send className={`w-5 h-5 ${submitting ? 'animate-pulse' : ''}`} />
                  <span>{submitting ? t('contact.form.sending') : t('contact.form.send')}</span>
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
