import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Language } from '../types';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (key: string) => string;
}

const translations: Record<string, Record<Language, string>> = {
  // Navigation
  'nav.home': { tr: 'Ana Sayfa', en: 'Home' },
  'nav.about': { tr: 'Hakkımda', en: 'About Me' },
  'nav.terminal': { tr: 'Sistem Terminali', en: 'CLI Terminal' },
  'nav.experience': { tr: 'Deneyimler', en: 'Experience' },
  'nav.education': { tr: 'Eğitim', en: 'Education' },
  'nav.skills': { tr: 'Yetenekler', en: 'Skills & Tech' },
  'nav.cloudLab': { tr: 'Axionix Sunucu Lab', en: 'Axionix Server Lab' },
  'nav.projects': { tr: 'Çözüm & Projeler', en: 'Solutions & Projects' },
  'nav.contact': { tr: 'İletişim', en: 'Contact' },
  'nav.resume': { tr: 'CV Görüntüle', en: 'View Resume' },
  'nav.serverStatus': { tr: 'Altyapı Durumu: Öncül Aktif (99.99%)', en: 'Infrastructure Status: Operational (99.99%)' },

  // Hero
  'hero.badge': { tr: 'YAZILIM MÜHENDİSİ & SİSTEM ALTYAPI UZMANI', en: 'SOFTWARE ENGINEER & CLOUD INFRASTRUCTURE ARCHITECT' },
  'hero.greeting': { tr: 'Merhaba, Ben', en: "Hello, I'm" },
  'hero.name': { tr: 'Mustafa Berk ASLAN', en: 'Mustafa Berk ASLAN' },
  'hero.tagline': { tr: 'Axionix Kurucusu | Bulut Altyapısı | Linux & Windows Server Yönetimi', en: 'Founder of Axionix | Cloud Infrastructure | Linux & Windows Server Systems' },
  'hero.bioSnippet': { tr: 'Yıllara kazınan sunucu yönetimi, barındırma altyapıları, Full-Stack yazılım ve siber optimizasyon yetkinlikleri. Özel çözümler geliştirmek için kurduğum Axionix çatısı altında geleceği tasarlıyorum.', en: 'Shaping modern tech ecosystems with expert Linux/Windows server orchestration, cloud hosting architectures, Full-Stack web development, and real-time APIs under Axionix.' },
  'hero.cta.contact': { tr: 'Benimle İletişime Geç', en: 'Get in Touch' },
  'hero.cta.terminal': { tr: 'Terminali Başlat (>_)', en: 'Launch Terminal (>_)' },
  'hero.cta.lab': { tr: 'Sunucu Simülatörünü Dene', en: 'Try Server Simulator' },

  // Stats
  'stat.experience': { tr: '6+ Yıl', en: '6+ Years' },
  'stat.experience.label': { tr: 'Web & Sistem Deneyimi', en: 'Web & System Experience' },
  'stat.uptime': { tr: '%99.99', en: '99.99%' },
  'stat.uptime.label': { tr: 'Sunucu Altyapı Kararlılığı', en: 'Infrastructure Reliability' },
  'stat.founder': { tr: 'Axionix', en: 'Axionix' },
  'stat.founder.label': { tr: 'Kurucusu & Lider Mühendis', en: 'Founder & Lead Engineer' },
  'stat.techs': { tr: '30+', en: '30+' },
  'stat.techs.label': { tr: 'Uzmanlaşılmış Teknoloji & Araç', en: 'Mastered Tech & Tools' },

  // About
  'about.title': { tr: 'Hakkımda & Mükemmellik Vizyonu', en: 'About Me & Vision of Excellence' },
  'about.subtitle': { tr: 'Teknolojiyi yalnızca kullanmakla kalmıyor; arkasındaki sunucudan arayüzüne kadar tam kontrolde çalıştırıyorum.', en: "I don't just use technology; I architect it from root linux kernel servers all the way to responsive frontends." },
  'about.p1': { tr: "Kiremithane Mesleki Teknik ve Anadolu Lisesi'nde Bilgisayar ve Yazılım Teknolojisi (Yazılım Mühendisliği temeli) eğitimime devam ederken, 2020'den beri aktif olarak Freelance Web Editörü ve Yazılım Geliştirici olarak çalışıyorum. Bu süreçte modern web tasarımları, Python tabanlı özel sistemler ve Microsoft sunucu yönetimleri gibi kritik alanlarda benzersiz bir disiplin kazandım.", en: "While pursuing my Computer and Software Engineering education at Kiremithane Vocational Tech, I've actively worked as a Freelance Web Editor & Developer since 2020. Over these years, I refined technical prowess in advanced web design, Python scripting, and deep Microsoft Server architecture." },
  'about.p2': { tr: "Daha önce Türkiye'nin güvenilir bilişim kuruluşlarından Atlas Host'ta Hosting Yöneticisi (Hosting Manager) olarak 2 yılı aşkın süre görev yaptım. Bu deneyim, istemci/sunucu mimarilerini denetleme, Linux VPS kurulumları, Web Sunucuları optimizasyonu ve kritik sunucu bakımlarında emlak benzeri bir uzmanlık sağlamamı mümkün kıldı.", en: "Previously, I served as the Hosting Manager at Atlas Host for over 2 years, supervising high-demand client/server architectures, hosting setups, VPS management, and core systems operations. This gave me invaluable real-world production insights into zero-downtime operations and DevOps." },
  'about.p3': { tr: "Ağustos 2025'te ise bilgi birikimimi ve vizyonumu taçlandırarak Axionix'i kurdum. Bugün Berlin ve Adana merkezli uzaktan yönetim dinamikleriyle bulut altyapıları, yüksek performanslı web sistemleri, yapay zeka destekli otomasyonlar ve özel yazılımlar tasarlayarak sürekli öğrenme ve profesyonel gelişimle sınırları zorluyorum.", en: "In August 2025, I founded Axionix to build top-tier modern web applications, bespoke software suites, cloud deployments, and AI automation systems. Today, managing operations remotely with roots connecting Berlin and Turkey, I am dedicated to pushing technical boundaries with lifelong learning and robust security practices." },
  
  // Terminal
  'terminal.title': { tr: 'Axionix Etkileşimli Linux Terminali', en: 'Axionix Interactive Linux Terminal' },
  'terminal.subtitle': { tr: 'Gerçek zamanlı komut çalıştırın, altyapıyı inceleyin veya gizli özellikleri keşfedin.', en: 'Execute commands live, check system diagnostic logs, or discover easter eggs.' },
  'terminal.placeholder': { tr: 'Komut yazın (örn: help, skills, cat bio.txt, clear)...', en: 'Type a command (e.g. help, skills, cat bio.txt, clear)...' },
  'terminal.quickCommands': { tr: 'Hızlı Komutlar:', en: 'Quick Commands:' },

  // Experience & Education
  'exp.title': { tr: 'Profesyonel Deneyim & Kariyer Yolculuğu', en: 'Professional Experience & Career Journey' },
  'exp.subtitle': { tr: 'Kendi şirketimden kurumsal sunucu yönetimine ve serbest geliştiriciliğe, sahada kazanılmış yetkinlikler.', en: 'From corporate hosting management and intensive freelancing to founding my own high-tech enterprise.' },
  'edu.title': { tr: 'Eğitim & Teknik Altyapı', en: 'Education & Technical Foundation' },
  'edu.subtitle': { tr: 'Akademik disiplin ile pratiği harmanlayan yazılım teknolojileri tahsili.', en: 'Academic engineering foundations paired with aggressive self-taught system architecture mastery.' },

  // Skills
  'skills.title': { tr: 'Teknolojik Uzmanlık Matrixi', en: 'Technical Expertise Matrix' },
  'skills.subtitle': { tr: 'Linux sistemlerinden Cloud altyapısına, React ve Backend dillerine kadar hakim olduğum cephanelik.', en: 'The architectural arsenal: Linux engines, cloud frameworks, real-time networking, and frontend mastery.' },
  'skills.search': { tr: 'Yetenek veya teknoloji ara (örn: Linux, Docker, React)...', en: 'Search skill or technology (e.g. Linux, Docker, React)...' },
  'skills.all': { tr: 'Tüm Kategoriler', en: 'All Categories' },

  // Cloud Lab
  'lab.title': { tr: 'Axionix Bulut Altyapısı & Canlı Sunucu Simülasyonu', en: 'Axionix Cloud Infrastructure & Live Server Lab' },
  'lab.subtitle': { tr: 'Benimle çalışacağınız sistemlerin simülasyonunu deneyimleyin; düğümlere tıklayın, Ping testleri yapın ve Docker konteynerlerini denetleyin.', en: 'Experience the simulated environment of systems I manage; interact with edge nodes, execute latency pings, and inspect Docker container runtimes.' },
  'lab.pingBtn': { tr: 'Canlı Ping Testi Başlat', en: 'Execute Live Ping Test' },
  'lab.restartBtn': { tr: 'Servisi Yeniden Başlat / Döngü', en: 'Restart & Cycle Services' },
  'lab.console': { tr: 'Sunucu Konsol Logları (Real-time I/O)', en: 'Server Console Logs (Real-time I/O)' },

  // Projects
  'projects.title': { tr: 'Çözümler, Projeler & Mimari', en: 'Solutions, Projects & Architecture' },
  'projects.subtitle': { tr: 'Axionix çatısı altında geliştirilen bulut yönetim sistemleri, özel arayüzler ve entegrasyonlar.', en: 'Cloud control dashboards, custom backend engines, and web architectures engineered under Axionix.' },
  'projects.inspect': { tr: 'Mimarisi ve Teknik Özet', en: 'Architecture & Tech Overview' },

  // Contact
  'contact.title': { tr: 'İletişime Geçin & Güçlü Projeler Tasarlayalım', en: "Let's Connect & Build Legendary Infrastructure" },
  'contact.subtitle': { tr: 'Yeni bir bulut altyapısı kuruyor, özel yazılım çözümü arıyor veya randevu almak mı istiyorsunuz? Hemen mesaj gönderin.', en: 'Need rock-solid cloud infrastructure, custom full-stack solutions, or system consultation? Send a message directly.' },
  'contact.form.name': { tr: 'Adınız Soyadınız', en: 'Your Name' },
  'contact.form.email': { tr: 'E-posta Adresiniz', en: 'Email Address' },
  'contact.form.subject': { tr: 'Konu (Altyapı, Proje, İş Birlikteliği)', en: 'Subject (Infrastructure, Project, Collaboration)' },
  'contact.form.message': { tr: 'Proje Detayları & Mesajınız', en: 'Project Details & Your Message' },
  'contact.form.send': { tr: 'Şifreli Mesaj Gönder', en: 'Send Secure Message' },
  'contact.form.sending': { tr: 'Sunucuya İletiliyor...', en: 'Transmitting to Server...' },
  'contact.form.success': { tr: 'Mesajınız başarıyla Axionix sunucularına iletildi. En kısa sürede yanıtlanacaktır!', en: 'Message securely delivered to Axionix endpoints. We will respond promptly!' },
  'contact.direct.email': { tr: 'E-Posta & Hızlı Erişim', en: 'Direct Email & Quick Access' },
  'contact.direct.copy': { tr: 'Kopyala', en: 'Copy' },
  'contact.direct.copied': { tr: 'Kopyalandı!', en: 'Copied!' },

  // CV Modal
  'cv.title': { tr: 'Mustafa Berk ASLAN - Özgeçmiş Özet Formu', en: 'Mustafa Berk ASLAN - Professional Resume Summary' },
  'cv.downloadBtn': { tr: 'Yazdır / PDF Olarak Kaydet', en: 'Print / Save as PDF' },
  'cv.close': { tr: 'Pencereyi Kapat', en: 'Close Modal' }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>('tr'); // Default to TR as requested by user ("Bana bir portfolyo sitesi oluştur...")

  const toggleLang = () => {
    setLang((prev) => (prev === 'tr' ? 'en' : 'tr'));
  };

  const t = (key: string): string => {
    if (translations[key] && translations[key][lang]) {
      return translations[key][lang];
    }
    return key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
