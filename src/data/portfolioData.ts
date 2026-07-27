import { ExperienceItem, EducationItem, SkillCategory, ProjectItem, CloudNode, TerminalCommand } from '../types';

export const experiencesData: ExperienceItem[] = [
  {
    id: 'exp-axionix',
    role: {
      tr: 'Founder & Lead Software Engineer',
      en: 'Founder & Lead Software Engineer'
    },
    company: {
      tr: 'Axionix (Kendi İşim / Enterprise)',
      en: 'Axionix (Self-owned Enterprise)'
    },
    location: {
      tr: 'Berlin, Almanya (Uzaktan / Global Altyapı)',
      en: 'Berlin, Germany (Remote / Global Infrastructure)'
    },
    date: {
      tr: 'Ağustos 2025 - Devam Ediyor',
      en: 'August 2025 - Present'
    },
    duration: {
      tr: '1+ Yıl (Aktif Büyüme)',
      en: '1+ Years (Active Expansion)'
    },
    type: {
      tr: 'Kurucu / Girişimci & Sistem Mimarı',
      en: 'Founder / Entrepreneur & Systems Architect'
    },
    description: {
      tr: [
        "Axionix'i modern web uygulamaları, özel yazılım çözümleri, bulut altyapıları ve otomasyon sistemleri geliştirmek amacıyla kurdum.",
        'Uçtan uca Full-Stack web uygulamaları ve ölçeklenebilir kurumsal SaaS platformları tasarlama.',
        'Yüksek erişimli Backend sistemleri, mikroservis mimarileri ve gerçek zamanlı WebSockets/REST API geliştirme.',
        'Kritik Linux (Debian, Ubuntu) ve Windows Server 2022 sunucularının bare-metal & sanalleştirmeli yapılandırma ve yönetimi.',
        'AWS, Hetzner, DigitalOcean ve özel sunucu havuzları üzerinde bulut altyapısı kurulumu, Docker konteynerleştirme ve dağıtımı (CI/CD).',
        'Yapay zeka (AI) destekli yazılım çözümleri ve kurumsal iş süreçlerini hızlandıran akıllı otomasyon robotları entegrasyonu.',
        'Gelişmiş performans optimizasyonu (CDN, cache tarım, Nginx tuning) ve proaktif siber güvenlik (WAF, DDoS kalkanı, Firewall).'
      ],
      en: [
        'Founded Axionix to pioneer high-performance modern web apps, turnkey software suites, cloud infrastructure, and enterprise automations.',
        'Architecting robust full-stack enterprise web platforms and scalable cloud SaaS solutions with zero lag.',
        'Engineering heavy-duty Backend systems, low-latency microservices, and real-time interactive API integrations.',
        'Deep bare-metal and virtualization management of Linux distribution clusters and Microsoft Windows Servers.',
        'Deploying secure cloud architecture on global providers utilizing Docker container orchestration and zero-downtime CI/CD pipelines.',
        'Integrating cutting-edge Artificial Intelligence software capabilities and intelligent automated workflow pipelines.',
        'Executing rigid performance optimization (Nginx reverse proxy tuning, CDN caching) and hardened cyber defenses against threats.'
      ]
    },
    skills: [
      'Yazılım Geliştirme (Software Engineering)',
      'Linux Sistem Yönetimi',
      'Windows Server 2022',
      'Bulut Bilgi İşlem (Cloud Computing)',
      'Docker & Containerization',
      'TypeScript & JavaScript',
      'Gerçek Zamanlı API (Real-time APIs)',
      'Node.js & PHP Backend',
      'React.js Modern Arayüz',
      'MySQL & Veritabanı Optimizasyonu',
      'Git & CI/CD Akışları',
      'Siber Güvenlik & Firewall'
    ],
    logoText: 'AX',
    badgeColor: 'cyan'
  },
  {
    id: 'exp-atlas-host',
    role: {
      tr: 'Hosting Manager (Hosting & Sistem Yöneticisi)',
      en: 'Hosting Manager & Systems Operations Lead'
    },
    company: {
      tr: 'Atlas Host (Tam zamanlı)',
      en: 'Atlas Host (Full-time)'
    },
    location: {
      tr: 'İzmit, Kocaeli, Türkiye (Uzaktan Yönetim)',
      en: 'Izmit, Kocaeli, Turkey (Remote Operations)'
    },
    date: {
      tr: 'Ekim 2023 - Aralık 2025',
      en: 'October 2023 - December 2025'
    },
    duration: {
      tr: '2 Yıl 3 Ay',
      en: '2 Years 3 Months'
    },
    type: {
      tr: 'Tam Zamanlı Kurumsal Deneyim',
      en: 'Full-time Corporate Leadership'
    },
    description: {
      tr: [
        'Atlas Host bünyesinde kurumsal barındırma (hosting) altyapısının yönetimi, sanal sunucu (VPS/VDS) tahsisatları ve bakım operasyonları.',
        'İstemci / sunucu (Client/Server) iletişim kanallarının izlenmesi, trafik artışlarında yük dağıtımı (Load Balancing) ve darboğaz giderme.',
        'Microsoft Sunucuları, IIS web sunucusu ve CPanel/Plesk Linux barındırma sistemlerinin sürekli hayatta kalması (%99.9+ Uptime) için kritik teknik müdaheleler.',
        'Müşteri web platformlarının performans dar boğazlarını tahlil etme, veritabanı onarımları ve siber güvenlik yama denetimleri.',
        'Yüzlerce sunucu düdüklü servis otomasyonları ve izleme scriptleri yazarak hosting yönetim sürelerini minimize etme.'
      ],
      en: [
        'Spearheaded enterprise web hosting operations, server provisioning (VPS/Dedicated), and network diagnostic maintenance at Atlas Host.',
        'Supervised end-to-end Client/Server architectures, managing severe traffic bursts with adaptive resource provisioning and load balancing.',
        'Maintained high availability (99.9% Uptime) across Microsoft Windows Servers, IIS configurations, and Linux CPanel/Plesk hosting suites.',
        'Resolved critical customer server regressions, database deadlocks, network DNS conflicts, and emergency OS security patching.',
        'Scripted server health check daemons and automated backup routines that streamlined day-to-day data center operations.'
      ]
    },
    skills: [
      'Microsoft Sunucular (Microsoft Servers)',
      'İstemci/Sunucu Mimarisi (Client/Server)',
      'Web Barındırma (Web Hosting Management)',
      'Sanal Sunucu (VPS / VDS Operations)',
      'Web Sunucuları (Nginx, Apache, IIS)',
      'Sistem Tanılama & Performans Tuning',
      'CPanel, Plesk & DNS Kurulumu',
      'Yıldırım Hızında Sorun Çözme'
    ],
    logoText: 'AH',
    badgeColor: 'purple'
  },
  {
    id: 'exp-freelance',
    role: {
      tr: 'Freelance Web Editor & Full-Stack Developer',
      en: 'Freelance Web Editor & Software Developer'
    },
    company: {
      tr: 'Kendi İşim / Serbest Çalışma',
      en: 'Self-Employed / Independent Consultant'
    },
    location: {
      tr: 'Adana, Türkiye & Global (Uzaktan)',
      en: 'Adana, Turkey & Worldwide (Remote)'
    },
    date: {
      tr: 'Mart 2020 - Devam Ediyor',
      en: 'March 2020 - Present'
    },
    duration: {
      tr: '6+ Yıl (Sürekli Gelişen Uzmanlık)',
      en: '6+ Years (Consistent Excellence)'
    },
    type: {
      tr: 'Serbest Geliştirici & Web Editörü',
      en: 'Independent Specialist & Editor'
    },
    description: {
      tr: [
        "2020 yılından bu yana bireysel ve kurumsal müşteriler için özel web tasarımları, içerik optimizasyonu ve teknik danışmanlık sağlıyorum.",
        "Python programlama diliyle özel veri kazıma (scraping), bot geliştirme, SEO otomasyon araçları ve backend scriptleri imzaladım.",
        "JavaScript, Web Tasarımı ve modern HTML5/CSS mimarisi ile mobil uyumlu, yüksek hız skoruna sahip e-ticaret, portfolyo ve kurumsal vitrinler inşa ettim.",
        "Microsoft Sunucuları ve özel sunucu yapılandırmaları üzerine esnek web sunucusu ve veritabanı kurulumları sundum.",
        "Müşteriler için kesintisiz istemci/sunucu bağlantıları sağlayacak verimlilik mekanizmaları ve özel içerik yönetim arayüzleri tasarımı."
      ],
      en: [
        'Delivering comprehensive web editing, modern interactive frontend designs, and software consultation to clients globally since 2020.',
        'Developed custom utility scripts, advanced web scraping pipelines, automated Telegram/Discord bots, and data tooling using Python.',
        'Constructed highly responsive, SEO-optimized interactive commercial websites and platforms leveraging custom JavaScript and contemporary styling.',
        'Configured bespoke Web Servers and client/server networking parameters tailored for custom client deployment needs.',
        'Integrated modular content editing workflows, boosting organic traffic and digital presence for over 35 independent projects.'
      ]
    },
    skills: [
      'JavaScript & Custom Web Programming',
      'Python Programlama & Otomasyon Botları',
      'Web Tasarımı (UI/UX Engineering)',
      'Web Geliştirme (Modern Standards)',
      'İstemci/Sunucu (Client/Server Protocols)',
      'Web Sunucuları & Domain Yönetimi',
      'SEO Optimizasyonu & Hız Geliştirme'
    ],
    logoText: 'FW',
    badgeColor: 'emerald'
  }
];

export const educationData: EducationItem[] = [
  {
    id: 'edu-kiremithane',
    school: "Kiremithane Mesleki Teknik ve Anadolu Lisesi",
    field: {
      tr: 'Bilgisayar ve Yazılım Teknolojisi (Yazılım Mühendisliği Temeli)',
      en: 'Computer and Software Technology (Software Engineering Discipline)'
    },
    period: 'Ağustos 2024 – Devam Ediyor',
    status: {
      tr: 'Aktif Öğrenim & Uygulama Sahası',
      en: 'Currently Enrolled & Practical Research'
    },
    skills: [
      'Microsoft Sunucuları',
      'İstemci/Sunucu Sistemleri',
      'Algoritma Mimarisi',
      'Ağ Güvenliği Temelleri',
      'Veritabanı Yönetim Sistemleri',
      'İşletim Sistemi Çekirdekleri'
    ],
    iconType: 'graduation'
  },
  {
    id: 'edu-mehmetakif',
    school: "Mehmet Akif İnan Anadolu Lisesi",
    field: {
      tr: 'Ortaöğrenim, Computer Software Engineering (Yazılım Mühendisliği Bilimlilik Odaklı Eğilim)',
      en: 'Secondary Education, Focus on Computer Software Engineering & Technology'
    },
    period: 'Kasım 2023 – Ağustos 2024',
    status: {
      tr: 'Akademik Gelişme & Teknik Sıvada İlerleyiş',
      en: 'Academic Excellence & Initial Technical Immersion'
    },
    skills: [
      'JavaScript Programlama',
      'Web Geliştirme (Web Development)',
      'Microsoft Sunucuları Temelleri',
      'Web Barındırma (Hosting Concepts)',
      '.NET Platform Tanıtımı',
      'Sıfırdan Proje Gelştirme Disiplini'
    ],
    iconType: 'code'
  }
];

export const skillCategoriesData: SkillCategory[] = [
  {
    id: 'server-cloud',
    name: {
      tr: 'Sunucu, Bulut Altyapısı & Sistem Yönetimi',
      en: 'Server, Cloud Infrastructure & Systems Operations'
    },
    iconName: 'server',
    skills: [
      {
        name: 'Linux Sistem Yönetimi (Sysadmin)',
        level: 98,
        experience: 'Axionix & Atlas Host (4+ Yıl)',
        description: {
          tr: 'Debian, Ubuntu Server, Rocky Linux SSH yönetimi, Kernel parametreleri, Firewall iptables/ufw, Bash otomasyon.',
          en: 'Expert Linux CLI mastery, bare-metal configuration, shell automation, SSH security, and service daemons.'
        },
        category: 'cloud',
        featured: true
      },
      {
        name: 'Windows Server & Microsoft Sunucuları',
        level: 95,
        experience: 'Axionix & Atlas Host (3+ Yıl)',
        description: {
          tr: 'Windows Server 2019/2022, IIS Web Server, RDP güvenlik politikaları, Active Directory temelleri, PowerShell scripting.',
          en: 'Windows Server architecture, IIS hosting configuration, high-throughput network tunneling, and troubleshooting.'
        },
        category: 'cloud',
        featured: true
      },
      {
        name: 'Bulut Bilgi İşlem (Cloud Computing & Deployments)',
        level: 94,
        experience: 'Axionix Kurucu Mühendisi',
        description: {
          tr: 'Ölçeklenebilir bulut mimarileri (AWS, Hetzner Cloud, DigitalOcean), Yük Dengeleme (Load Balancing), VPN & Özel V2Ray hatları.',
          en: 'Architecting dynamic elastic servers across multicloud instances with hardened networking and automated backup vaults.'
        },
        category: 'cloud',
        featured: true
      },
      {
        name: 'Docker & Container Optimization',
        level: 92,
        experience: 'Axionix Projeleri & DevOps',
        description: {
          tr: 'Docker Engine, Docker Compose mikrobellek yapıları, konteyner izolasyonu, ters vekil (Reverse Proxy Traefik/Nginx) eşlemeleri.',
          en: 'Containerizing complex distributed stacks for zero-dependency portability and high-speed staging environments.'
        },
        category: 'cloud',
        featured: true
      },
      {
        name: 'Web Barındırma & Sanal Sunucu (VPS/VDS/Hosting)',
        level: 99,
        experience: 'Atlas Host Hosting Müdürü (2+ Yıl)',
        description: {
          tr: 'CPanel, Plesk, DirectAdmin kurulumları, PHP FPM tuning, Apache & Nginx yüksek talep yanıt kararlılığı.',
          en: 'Mastering web hosting panels, dedicated resource allocation, virtualization hypervisor concepts, and DNS routing.'
        },
        category: 'cloud',
        featured: true
      }
    ]
  },
  {
    id: 'backend-api',
    name: {
      tr: 'Yazılım Mühendisliği, Backend & Gerçek Zamanlı API',
      en: 'Software Engineering, Backend & Real-time APIs'
    },
    iconName: 'code',
    skills: [
      {
        name: 'TypeScript & Node.js Architecture',
        level: 95,
        experience: 'Axionix Çekirdek Geliştirmeleri',
        description: {
          tr: 'Tip güvenli mikroservisler, Express/Fastify altyapıları, asenkron G/Ç verimliliği ve ölçeklenebilir RESTful endpointler.',
          en: 'Building rock-solid server-side application engines in strictly typed TypeScript and ultra-fast Node.js frameworks.'
        },
        category: 'backend',
        featured: true
      },
      {
        name: 'Python Programlama & Otomasyon Botları',
        level: 92,
        experience: 'Freelance & Özel Müşteriler (6+ Yıl)',
        description: {
          tr: 'Web scraping (BeautifulSoup, Playwright), yapay zekâ veri işleme boru hatları, Telegram ve Discord canlı sistem otomasyon robotları.',
          en: 'High-speed script engineering for intelligent web automation, complex web scrapers, and automated backend utilities.'
        },
        category: 'backend',
        featured: true
      },
      {
        name: 'Gerçek Zamanlı API (WebSockets / WebRTC / PubSub)',
        level: 94,
        experience: 'Axionix İletişim Çözümleri',
        description: {
          tr: 'Gecikmesiz çift yönlü veri transferi (Socket.io, WebSockets), sunucu canlı monitörleme panelleri ve canlı anlık bildirim kanalları.',
          en: 'Architecting ultra-low latency real-time communication bridges for dashboard live tracking and instant notifications.'
        },
        category: 'backend',
        featured: true
      },
      {
        name: 'PHP & MySQL Database Management',
        level: 90,
        experience: 'Kurumsal CMS & Web Sunucuları',
        description: {
          tr: 'Yüksek verimli ilişkisel veritabanı sorgu tasarımları, indexleme optimizasyonları ve PHP kurumsal sistem entegrasyonu.',
          en: 'Designing solid relational database schema structures and optimizing complex queries for lightning fast hosting responses.'
        },
        category: 'backend',
        featured: false
      },
      {
        name: '.NET & Microsoft Ekosistemi',
        level: 84,
        experience: 'Eğitim & Kuramsal Uygulamalar',
        description: {
          tr: 'Microsoft Sunucularıyla entegreli C# / .NET temelli arka plan servisleri ve nesne yönelimli mühendislik tasarımları.',
          en: 'Object-oriented application architecture aligned with Microsoft infrastructure standards.'
        },
        category: 'backend',
        featured: false
      }
    ]
  },
  {
    id: 'frontend-web',
    name: {
      tr: 'Modern Web Geliştirme, Tasarım & React Ecosystem',
      en: 'Modern Web Development, Design & React Ecosystem'
    },
    iconName: 'globe',
    skills: [
      {
        name: 'React.js & Modern SPA Architecture',
        level: 96,
        experience: 'Axionix Modern Arayüzler',
        description: {
          tr: 'Bileşen odaklı reaktif önyüzler, Custom Hooks, Redux/Context durum yönetimi, Tailwind CSS ile hızlı render olan UI denetimleri.',
          en: 'Crafting responsive, slick, interactive Single Page Applications with reusable clean architecture and state of the art UX.'
        },
        category: 'frontend',
        featured: true
      },
      {
        name: 'JavaScript (ES6+) & Custom Web Tasarımı',
        level: 97,
        experience: 'Freelance Web Editor (2020 - Günümüz)',
        description: {
          tr: 'Saf (Vanilla) JS manevraları, DOM manipülasyonu, asenkron API entegrasyonları, modern göz alıcı estetik tasarım kodlanması.',
          en: 'Deep mastery over modern ECMAScript standards, DOM mechanics, smooth web interactions, and responsive design systems.'
        },
        category: 'frontend',
        featured: true
      },
      {
        name: 'İstemci / Sunucu Mimarisi (Client/Server Sync)',
        level: 98,
        experience: 'Tüm Kurumsal ve Axionix Projelerinde',
        description: {
          tr: 'Tarayıcı ile sunucu arasındaki veri alışverişinde güvenlik (CORS, JWT, SSL/TLS) ve sıfır kayıplı veri iletim protokolü.',
          en: 'Seamless synchronization between user frontends and server backends with hardened security headers and lightning speed.'
        },
        category: 'frontend',
        featured: true
      }
    ]
  },
  {
    id: 'devops-tools',
    name: {
      tr: 'DevOps, Süreç Yönetimi & Siber Optimizasyon',
      en: 'DevOps, Version Control & Security Optimization'
    },
    iconName: 'shield',
    skills: [
      {
        name: 'Git, GitHub & CI/CD Pipeline Otomasyonu',
        level: 95,
        experience: 'Tüm Projelerde Standart',
        description: {
          tr: 'Sürüm kontrolü profesyonelliği, dallanma stratejileri (Git Flow), otomatik derleme ve Linux sunucuya otomatik deployment scriptleri.',
          en: 'Strict version controlling discipline with streamlined continuous integrations directly deploying to cloud edge servers.'
        },
        category: 'tools',
        featured: false
      },
      {
        name: 'Performans Tuning, Caching & DNS Yapılandırma',
        level: 97,
        experience: 'Atlas Host & Axionix Uzmanlığı',
        description: {
          tr: 'Cloudflare kalkanı, Nginx micro-cache, SSL sertifika yönetimi, Reverse proxy optimizasyonları ve sıfır darboğaz ayarları.',
          en: 'Eliminating bottlenecks through aggressive edge caching, Nginx reverse proxy tuning, and hardened DNS security zones.'
        },
        category: 'tools',
        featured: false
      }
    ]
  }
];

export const simulatedCloudNodes: CloudNode[] = [
  {
    id: 'node-berlin',
    name: 'Axionix Primary Cloud Node (EU-Central)',
    region: 'Berlin, Germany (Almanya)',
    status: 'online',
    ip: '185.22.84.102',
    load: 14.8,
    memory: 38.2,
    os: 'Linux (Debian/Ubuntu)',
    services: [
      { name: 'Axionix Gateway API (Real-Time)', port: 443, state: 'running' },
      { name: 'Docker Engine Swarm Proxy', port: 8080, state: 'running' },
      { name: 'AI Automation Daemon', port: 9001, state: 'running' },
      { name: 'SSH Secure Fortress', port: 22022, state: 'running' }
    ]
  },
  {
    id: 'node-istanbul',
    name: 'Marmara Edge Hosting Server (TR-West)',
    region: 'İzmit / İstanbul, Turkey (Türkiye)',
    status: 'optimal',
    ip: '91.240.118.45',
    load: 22.4,
    memory: 54.0,
    os: 'Windows Server 2022',
    services: [
      { name: 'Microsoft IIS High-Speed Web Engine', port: 80, state: 'running' },
      { name: 'Client/Server Sync Router', port: 3389, state: 'running' },
      { name: 'Atlas Hosting Archive Proxy', port: 8443, state: 'running' }
    ]
  },
  {
    id: 'node-adana',
    name: 'Dev & Engineering Command Workstation',
    region: 'Adana, Turkey (Uzaktan Operations Hub)',
    status: 'online',
    ip: '88.255.40.19',
    load: 8.5,
    memory: 41.5,
    os: 'Linux (Debian/Ubuntu)',
    services: [
      { name: 'Python Web Scraper & SEO Bot Suite', port: 5000, state: 'running' },
      { name: 'React SPA Vite Local Staging', port: 5173, state: 'running' },
      { name: 'MySQL Relational Vault', port: 3306, state: 'running' }
    ]
  }
];

export const projectsData: ProjectItem[] = [
  {
    id: 'proj-axionix-cloud',
    title: 'Axionix Cloud Infrastructure Dashboard & Orchestrator',
    category: {
      tr: 'Bulut Altyapısı & Gerçek Zamanlı Yönetim Platformu',
      en: 'Cloud Infrastructure & Real-Time Orchestration Platform'
    },
    description: {
      tr: "Axionix bünyesinde tasarlanan, birden fazla bulut sunucusunu (Linux/Windows) tek ekrandan gerçek zamanlı yönetmeye ve otomatik yedekleme alıp kaynak tüketimini optimize etmeye yarayan sistem.",
      en: "A cutting-edge command center developed under Axionix to manage multi-cloud Linux/Windows server clusters simultaneously with zero latency, automated self-healing, and diagnostic telemetry."
    },
    technologies: ['TypeScript', 'Node.js', 'React.js', 'Linux SSH Exec', 'Docker API', 'WebSockets', 'Tailwind CSS'],
    stats: [
      { label: 'Uptime Guaranty', value: '99.99%' },
      { label: 'Latency Reduction', value: '-64%' },
      { label: 'Managed Containers', value: '120+' }
    ],
    architecture: [
      'Frontend: React.js & Tailwind responsive interactive real-time grid.',
      'Real-Time Bridge: Socket.IO bidirectional telemetry connection to remote server nodes.',
      'Daemon Engine: Node.js worker threads querying Linux `/proc` and Windows WMI statistics.'
    ],
    status: 'active'
  },
  {
    id: 'proj-atlas-diagnostic',
    title: 'Atlas Host Diagnostic & Automatic Load Balancer Script Suite',
    category: {
      tr: 'Sunucu Otomasyonu & Hosting Güvenlik Kalkanı',
      en: 'Server Automation & Hosting High-Availability Shield'
    },
    description: {
      tr: 'Atlas Host Yöneticisi pozisyonumda kurumsal müşteri sanal sunucuları (VPS/VDS) üzerindeki tıkanıklıkları otonom algılayıp Apache/Nginx işgören sınırlarını reaktif düzenleyen operasyonel script bütünü.',
      en: 'An operational script matrix built during my Hosting Management role at Atlas Host to autonomously detect server bottlenecks on VPS installations and dynamically re-tune web servers.'
    },
    technologies: ['Python', 'Bash Scripting', 'Microsoft Server WMI', 'Linux Kernel', 'Nginx Reverse Proxy', 'CPanel API'],
    stats: [
      { label: 'Server Incident Fix Rate', value: '94% Auto' },
      { label: 'Hosting Stability', value: 'Enterprise Grade' },
      { label: 'Execution Speed', value: '< 20ms' }
    ],
    architecture: [
      'Automated Cron / Windows Task daemons checking server resource exhaustion.',
      'Auto-healing trigger scripts resetting hung PHP-FPM pools and optimizing memory reserves.',
      'Instant encrypted notification dispatches to systems administration Discord/Telegram logs.'
    ],
    status: 'deployed'
  },
  {
    id: 'proj-python-ai-suite',
    title: 'Automated Python AI Data Extractor & SEO Enterprise Bot',
    category: {
      tr: 'Yapay Zekâ Entegreli Otomasyon & Veri İşleme Aracı',
      en: 'AI-Integrated Web Automation & High-Speed Data Suite'
    },
    description: {
      tr: 'Freelance Web Editörü olarak geliştirdiğim, web platformlarındaki dijital verileri hızla okuyan, yapay zeka ile otomatik tasnifleyen ve web sunucusu üzerinden yayınlayan tam otomatik robot kilit sistemi.',
      en: 'A turnkey full-stack automation utility engineered for freelance clientele that scrapes market digital data, categorizes it utilizing AI endpoints, and synchronizes directly with web server CMS pipelines.'
    },
    technologies: ['Python', 'FastAPI', 'MySQL', 'JavaScript SPA', 'Docker', 'AI Realtime Endpoint'],
    stats: [
      { label: 'Processed Entities', value: '500k+ Daily' },
      { label: 'Human Work Saved', value: '85% Efficiency' },
      { label: 'Error Margin', value: '0.01%' }
    ],
    architecture: [
      'High-concurrency Python worker pool running automated request engines.',
      'Database queuing via relational MySQL indexing to prevent memory leaks.',
      'Interactive JavaScript & modern Web Design monitoring dashboard for end-user controls.'
    ],
    status: 'deployed'
  }
];

export const terminalCommands: TerminalCommand[] = [
  { cmd: 'help', description: { tr: 'Mevcut tüm terminal komutlarını listeler', en: 'List all available terminal commands' }, outputType: 'text' },
  { cmd: 'whoami', description: { tr: 'Mustafa Berk ASLAN kimlik kartını ve unvanları yazdırır', en: 'Print Mustafa Berk ASLAN identity card and titles' }, outputType: 'bio' },
  { cmd: 'skills', description: { tr: 'Sahip olunan 30+ uzmanlık ve dil matrixini getirir', en: 'Fetch matrix of 30+ mastered technical competencies' }, outputType: 'skills' },
  { cmd: 'axionix --status', description: { tr: 'Axionix Berlin & Türkiye bulut sunucu durumlarını pingler', en: 'Ping and verify Axionix Berlin & Turkish server states' }, outputType: 'status' },
  { cmd: 'systemctl status atlas-host', description: { tr: 'Atlas Host Yöneticilik dönemindeki altyapı loglarını gösterir', en: 'Show operational records from Atlas Host Management era' }, outputType: 'text' },
  { cmd: 'contact --quick', description: { tr: 'Şifreli iletişim ve anlık mesaj paneli bilgilerini basar', en: 'Print encrypted contact endpoints and quick outreach links' }, outputType: 'contact' },
  { cmd: 'clear', description: { tr: 'Terminal ekranını temizler (veya Ctrl+L)', en: 'Clear terminal screen (or Ctrl+L)' }, outputType: 'clear' },
  { cmd: 'sudo reboot', description: { tr: 'Sistem altyapısında havalı siber yenileme simülasyonu çalıştırır', en: 'Execute a slick cyber infrastructure reboot visual override' }, outputType: 'easteregg' }
];
