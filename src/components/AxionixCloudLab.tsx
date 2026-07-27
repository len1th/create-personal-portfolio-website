import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { simulatedCloudNodes } from '../data/portfolioData';
import { CloudNode } from '../types';
import { Server, Activity, Terminal, CheckCircle2, Play, RefreshCw, Shield, Globe } from 'lucide-react';

export const AxionixCloudLab: React.FC = () => {
  const { lang, t } = useLanguage();
  const [activeNode, setActiveNode] = useState<CloudNode>(simulatedCloudNodes[0]);
  const [pinging, setPinging] = useState(false);
  const [restarting, setRestarting] = useState(false);
  const [pingLog, setPingLog] = useState<string[]>([]);
  const [serverLogs, setServerLogs] = useState<string[]>([]);

  // Simulate incoming real-time telemetry events
  useEffect(() => {
    const events = [
      '[SECURITY] WAF Proactive Shield neutralized 4 automated bot probe packets.',
      '[DOCKER] axionix-api-proxy container self-optimized RAM usage (-12%).',
      '[IIS-WIN] Windows Server 2022 handled 1,450 concurrent web sockets with 0 drop.',
      '[CLIENT/SERVER] Bidirectional websocket heartbeat synchronized (latency: 18ms).',
      '[LINUX KERNEL] sysctl TCP congestion buffer tuned for multi-region hosting.',
      '[DATABASE] MySQL indexing maintenance verified; query responsiveness < 2.3ms.'
    ];

    const interval = setInterval(() => {
      const randomEvent = events[Math.floor(Math.random() * events.length)];
      const time = new Date().toLocaleTimeString();
      setServerLogs(prev => [`[${time}] ${randomEvent}`, ...prev.slice(0, 7)]);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  const handlePingTest = () => {
    if (pinging) return;
    setPinging(true);
    setPingLog([]);
    
    const steps = [
      `PING ${activeNode.ip} (${activeNode.name}) 56(84) bytes of data...`,
      `64 bytes from ${activeNode.ip}: icmp_seq=1 ttl=64 time=13.4 ms`,
      `64 bytes from ${activeNode.ip}: icmp_seq=2 ttl=64 time=12.9 ms`,
      `64 bytes from ${activeNode.ip}: icmp_seq=3 ttl=64 time=13.1 ms`,
      `--- ${activeNode.ip} ping statistics ---`,
      `3 packets transmitted, 3 received, 0% packet loss, time 2004ms (EXCELLENT)`
    ];

    steps.forEach((step, index) => {
      setTimeout(() => {
        setPingLog(prev => [...prev, step]);
        if (index === steps.length - 1) setPinging(false);
      }, (index + 1) * 350);
    });
  };

  const handleRestartServices = () => {
    if (restarting) return;
    setRestarting(true);
    setTimeout(() => {
      setRestarting(false);
      const time = new Date().toLocaleTimeString();
      setServerLogs(prev => [`[${time}] [SUCCESS] All ${activeNode.os} daemon services gracefully reloaded without downtime.`, ...prev]);
    }, 1200);
  };

  return (
    <section id="cloud-lab" className="py-20 md:py-28 bg-slate-950 border-y border-slate-900 relative overflow-hidden">
      {/* Ambient background styling */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 font-['JetBrains_Mono'] text-xs font-bold mb-3 shadow animate-pulse">
            <Activity className="w-3.5 h-3.5" />
            <span>LIVE INTERACTIVE INFRASTRUCTURE LAB</span>
          </div>
          <h2 className="font-['Outfit'] font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-4">
            {t('lab.title')}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-['Inter']">
            {t('lab.subtitle')}
          </p>
        </div>

        {/* Lab Architecture Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Server Node Selector (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            <p className="font-['JetBrains_Mono'] text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Server className="w-4 h-4 text-cyan-400" />
              <span>{lang === 'tr' ? '1. SUNUCU DÜĞÜMÜ SEÇİN:' : '1. SELECT CLOUD NODE:'}</span>
            </p>

            <div className="space-y-3">
              {simulatedCloudNodes.map((node) => {
                const isSelected = node.id === activeNode.id;
                return (
                  <button
                    key={node.id}
                    onClick={() => { setActiveNode(node); setPingLog([]); }}
                    className={`w-full text-left p-5 rounded-2xl border transition-all duration-200 flex flex-col gap-2 relative overflow-hidden group ${
                      isSelected
                        ? 'bg-slate-900 border-cyan-500 shadow-lg shadow-cyan-500/15 ring-1 ring-cyan-500/50'
                        : 'bg-slate-900/50 hover:bg-slate-900/80 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {isSelected && (
                      <span className="absolute top-0 right-0 w-2 h-full bg-cyan-500" />
                    )}
                    <div className="flex items-center justify-between">
                      <span className="font-['Outfit'] font-extrabold text-white text-base sm:text-lg group-hover:text-cyan-300 transition-colors">
                        {node.name.split('(')[0]}
                      </span>
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" title="Online & Operational" />
                    </div>

                    <div className="font-['JetBrains_Mono'] text-xs text-slate-400 flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1 text-purple-300">
                        <Globe className="w-3.5 h-3.5" /> {node.region.split('(')[0]}
                      </span>
                      <span className="text-cyan-400 font-bold">{node.ip}</span>
                    </div>

                    <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] font-['JetBrains_Mono'] text-slate-400">
                      <span>OS: <strong className="text-amber-300">{node.os.split(' ')[0]}</strong></span>
                      <span>CPU Load: <strong className="text-emerald-400">{node.load}%</strong></span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Diagnostic Guarantee notice */}
            <div className="p-4 rounded-2xl bg-cyan-950/30 border border-cyan-500/30 font-['JetBrains_Mono'] text-xs text-slate-300 space-y-2">
              <p className="text-cyan-400 font-bold flex items-center gap-1.5">
                <Shield className="w-4 h-4" /> Axionix Infrastructure Guarantee
              </p>
              <p className="text-slate-400 text-xs leading-relaxed">
                {lang === 'tr'
                  ? 'Tüm sunucu ve bulut yapılarında DDoS kalkanı, otomatik yedekleme senaryoları ve düşük ping frekansı standart olarak uygulanır.'
                  : 'Hardened DDoS mitigations, automated self-healing backup vaults, and sub-15ms network latency are strictly enforced across deployments.'}
              </p>
            </div>
          </div>

          {/* Right Column: Node Details & Interaction Terminal (8 Cols) */}
          <div className="lg:col-span-8 bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl flex flex-col justify-between space-y-6">
            
            {/* Top Bar of Active Node */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/40 text-xs font-['JetBrains_Mono'] font-extrabold">
                    SELECTED INSTANCE
                  </span>
                  <span className="text-slate-400 text-xs font-['JetBrains_Mono']">IP: {activeNode.ip}</span>
                </div>
                <h3 className="font-['Outfit'] font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
                  {activeNode.name}
                </h3>
                <p className="text-sm font-['JetBrains_Mono'] text-purple-300">
                  📍 {activeNode.region} — OS: {activeNode.os}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2.5 sm:justify-end shrink-0">
                <button
                  onClick={handlePingTest}
                  disabled={pinging}
                  className={`px-4 py-2.5 rounded-xl text-xs font-['Outfit'] font-bold flex items-center gap-2 transition-all shadow-md ${
                    pinging 
                      ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                      : 'bg-gradient-to-r from-cyan-500 to-sky-600 hover:from-cyan-400 hover:to-sky-500 text-slate-950 shadow-cyan-500/20 active:scale-95'
                  }`}
                >
                  <Play className={`w-3.5 h-3.5 ${pinging ? 'animate-spin' : ''}`} />
                  <span>{pinging ? (lang === 'tr' ? 'Pingleniyor...' : 'Pinging...') : t('lab.pingBtn')}</span>
                </button>
                
                <button
                  onClick={handleRestartServices}
                  disabled={restarting}
                  className={`px-4 py-2.5 rounded-xl border text-xs font-['Outfit'] font-bold flex items-center gap-2 transition-all ${
                    restarting
                      ? 'bg-amber-500/20 border-amber-500 text-amber-300 cursor-wait'
                      : 'bg-slate-950 hover:bg-slate-800 border-slate-700 hover:border-emerald-500/50 text-slate-200 active:scale-95'
                  }`}
                >
                  <RefreshCw className={`w-3.5 h-3.5 text-emerald-400 ${restarting ? 'animate-spin' : ''}`} />
                  <span>{restarting ? (lang === 'tr' ? 'Yeniden Başlatılıyor...' : 'Rebooting...') : t('lab.restartBtn')}</span>
                </button>
              </div>
            </div>

            {/* Resource Gauges */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-['JetBrains_Mono']">
              <div className="p-3.5 rounded-2xl bg-slate-950/90 border border-slate-800 flex flex-col justify-between">
                <span className="text-slate-400 text-[11px] mb-1">CPU UTILIZATION</span>
                <div className="flex items-baseline justify-between">
                  <span className="text-emerald-400 font-bold text-lg">{activeNode.load}%</span>
                  <span className="text-[10px] text-slate-400">OPTIMAL</span>
                </div>
                <div className="w-full h-1.5 bg-slate-900 rounded-full mt-2 overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full transition-all duration-500" style={{ width: `${activeNode.load}%` }} />
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950/90 border border-slate-800 flex flex-col justify-between">
                <span className="text-slate-400 text-[11px] mb-1">RAM RESERVATION</span>
                <div className="flex items-baseline justify-between">
                  <span className="text-cyan-400 font-bold text-lg">{activeNode.memory}%</span>
                  <span className="text-[10px] text-slate-400">64GB PRESET</span>
                </div>
                <div className="w-full h-1.5 bg-slate-900 rounded-full mt-2 overflow-hidden">
                  <div className="h-full bg-cyan-500 rounded-full transition-all duration-500" style={{ width: `${activeNode.memory}%` }} />
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950/90 border border-slate-800 flex flex-col justify-between">
                <span className="text-slate-400 text-[11px] mb-1">BANDWIDTH I/O</span>
                <div className="flex items-baseline justify-between">
                  <span className="text-purple-400 font-bold text-lg">10 Gbps</span>
                  <span className="text-[10px] text-slate-400">FIBER SYNC</span>
                </div>
                <div className="w-full h-1.5 bg-slate-900 rounded-full mt-2 overflow-hidden">
                  <div className="h-full bg-purple-500 rounded-full w-4/5" />
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950/90 border border-slate-800 flex flex-col justify-between">
                <span className="text-slate-400 text-[11px] mb-1">SECURITY FIREWALL</span>
                <div className="flex items-baseline justify-between">
                  <span className="text-amber-300 font-bold text-lg">WAF ACTIVE</span>
                  <span className="text-[10px] text-emerald-400">🔒 SECURE</span>
                </div>
                <div className="w-full h-1.5 bg-slate-900 rounded-full mt-2 overflow-hidden">
                  <div className="h-full bg-amber-400 rounded-full w-full animate-pulse" />
                </div>
              </div>
            </div>

            {/* Active Services Managed */}
            <div className="space-y-3">
              <span className="font-['JetBrains_Mono'] text-xs font-bold text-slate-300 uppercase tracking-wider block">
                🛠 {lang === 'tr' ? 'BU DÜĞÜMDE ENTEGRE DESTEK YÜRÜTÜLEN SERVİSLER:' : 'SERVICES MANAGED ON THIS NODE INSTANCE:'}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-['JetBrains_Mono'] text-xs">
                {activeNode.services.map((svc, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-950 border border-slate-800/90 flex items-center justify-between gap-2 shadow-inner">
                    <div className="flex items-center gap-2 truncate">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span className="text-slate-200 font-semibold truncate">{svc.name}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-slate-900 text-slate-400 text-[11px] shrink-0 border border-slate-800">
                      PORT {svc.port}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Console output / Ping Test Results & Realtime Feed */}
            <div className="space-y-2 pt-4 border-t border-slate-800">
              <div className="flex items-center justify-between text-xs font-['JetBrains_Mono']">
                <span className="text-cyan-400 font-bold flex items-center gap-1.5">
                  <Terminal className="w-4 h-4" /> {t('lab.console')}
                </span>
                <span className="text-slate-500 text-[11px]">AUTOSCROLL ● ENABLED</span>
              </div>
              
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800/90 font-['JetBrains_Mono'] text-xs text-slate-300 h-44 overflow-y-auto space-y-1.5 shadow-inner">
                {pingLog.length > 0 && (
                  <div className="mb-3 pb-2 border-b border-cyan-500/30 text-cyan-300 space-y-1 bg-cyan-950/30 p-2 rounded">
                    {pingLog.map((line, idx) => (
                      <p key={idx} className="leading-snug">{line}</p>
                    ))}
                  </div>
                )}
                {serverLogs.map((log, idx) => (
                  <p key={idx} className="text-slate-400 hover:text-white transition-colors">
                    {log}
                  </p>
                ))}
                <p className="text-slate-600 text-[11px]">&gt; Daemon event monitoring thread active on IP {activeNode.ip}...</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
