"use client";

import Header from './components/Header';
import Footer from './components/Footer';

export default function Home() {
    return (
        <>
            <Header />
            <main>
                {/* Hero Section - Beige Theme */}
                <section className="relative pt-32 pb-0 overflow-hidden bg-[#F5F3EE] px-6">
                    {/* Background Video Layer */}
                    <div className="absolute inset-20 pointer-events-none overflow-hidden">
                        <video
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="absolute inset-0 w-full h-full object-cover opacity-90 mix-blend-multiply"
                        >
                            <source src="/hero-background.webm" type="video/webm" />
                        </video>
                    </div>

                    {/* Background Illustration Layer */}
                    <div className="absolute inset-0 pointer-events-none">
                        {/* Wireframe Globe (Simplified SVG) */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] opacity-[0.03]">
                            <svg viewBox="0 0 100 100" className="w-full h-full stroke-neutral-900 fill-none" strokeWidth="0.1">
                                <circle cx="50" cy="50" r="48" />
                                <path d="M2 50 Q 50 10 98 50" />
                                <path d="M2 50 Q 50 90 98 50" />
                                <path d="M50 2 Q 10 50 50 98" />
                                <path d="M50 2 Q 90 50 50 98" />
                                <ellipse cx="50" cy="50" rx="30" ry="48" />
                                <ellipse cx="50" cy="50" rx="48" ry="30" />
                            </svg>
                        </div>

                        {/* Floating Icons with smoother animations */}
                        <div className="absolute top-[35%] left-[15%] p-4 bg-white/90 backdrop-blur-sm rounded-xl shadow-xl border border-neutral-200 animate-bounce" style={{ animationDuration: '3s', animationTimingFunction: 'ease-in-out' }}>
                            <svg className="w-8 h-8 text-neutral-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <rect x="2" y="2" width="20" height="20" rx="4" strokeWidth="2" />
                                <path d="M6 12h12M12 6v12" strokeWidth="2" strokeLinecap="round" />
                            </svg>
                        </div>
                        <div className="absolute top-[45%] right-[12%] p-4 bg-white/90 backdrop-blur-sm rounded-xl shadow-xl border border-neutral-200 animate-pulse" style={{ animationDuration: '2s' }}>
                            <svg className="w-8 h-8 text-neutral-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path d="M2 17l10 5 10-5M2 12l10 5 10-5M12 2l10 5-10 5-10-5 10-5z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                        <div className="absolute bottom-[25%] left-[20%] p-4 bg-white/90 backdrop-blur-sm rounded-xl shadow-xl border border-neutral-200 animate-bounce" style={{ animationDuration: '4s', animationDelay: '0.5s', animationTimingFunction: 'ease-in-out' }}>
                            <svg className="w-8 h-8 text-neutral-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>

                        {/* Green Accent Line */}
                        <svg className="absolute inset-0 w-full h-full opacity-20" preserveAspectRatio="none">
                            <path d="M 150 400 Q 400 650 1100 450" fill="none" stroke="#10b981" strokeWidth="2" />
                        </svg>
                    </div>

                    <div className="container mx-auto relative z-10 flex flex-col items-center text-center">
                        {/* News Banner */}
                        <div className="inline-flex items-center gap-3 px-6 py-2 bg-[#FEE2D5]/95 backdrop-blur-sm border border-[#FDBA74]/30 rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-[#9A3412] mb-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                            <span className="opacity-60">▶</span>
                            TRUSTED BY 10,000+ DEVELOPERS — 99.9% UPTIME SLA — DEPLOY IN UNDER 60 SECONDS
                            <span className="opacity-60">◀</span>
                        </div>

                        {/* Massive Stacked Typography - Reduced Size */}
                        <div className="mb-10 space-y-0 text-neutral-900 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
                            <h1 className="text-[50px] md:text-[80px] font-display font-semibold leading-[0.9] tracking-tight uppercase flex flex-col items-center">
                                <span>THE MODERN</span>
                                <span>CLOUD PLATFORM</span>
                                <span>FOR DEVELOPERS</span>
                            </h1>
                        </div>

                        {/* Subheading */}
                        <p className="text-xl text-neutral-500 max-w-2xl mx-auto mb-16 font-light leading-relaxed animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300">
                            Deploy web applications instantly from GitHub. Zero configuration required.
                            Automatic SSL, global CDN, and infinite scalability.
                        </p>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row items-center gap-4 mb-24 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-400">
                            <a href="#signup" className="px-14 py-5 bg-primary-600 text-white rounded-xl text-xs font-black uppercase tracking-[0.25em] hover:bg-primary-700 transition-all shadow-xl hover:-translate-y-1 active:scale-95">
                                GET STARTED
                            </a>
                            <a href="#expert" className="px-14 py-5 bg-transparent border-2 border-primary-600 text-primary-600 rounded-xl text-xs font-black uppercase tracking-[0.25em] hover:bg-primary-600 hover:text-white transition-all hover:-translate-y-1 active:scale-95">
                                TALK TO AN EXPERT
                            </a>
                        </div>

                        {/* Realistic Terminal */}
                        <div className="w-full max-w-4xl relative group animate-in fade-in zoom-in-95 duration-1200 delay-600">
                            <div className="bg-neutral-900/95 backdrop-blur-md rounded-2xl overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] border border-white/[0.05]">
                                {/* Window Header */}
                                <div className="flex items-center justify-between px-6 py-4 bg-neutral-800/50 border-b border-white/5">
                                    <div className="flex gap-2">
                                        <div className="w-3.5 h-3.5 rounded-full bg-[#FF5F56]"></div>
                                        <div className="w-3.5 h-3.5 rounded-full bg-[#FFBD2E]"></div>
                                        <div className="w-3.5 h-3.5 rounded-full bg-[#27C93F]"></div>
                                    </div>
                                    <span className="text-[10px] font-mono font-bold text-neutral-500 uppercase tracking-widest">foxnett_cli_v2.0.sh</span>
                                    <div className="w-10"></div>
                                </div>

                                {/* Terminal Content */}
                                <div className="p-10 font-mono text-sm text-left space-y-4">
                                    <div className="flex gap-4">
                                        <span className="text-success font-bold">~</span>
                                        <span className="text-white">git push origin main</span>
                                    </div>
                                    <div className="text-neutral-500 pl-8">
                                        % Total    % Received % Xferd  Average Speed   Time    Time     Time  Current
                                        <br />
                                        100  1248  100  1248    0     0   5212      0 --:--:-- --:--:-- --:--:--  5243
                                    </div>
                                    <div className="flex gap-4 pt-4">
                                        <span className="text-success font-bold">~</span>
                                        <span className="text-white">foxnett deploy</span>
                                    </div>
                                    <div className="space-y-1 pl-8">
                                        <div className="flex items-center gap-3 text-success">
                                            <span>✓</span> <span>Building application...</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-success">
                                            <span>✓</span> <span>Provisioning global edge resources...</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-success">
                                            <span>✓</span> <span>Propagation complete in 42ms</span>
                                        </div>
                                    </div>
                                    <div className="pt-4 flex items-center gap-4">
                                        <span className="text-success font-bold">~</span>
                                        <span className="px-3 py-1 bg-success/10 text-success border border-success/20 rounded text-[10px] font-bold uppercase tracking-wider">
                                            LIVE: https://app.foxnett.cloud 🚀
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Decoration Glow */}
                            <div className="absolute -inset-10 bg-success/10 blur-[100px] -z-10 rounded-full opacity-30"></div>
                        </div>
                    </div>
                </section>

                {/* Trusted By Section */}
                <section className="bg-[#F5F3EE] overflow-hidden mt-2 relative z-20">
                    <div className="container mx-auto px-6 pt-0 pb-12">
                        <div className="bg-white/70 backdrop-blur-2xl rounded-[3rem] border border-neutral-200/40 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.08)] px-8 py-3 relative">
                            {/* Subtle Ambient Glow */}
                            <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary-500/5 blur-[100px] rounded-full pointer-events-none"></div>

                            <div className="flex flex-col lg:flex-row items-center gap-8 relative z-10">
                                {/* Text Label */}
                                <div className="shrink-0 text-left">
                                    <h3 className="text-[9px] font-black text-neutral-400 uppercase tracking-[0.3em] mb-0.5">
                                        TRUSTED BY THE MOST
                                    </h3>
                                    <p className="text-lg font-display font-bold text-neutral-900 uppercase tracking-tight">
                                        AMBITIOUS TEAMS
                                    </p>
                                </div>

                                {/* Infinite Scrolling Logos - Now Side-by-Side */}
                                <div className="flex-1 relative overflow-hidden">
                                    {/* Gradient Masks */}
                                    <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-white/0 to-transparent z-10"></div>
                                    <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-white/0 to-transparent z-10"></div>

                                    <div className="flex animate-scroll-left">
                                        {/* First set of logos */}
                                        <div className="flex items-center gap-12 md:gap-16 px-4 shrink-0">
                                            <div className="grayscale hover:grayscale-0 transition-all duration-300 hover:scale-105">
                                                <span className="text-2xl md:text-3xl font-black text-neutral-400/60 hover:text-neutral-900 transition-colors uppercase tracking-widest">Airbnb</span>
                                            </div>
                                            <div className="grayscale hover:grayscale-0 transition-all duration-300 hover:scale-105">
                                                <span className="text-2xl md:text-3xl font-black text-neutral-400/60 hover:text-neutral-900 transition-colors uppercase tracking-widest">Intel</span>
                                            </div>
                                            <div className="grayscale hover:grayscale-0 transition-all duration-300 hover:scale-105">
                                                <span className="text-2xl md:text-3xl font-black text-neutral-400/60 hover:text-neutral-900 transition-colors uppercase tracking-widest">Meilisearch</span>
                                            </div>
                                            <div className="grayscale hover:grayscale-0 transition-all duration-300 hover:scale-105">
                                                <span className="text-2xl md:text-3xl font-black text-neutral-400/60 hover:text-neutral-900 transition-colors uppercase tracking-widest">MongoDB</span>
                                            </div>
                                            <div className="grayscale hover:grayscale-0 transition-all duration-300 hover:scale-105">
                                                <span className="text-2xl md:text-3xl font-black text-neutral-400/60 hover:text-neutral-900 transition-colors uppercase tracking-widest">NEON</span>
                                            </div>
                                            <div className="grayscale hover:grayscale-0 transition-all duration-300 hover:scale-105">
                                                <span className="text-2xl md:text-3xl font-black text-neutral-400/60 hover:text-neutral-900 transition-colors uppercase tracking-widest">Vercel</span>
                                            </div>
                                        </div>
                                        {/* Duplicate set */}
                                        <div className="flex items-center gap-12 md:gap-16 px-4 shrink-0">
                                            <div className="grayscale hover:grayscale-0 transition-all duration-300 hover:scale-105">
                                                <span className="text-2xl md:text-3xl font-black text-neutral-400/60 hover:text-neutral-900 transition-colors uppercase tracking-widest">Airbnb</span>
                                            </div>
                                            <div className="grayscale hover:grayscale-0 transition-all duration-300 hover:scale-105">
                                                <span className="text-2xl md:text-3xl font-black text-neutral-400/60 hover:text-neutral-900 transition-colors uppercase tracking-widest">Intel</span>
                                            </div>
                                            <div className="grayscale hover:grayscale-0 transition-all duration-300 hover:scale-105">
                                                <span className="text-2xl md:text-3xl font-black text-neutral-400/60 hover:text-neutral-900 transition-colors uppercase tracking-widest">Meilisearch</span>
                                            </div>
                                            <div className="grayscale hover:grayscale-0 transition-all duration-300 hover:scale-105">
                                                <span className="text-2xl md:text-3xl font-black text-neutral-400/60 hover:text-neutral-900 transition-colors uppercase tracking-widest">MongoDB</span>
                                            </div>
                                            <div className="grayscale hover:grayscale-0 transition-all duration-300 hover:scale-105">
                                                <span className="text-2xl md:text-3xl font-black text-neutral-400/60 hover:text-neutral-900 transition-colors uppercase tracking-widest">NEON</span>
                                            </div>
                                            <div className="grayscale hover:grayscale-0 transition-all duration-300 hover:scale-105">
                                                <span className="text-2xl md:text-3xl font-black text-neutral-400/60 hover:text-neutral-900 transition-colors uppercase tracking-widest">Vercel</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Add animation keyframes */}
                    <style jsx>{`
                        @keyframes scroll-left {
                            0% {
                                transform: translateX(0);
                            }
                            100% {
                                transform: translateX(-50%);
                            }
                        }
                        .animate-scroll-left {
                            animation: scroll-left 30s linear infinite;
                        }
                        .animate-scroll-left:hover {
                            animation-play-state: paused;
                        }
                    `}</style>
                </section>

                {/* Designed for Growth: Features Grid */}
                <section className="py-20 bg-neutral-50">
                    <div className="container mx-auto px-6">
                        <div className="text-center mb-12">
                            <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary-600 mb-6">Features</h2>
                            <p className="text-4xl md:text-5xl font-black text-neutral-900 uppercase italic">Push to Deploy</p>
                        </div>

                        {/* Dashboard Showcase */}
                        <div className="mb-16 bg-white rounded-[3rem] border border-neutral-200/50 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.1)] overflow-hidden lg:flex items-center">
                            <div className="lg:w-1/2 p-12 lg:p-16 text-left space-y-8">
                                <div>
                                    <h3 className="text-[11px] font-black text-primary-600 uppercase tracking-[0.3em] mb-4">Unified Control</h3>
                                    <h4 className="text-3xl font-black text-neutral-900 uppercase italic leading-tight">Your Infrastructure, <br />Simplified.</h4>
                                </div>
                                <p className="text-neutral-500 leading-relaxed text-sm max-w-md">
                                    Monitor builds, manage environment variables, and scale your applications globally with our intuitive developer dashboard.
                                </p>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-1">
                                        <div className="text-2xl font-black text-neutral-900">99.9%</div>
                                        <div className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest">Uptime Guarantee</div>
                                    </div>
                                    <div className="space-y-1">
                                        <div className="text-2xl font-black text-neutral-900">&lt;1s</div>
                                        <div className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest">Global Propagation</div>
                                    </div>
                                </div>
                            </div>
                            <div className="lg:w-1/2 bg-neutral-50 p-8 lg:p-12 h-full flex items-center">
                                <img
                                    src="/dashboard.png"
                                    alt="Foxnett Cloud Dashboard"
                                    className="w-full rounded-2xl shadow-2xl border border-neutral-200 transform lg:rotate-2 hover:rotate-0 transition-transform duration-700"
                                />
                            </div>
                        </div>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-neutral-200 border border-neutral-200 rounded-[2.5rem] overflow-hidden shadow-2xl transition-all">
                            {[
                                {
                                    title: "GitHub Integration",
                                    desc: "Connect your repository once. Every push triggers a deployment.",
                                    features: ["One-click OAuth", "Auto Framework Detection", "Secure Webhooks"]
                                },
                                {
                                    title: "Automatic SSL",
                                    desc: "Every site gets free HTTPS certificates automatically.",
                                    features: ["Zero Configuration", "Let's Encrypt", "Auto Renewal"],
                                    accent: true
                                },
                                {
                                    title: "One-Click Apps",
                                    desc: "Deploy production-ready apps instantly.",
                                    features: ["WordPress", "Ghost", "n8n & Matomo"]
                                },
                                {
                                    title: "Managed Databases",
                                    desc: "Production-ready databases with backups and scaling.",
                                    features: ["MySQL & PostgreSQL", "Daily Backups", "Zero-downtime Scaling"]
                                }
                            ].map((item, idx) => (
                                <div key={idx} className={`p-10 bg-white group hover:bg-neutral-50 transition-colors ${item.accent ? 'ring-2 ring-primary-600 ring-inset z-10' : ''}`}>
                                    <h3 className="text-2xl font-black text-neutral-900 mb-6 uppercase tracking-tight">{item.title}</h3>
                                    <p className="text-sm text-neutral-500 mb-10 leading-relaxed">{item.desc}</p>
                                    <ul className="space-y-3 mb-12">
                                        {item.features.map((f, i) => (
                                            <li key={i} className="flex items-center gap-3 text-[11px] font-bold text-neutral-400 uppercase tracking-widest">
                                                <span className="w-1 h-1 rounded-full bg-primary-600"></span>
                                                {f}
                                            </li>
                                        ))}
                                    </ul>
                                    <a href="#" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-neutral-900 group-hover:gap-4 transition-all">
                                        Explore <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Detailed Comparison Table */}
                {/* Detailed Comparison Table */}
                <section className="py-32 bg-white relative overflow-hidden">
                    {/* Subtle Blueprint Grid Effect */}
                    <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

                    <div className="container mx-auto px-6 relative z-10">
                        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                            <div className="max-w-2xl">
                                <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-100 rounded-full text-[10px] font-black uppercase tracking-widest text-neutral-500 mb-6">
                                    <span className="w-1.5 h-1.5 rounded-full bg-primary-600 animate-pulse"></span>
                                    System Performance
                                </div>
                                <h2 className="text-4xl md:text-5xl font-black text-neutral-900 uppercase mb-6 tracking-tighter italic">Infrastructure <span className="text-primary-600">Specs</span></h2>
                                <p className="text-neutral-500 text-lg leading-relaxed">
                                    A deep dive into the bare-metal hardware and software virtualization layers that power your mission-critical applications.
                                </p>
                            </div>
                            <div className="flex items-center gap-4 text-[10px] font-bold text-neutral-400 uppercase tracking-widest bg-neutral-50 p-4 rounded-2xl border border-neutral-100">
                                <span>Updated hourly</span>
                                <span className="w-1 h-1 rounded-full bg-neutral-200"></span>
                                <span>Global Clusters</span>
                            </div>
                        </div>

                        <div className="relative group">
                            {/* Decorative background glow */}
                            <div className="absolute -inset-4 bg-primary-600/5 blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>

                            <div className="overflow-x-auto bg-white border border-neutral-200 rounded-[2.5rem] shadow-[0_32px_120px_-20px_rgba(0,0,0,0.08)] backdrop-blur-sm relative">
                                <table className="w-full text-left border-collapse">
                                    <thead className="bg-[#FAF9F6] border-b border-neutral-100">
                                        <tr>
                                            <th className="px-10 py-8 text-[11px] font-black uppercase tracking-[0.3em] text-neutral-400">Hardware Layer</th>
                                            <th className="px-10 py-8">
                                                <div className="space-y-1">
                                                    <div className="text-[11px] font-black uppercase tracking-[0.3em] text-neutral-900">GPU Clusters</div>
                                                    <div className="text-[9px] font-bold text-primary-600 uppercase tracking-widest">H100 Ready</div>
                                                </div>
                                            </th>
                                            <th className="px-10 py-8">
                                                <div className="space-y-1">
                                                    <div className="text-[11px] font-black uppercase tracking-[0.3em] text-neutral-900">Enterprise CPU</div>
                                                    <div className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest">High-Compute</div>
                                                </div>
                                            </th>
                                            <th className="px-10 py-8">
                                                <div className="space-y-1 flex items-center gap-2">
                                                    <div className="text-[11px] font-black uppercase tracking-[0.3em] text-neutral-900">Edge Serverless</div>
                                                    <span className="px-2 py-0.5 bg-neutral-900 text-white text-[8px] font-black rounded uppercase">Beta</span>
                                                </div>
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-neutral-50">
                                        {[
                                            ["Architecture", "NVIDIA H100 Tensor Core", "AMD EPYC 9004 Series", "Firecracker VMM"],
                                            ["Memory Spec", "80GB HBM3e @ 4.8TB/s", "DDR5 4800MHz ECC", "Distributed Pooled RAM"],
                                            ["Ethernet Fabric", "400Gbps NDR InfiniBand", "100Gbps Dual-Port", "Global Mesh Network"],
                                            ["Storage Deck", "NVMe Gen5 RAID 10", "Enterprise SAS SSD", "RAM-Backed Ephemeral"],
                                            ["Cold Start", "Zero (Always Warm)", "Zero (Always Warm)", "< 20ms Instant Scaling"],
                                            ["SLA Guarantee", "99.999% Service Level", "99.99% Core Uptime", "99.95% Edge Availability"]
                                        ].map((row, i) => (
                                            <tr key={i} className="hover:bg-neutral-50/80 transition-all duration-300 group/row">
                                                <td className="px-10 py-6">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-neutral-200 group-hover/row:bg-primary-600 transition-colors"></div>
                                                        <span className="text-sm font-bold text-neutral-900 uppercase tracking-tight">{row[0]}</span>
                                                    </div>
                                                </td>
                                                <td className="px-10 py-6 text-sm text-neutral-600 font-medium">{row[1]}</td>
                                                <td className="px-10 py-6 text-sm text-neutral-600 font-medium">{row[2]}</td>
                                                <td className="px-10 py-6 text-sm text-neutral-500 italic font-medium">{row[3]}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Additional info footer */}
                        <div className="mt-12 flex flex-wrap justify-center gap-x-12 gap-y-6 opacity-30">
                            {['PCI DSS Compliant', 'ISO 27001 Certified', 'SOC2 Type II', 'GDPR Ready'].map((text, i) => (
                                <div key={i} className="flex items-center gap-2">
                                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                        <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    <span className="text-xs font-black uppercase tracking-widest">{text}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* How It Works - High Impact Section */}
                <section className="py-32 bg-[#050505] relative overflow-hidden">
                    {/* Background Noise & Radial Gradients */}
                    <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
                    <div className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] bg-primary-600/10 blur-[120px] rounded-full"></div>
                    <div className="absolute -bottom-1/4 -left-1/4 w-[800px] h-[800px] bg-primary-900/10 blur-[120px] rounded-full"></div>

                    <div className="container mx-auto px-6 relative z-10">
                        <div className="max-w-4xl mx-auto text-center mb-24">
                            <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary-500 mb-6">Workflow</h2>
                            <h3 className="text-4xl md:text-6xl font-black text-white uppercase italic tracking-tighter mb-8">
                                How It <span className="text-primary-500">Works</span>
                            </h3>
                            <p className="text-xl text-neutral-400 font-light leading-relaxed max-w-2xl mx-auto">
                                From Code to Production in 3 Steps. We've removed the friction so you can focus on building.
                            </p>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
                            {/* Steps Column */}
                            <div className="space-y-12">
                                {[
                                    {
                                        step: "01",
                                        title: "Connect",
                                        desc: "Connect your GitHub repository with one click. Foxnett auto-detects your framework and configuration.",
                                        icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
                                    },
                                    {
                                        step: "02",
                                        title: "Deploy",
                                        desc: "Push your code. Every commit triggers a new build and deployment automatically.",
                                        icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                                    },
                                    {
                                        step: "03",
                                        title: "Scale",
                                        desc: "Traffic spikes are handled automatically using global edge infrastructure.",
                                        icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                    }
                                ].map((item, idx) => (
                                    <div key={idx} className="group relative flex gap-8 items-start p-8 rounded-[2rem] hover:bg-white/[0.03] transition-all duration-500 border border-transparent hover:border-white/5">
                                        <div className="shrink-0 w-16 h-16 rounded-2xl bg-neutral-900 border border-white/10 flex items-center justify-center text-primary-500 group-hover:scale-110 group-hover:bg-primary-500 group-hover:text-black transition-all duration-500">
                                            {item.icon}
                                        </div>
                                        <div className="space-y-3">
                                            <div className="flex items-center gap-4">
                                                <span className="text-[10px] font-black text-neutral-600 tracking-[0.3em] font-mono">{item.step}</span>
                                                <h4 className="text-2xl font-black text-white uppercase tracking-tight italic">{item.title}</h4>
                                            </div>
                                            <p className="text-neutral-400 leading-relaxed text-sm">
                                                {item.desc}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Visual Visualization Column */}
                            <div className="relative">
                                {/* The "Heart" of the platform visual */}
                                <div className="bg-neutral-900/50 backdrop-blur-xl rounded-[2.5rem] border border-white/10 p-8 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.5)]">
                                    <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-3 h-3 rounded-full bg-success shadow-[0_0_10px_rgba(16,185,129,0.5)] animate-pulse"></div>
                                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400">System Live</span>
                                        </div>
                                        <div className="text-[10px] font-mono text-neutral-500"> foxnett.app/build/prod_429a </div>
                                    </div>

                                    {/* Terminal Interface */}
                                    <div className="space-y-6 font-mono text-xs">
                                        <div className="space-y-2">
                                            <div className="text-neutral-500"> [SYSTEM] Initializing build agent... </div>
                                            <div className="flex gap-2">
                                                <span className="text-primary-500">➜</span>
                                                <span className="text-white">git push origin main</span>
                                            </div>
                                        </div>

                                        <div className="p-4 bg-black/40 rounded-xl border border-white/5 space-y-3">
                                            <div className="flex items-center gap-3">
                                                <div className="w-1 h-4 bg-primary-500 rounded-full animate-pulse"></div>
                                                <span className="text-neutral-300 italic">Optimizing assets... (84%)</span>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <div className="w-1 h-4 bg-primary-500 rounded-full"></div>
                                                <span className="text-neutral-300 italic">Deploying to 24 edge nodes...</span>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <div className="w-1 h-4 bg-success rounded-full"></div>
                                                <span className="text-success font-bold">✓ Production deployment successful.</span>
                                            </div>
                                        </div>

                                        {/* Deployment Card */}
                                        <div className="pt-4">
                                            <div className="relative group/card cursor-pointer">
                                                <div className="absolute -inset-1 bg-gradient-to-r from-primary-500 to-primary-900 rounded-2xl blur opacity-25 group-hover/card:opacity-50 transition duration-1000"></div>
                                                <div className="relative bg-black rounded-2xl p-6 border border-white/10 flex items-center justify-between">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-12 h-12 bg-neutral-900 rounded-lg flex items-center justify-center border border-white/5">
                                                            <div className="w-6 h-6 bg-success/20 rounded-full border border-success/50 flex items-center justify-center">
                                                                <div className="w-2 h-2 bg-success rounded-full scale-animation"></div>
                                                            </div>
                                                        </div>
                                                        <div>
                                                            <div className="text-white font-bold text-sm">your-awesome-app.com</div>
                                                            <div className="text-[9px] font-black text-success uppercase tracking-widest mt-1">Live Now</div>
                                                        </div>
                                                    </div>
                                                    <svg className="w-5 h-5 text-neutral-500 translate-x-0 group-hover/card:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Floating Code Snippet for Impact */}
                                <div className="absolute -bottom-6 -right-6 md:-right-12 p-6 bg-white rounded-2xl shadow-2xl border border-neutral-200 text-neutral-900 hidden md:block animate-bounce" style={{ animationDuration: '6s' }}>
                                    <div className="flex items-center gap-3 mb-2 pb-2 border-b border-neutral-100">
                                        <div className="w-2 h-2 rounded-full bg-red-400"></div>
                                        <div className="text-[10px] font-black uppercase tracking-widest text-neutral-400 text-[8px]">Commit 429a</div>
                                    </div>
                                    <div className="font-mono text-[10px] space-y-1">
                                        <div className="text-neutral-400 italic">// simple as that</div>
                                        <div><span className="text-primary-600 font-bold">export const</span> config = {'{'}</div>
                                        <div className="pl-4">runtime: <span className="text-primary-600">'edge'</span></div>
                                        <div>{'}'};</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <style jsx>{`
                        @keyframes scale-animation {
                            0% { transform: scale(1); opacity: 1; }
                            50% { transform: scale(1.5); opacity: 0.5; }
                            100% { transform: scale(1); opacity: 1; }
                        }
                        .scale-animation {
                            animation: scale-animation 2s ease-in-out infinite;
                        }
                    `}</style>
                </section>

                {/* Features Overview - Compact & Polished */}
                <section className="py-20 bg-white relative overflow-hidden">
                    {/* Background Accents */}
                    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neutral-100 to-transparent"></div>
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-[0.012] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

                    <div className="container mx-auto px-6 relative z-10">
                        <div className="text-center max-w-2xl mx-auto mb-12">
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-100 rounded-full text-[9px] font-black uppercase tracking-[0.2em] text-neutral-500 mb-4">
                                <span className="w-1.5 h-1.5 rounded-full bg-primary-600"></span>
                                Platform Features
                            </div>
                            <h2 className="text-3xl md:text-4xl font-black text-neutral-900 uppercase italic tracking-tighter mb-4">
                                Scale with <span className="text-primary-600">Precision</span>
                            </h2>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                            {[
                                {
                                    icon: (
                                        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="2.5">
                                            <path d="M7 11L12 6L17 11M12 18V7" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    ),
                                    title: 'Push to Deploy',
                                    desc: 'Automatic deployments. Zero configuration, seamless propagation.'
                                },
                                {
                                    icon: (
                                        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="2.5">
                                            <path d="M12 15V17M6 21H18M12 3L7 8H17L12 3Z" strokeLinecap="round" strokeLinejoin="round" />
                                            <rect x="5" y="8" width="14" height="10" rx="2" />
                                        </svg>
                                    ),
                                    title: 'Auto SSL',
                                    desc: 'Auto Let\'s Encrypt certificates for all your custom domains.'
                                },
                                {
                                    icon: (
                                        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="2.5">
                                            <path d="M3 10H21M7 14L3 18M17 14L21 18M3 6L21 6" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    ),
                                    title: 'Rollbacks',
                                    desc: 'Revert instantly to any previous deployment state.'
                                },
                                {
                                    icon: (
                                        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="2.5">
                                            <path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" />
                                            <path d="M12 3C14.5001 5.5 15.5 8.5 15.5 12C15.5 15.5 14.5001 18.5 12 21C9.4999 18.5 8.5 15.5 8.5 12C8.5 8.5 9.4999 5.5 12 3Z" />
                                            <path d="M3 12H21" />
                                        </svg>
                                    ),
                                    title: 'Anycast CDN',
                                    desc: 'Serve traffic from the edge closest to your users globally.'
                                },
                                {
                                    icon: (
                                        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="2.5">
                                            <path d="M12 15V17M12 7V9M12 11V13" strokeLinecap="round" strokeLinejoin="round" />
                                            <rect x="5" y="5" width="14" height="14" rx="2" />
                                        </svg>
                                    ),
                                    title: 'Secure Secrets',
                                    desc: 'Enterprise-grade encryption for all environment variables.'
                                },
                                {
                                    icon: (
                                        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="2.5">
                                            <path d="M4 6H20M4 12H20M4 18H20" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    ),
                                    title: 'Real-time Logs',
                                    desc: 'Stream application logs directly with millisecond latency.'
                                },
                            ].map((feature, i) => (
                                <div key={i} className="group p-6 bg-white border border-neutral-100 rounded-3xl hover:border-primary-600/20 transition-all duration-500 hover:shadow-xl relative overflow-hidden">
                                    <div className="flex items-center gap-4 relative z-10">
                                        <div className="w-10 h-10 bg-neutral-50 rounded-xl flex items-center justify-center text-neutral-900 group-hover:bg-primary-600 group-hover:text-white transition-all duration-500 shadow-sm shrink-0">
                                            {feature.icon}
                                        </div>
                                        <div className="space-y-1">
                                            <h4 className="text-sm font-black text-neutral-900 uppercase tracking-tight italic group-hover:text-primary-600 transition-colors">
                                                {feature.title}
                                            </h4>
                                            <p className="text-[11px] text-neutral-500 font-medium leading-tight">
                                                {feature.desc}
                                            </p>
                                        </div>
                                    </div>
                                    {/* Subtle Gradient Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-primary-600/0 up-to-primary-600/[0.02] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Framework Support - Redesigned to match improvement.png */}
                <section className="py-24 bg-[#0A0B10] relative overflow-hidden">
                    {/* Grid Background */}
                    <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0A0B10]/50 to-[#0A0B10]"></div>

                    <div className="container mx-auto px-4 relative z-10">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                                Works with Your Favorite Frameworks
                            </h2>
                            <p className="text-lg text-gray-400 max-w-3xl mx-auto">
                                Foxnett Cloud automatically detects your stack and configures everything for you
                            </p>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-8">
                            {/* Block 1: Languages & Frameworks */}
                            <div className="group bg-gray-900/40 border border-gray-800/50 rounded-[2rem] p-8 md:p-10 hover:border-green-500/30 transition-all duration-500">
                                <div className="grid md:grid-cols-2 gap-10 items-center">
                                    <div className="space-y-6 border-l-2 border-green-500/50 pl-6">
                                        <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight">
                                            Build with the languages and frameworks you love
                                        </h3>
                                        <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                                            Deploy any application seamlessly with native support for popular languages and Docker containers, without any modification.
                                        </p>
                                        <a href="#deploy" className="inline-flex items-center gap-3 text-green-400 font-bold text-sm tracking-widest hover:text-green-300 transition-colors uppercase group/btn">
                                            <span className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse"></span>
                                            Deploy Now
                                            <svg className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                            </svg>
                                        </a>
                                    </div>
                                    <div className="relative">
                                        <div className="grid grid-cols-4 gap-3 p-4 bg-black/40 rounded-2xl border border-gray-800/50 backdrop-blur-sm shadow-2xl">
                                            {[
                                                { name: 'N', label: 'Next.js', color: '#fff' }, { name: 'R', label: 'React', color: '#61DAFB' }, { name: 'V', label: 'Vue', color: '#42B883' }, { name: 'Nu', label: 'Nuxt', color: '#00DC82' },
                                                { name: 'Py', label: 'Python', color: '#3776AB' }, { name: 'Dj', label: 'Django', color: '#092E20' }, { name: 'Fl', label: 'Flask', color: '#fff' }, { name: 'Go', label: 'Go', color: '#00ADD8' },
                                                { name: 'Rs', label: 'Rust', color: '#DEA584' }, { name: 'Node', label: 'Node', color: '#339933' }, { name: 'Dk', label: 'Docker', color: '#2496ED' }, { name: 'Php', label: 'PHP', color: '#777BB4' }
                                            ].map((tool, idx) => (
                                                <div key={idx} className="aspect-square bg-gray-800/20 rounded-xl flex items-center justify-center border border-gray-700/20 hover:border-green-500/50 hover:bg-gray-700/40 transition-all duration-300 group/icon cursor-default" title={tool.label}>
                                                    <span className="text-[10px] md:text-xs font-black opacity-40 group-hover:opacity-100 transition-opacity" style={{ color: tool.color }}>
                                                        {tool.name}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="absolute -inset-4 bg-green-500/5 blur-3xl -z-10 group-hover:bg-green-500/10 transition-colors"></div>
                                    </div>
                                </div>
                            </div>

                            {/* Block 2: Collaborative Development */}
                            <div className="group bg-gray-900/40 border border-gray-800/50 rounded-[2rem] p-8 md:p-10 hover:border-green-500/30 transition-all duration-500">
                                <div className="grid md:grid-cols-2 gap-10 items-center">
                                    <div className="order-2 md:order-1 relative">
                                        <div className="bg-black/60 rounded-2xl border border-gray-800/50 overflow-hidden shadow-2xl backdrop-blur-sm">
                                            <div className="flex items-center gap-1.5 px-3 py-2 bg-gray-800/50 border-b border-gray-700/50">
                                                <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
                                                <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
                                                <div className="w-2 h-2 rounded-full bg-green-500/50"></div>
                                            </div>
                                            <div className="p-4 space-y-3 font-mono text-[10px] md:text-xs">
                                                <div className="flex items-center gap-2">
                                                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                                                    <span className="text-gray-300">Healthy</span>
                                                    <span className="text-gray-600">v1.2.4</span>
                                                    <span className="ml-auto text-gray-500">2m ago</span>
                                                </div>
                                                <div className="p-2 bg-gray-900/80 rounded border border-gray-800 text-gray-400">
                                                    $ git push origin main
                                                    <br />
                                                    <span className="text-green-500">✓</span> Build successful
                                                    <br />
                                                    <span className="text-green-500">✓</span> Deploying to prod...
                                                </div>
                                                <div className="flex items-center gap-2 opacity-50">
                                                    <span className="w-2 h-2 rounded-full bg-gray-600"></span>
                                                    <span className="text-gray-500">Stopped</span>
                                                    <span className="text-gray-600">v1.2.3</span>
                                                    <span className="ml-auto text-gray-500">1h ago</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="absolute -inset-4 bg-green-500/5 blur-3xl -z-10 group-hover:bg-green-500/10 transition-colors"></div>
                                    </div>
                                    <div className="order-1 md:order-2 space-y-6 border-r-2 border-green-500/50 pr-6 text-right">
                                        <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight">
                                            Fearless development and instant deployment
                                        </h3>
                                        <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                                            Experience collaborative development on high-performance cloud infrastructure with a simple Git push.
                                        </p>
                                        <a href="#start" className="inline-flex items-center gap-3 text-green-400 font-bold text-sm tracking-widest hover:text-green-300 transition-colors uppercase group/btn flex-row-reverse">
                                            <span className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse"></span>
                                            Start Now
                                            <svg className="w-4 h-4 transform group-hover/btn:-translate-x-1 transition-transform rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                            </svg>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Marketplace - One-Click App Store UI */}
                <section className="py-32 bg-[#F9FAFB] relative overflow-hidden">
                    {/* Decorative Elements */}
                    <div className="absolute top-0 left-1/4 w-px h-full bg-neutral-200/50 hidden lg:block"></div>
                    <div className="absolute top-0 right-1/4 w-px h-full bg-neutral-200/50 hidden lg:block"></div>

                    <div className="container mx-auto px-6 relative z-10">
                        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                            <div className="max-w-xl">
                                <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-50 rounded-full text-[10px] font-black uppercase tracking-widest text-primary-600 mb-6">
                                    <span className="w-1.5 h-1.5 rounded-full bg-primary-600 animate-pulse"></span>
                                    Marketplace
                                </div>
                                <h2 className="text-4xl md:text-5xl font-black text-neutral-900 uppercase italic tracking-tighter mb-6">
                                    One-Click <span className="text-primary-600">Apps</span>
                                </h2>
                                <p className="text-neutral-500 text-lg leading-relaxed">
                                    Deploy a fully managed software stack in seconds. No SSH, no scripts, no headaches.
                                </p>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Browse 50+ templates</span>
                                <div className="h-10 w-px bg-neutral-200 mx-2"></div>
                                <a href="#marketplace" className="text-[10px] font-black uppercase tracking-widest text-neutral-900 hover:text-primary-600 transition-colors">View All →</a>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {[
                                {
                                    name: 'WordPress',
                                    type: 'CMS',
                                    color: '#21759b',
                                    desc: 'The world\'s most popular CMS, tuned for speed.',
                                    tag: 'Popular',
                                    icon: (
                                        <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
                                            <path d="M12.158 12.786l-2.698 7.84c.806.236 1.657.365 2.54.365 1.047 0 2.051-.181 2.986-.51l-2.828-7.695zm.006-9.113c-1.286 0-2.47.245-3.548.69l3.52 9.612 3.551-9.664a8.216 8.216 0 00-3.523-.638zM3.746 12.068c0 1.488.36 2.89 1.002 4.12l4.807-13.97a8.28 8.28 0 00-5.809 9.85zM21 12.068c0-1.423-.514-2.47-1.028-3.326l-3.086 8.746c.926-1.503 1.414-3.21 1.414-4.82z" />
                                        </svg>
                                    )
                                },
                                {
                                    name: 'Ghost',
                                    type: 'Publishing',
                                    color: '#15171a',
                                    desc: 'Modern publishing for professional creators.',
                                    tag: 'Premium',
                                    icon: (
                                        <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
                                            <path d="M24 6H0V2h24v4zm0 8H0v-4h24v4zm0 8H0v-4h24v4z" />
                                        </svg>
                                    )
                                },
                                {
                                    name: 'n8n',
                                    type: 'Workflow',
                                    color: '#ff6d5a',
                                    desc: 'Low-code automation for every business flow.',
                                    tag: 'Builder',
                                    icon: (
                                        <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
                                            <path d="M17.65 11.2h-2.3c-.15-.75-.45-1.45-.85-2.05l1.65-1.65c.2-.2.2-.5 0-.7l-.6-.6c-.2-.2-.5-.2-.7 0l-1.65 1.65c-.6-.4-1.3-.7-2.05-.85V4.6c0-.3-.2-.5-.5-.5h-.9c-.3 0-.5.2-.5.5v2.3c-.75.15-1.45.45-2.05.85L5.55 6.2c-.2-.2-.5-.2-.7 0l-.6.6c-.2.2-.2.5 0 .7l1.65 1.65c-.4.6-.7 1.3-.85 2.05h-2.3c-.3 0-.5.2-.5.5v.9c0 .3.2.5.5.5h2.3c.15.75.45 1.45.85 2.05l-1.65 1.65c-.2.2-.2.5 0 .7l.6.6c.2.2.5.2.7 0l1.65-1.65c.6.4 1.3.7 2.05.85v2.3c0 .3.2.5.5.5h.9c.3 0 .5-.2.5-.5v-2.3c.75-.15 1.45-.45 2.05-.85l1.65 1.65c.2.2.5.2.7 0l.6-.6c.2-.2.2-.5 0-.7l-1.65-1.65c.4-.6.7-1.3.85-2.05h2.3c.3 0 .5-.2.5-.5v-.9c0-.3-.2-.5-.5-.5z" />
                                        </svg>
                                    )
                                },
                                {
                                    name: 'Matomo',
                                    type: 'Analytics',
                                    color: '#3152a0',
                                    desc: 'Privacy-focused alternative to GA4.',
                                    tag: 'Privacy',
                                    icon: (
                                        <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
                                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-2v2h2v-2zm-4-4h-2v6h2V9zm-4 4H7v2h2v-2z" />
                                        </svg>
                                    )
                                },
                            ].map((app, i) => (
                                <div key={i} className="group bg-white p-8 rounded-[2rem] border border-neutral-200 hover:border-primary-600/30 transition-all duration-500 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)] relative overflow-hidden cursor-pointer">
                                    {/* Hover gradient effect */}
                                    <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-primary-500 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>

                                    <div className="relative z-10">
                                        <div className="flex justify-between items-start mb-8">
                                            <div
                                                className="w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-lg transform group-hover:scale-110 group-hover:-rotate-3 transition-all duration-500 p-3"
                                                style={{ backgroundColor: app.color }}
                                            >
                                                {app.icon}
                                            </div>
                                            <span className="text-[8px] font-black uppercase tracking-widest px-2 py-1 bg-neutral-100 text-neutral-400 rounded group-hover:bg-primary-500 group-hover:text-black transition-colors">{app.tag}</span>
                                        </div>

                                        <div className="space-y-4">
                                            <div>
                                                <h4 className="text-xl font-black text-neutral-900 uppercase tracking-tight italic">{app.name}</h4>
                                                <p className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest mt-1">{app.type} Platform</p>
                                            </div>
                                            <p className="text-neutral-500 text-xs leading-relaxed line-clamp-2">
                                                {app.desc}
                                            </p>
                                            <div className="pt-4 flex items-center justify-between">
                                                <span className="text-[10px] font-black uppercase tracking-widest text-success">Ready to ship</span>
                                                <svg className="w-5 h-5 text-neutral-300 group-hover:text-primary-600 group-hover:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                                </svg>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Developer Testimonials */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                                Loved by Developers Worldwide
                            </h2>
                            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                                Join thousands of developers who ship faster with Foxnett
                            </p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                            {[
                                {
                                    quote: "We migrated from AWS and reduced DevOps time by 90%. Foxnett just works.",
                                    author: "CTO",
                                    role: "Startup",
                                    avatar: "CT"
                                },
                                {
                                    quote: "Push to deploy changed how we ship. Zero downtime deployments.",
                                    author: "Lead Developer",
                                    role: "Agency",
                                    avatar: "LD"
                                },
                                {
                                    quote: "The automatic SSL and CDN setup alone saved us weeks of work. Our sites are faster and more secure than ever.",
                                    author: "Emily Watson",
                                    role: "Full Stack Engineer",
                                    avatar: "EW"
                                }
                            ].map((testimonial, i) => (
                                <div key={i} className="p-6 bg-gray-50 rounded-2xl border border-gray-200 hover:border-primary-600 hover:shadow-lg transition-all">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-accent-500 rounded-full flex items-center justify-center text-white font-bold">
                                            {testimonial.avatar}
                                        </div>
                                        <div>
                                            <div className="font-bold text-gray-900">{testimonial.author}</div>
                                            <div className="text-sm text-gray-500">{testimonial.role}</div>
                                        </div>
                                    </div>
                                    <p className="text-gray-700 leading-relaxed italic">"{testimonial.quote}"</p>
                                    <div className="flex gap-1 mt-4">
                                        {[...Array(5)].map((_, i) => (
                                            <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                            </svg>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>


                {/* Backed By Section */}
                <section className="py-20 border-y border-gray-100 bg-white">
                    <div className="container mx-auto px-4">
                        <p className="text-center text-sm font-bold text-gray-400 uppercase tracking-widest mb-12">
                            Backed by industry leaders
                        </p>
                        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all">
                            <div className="text-3xl font-black text-gray-900 tracking-tighter italic">Accel</div>
                            <div className="text-3xl font-black text-gray-900 tracking-tighter italic">NEO</div>
                            <div className="text-3xl font-black text-gray-900 tracking-tight italic">SEQUOIA</div>
                            <div className="text-3xl font-black text-gray-900 tracking-tighter italic">A16Z</div>
                        </div>
                    </div>
                </section>

                {/* FAQ Section */}
                <section className="py-24 bg-white">
                    <div className="container mx-auto px-4 max-w-4xl">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
                            <p className="text-lg text-gray-600">Got questions? We've got answers.</p>
                        </div>
                        <div className="space-y-4">
                            {[
                                { q: "How does the free tier work?", a: "Start free and scale as you grow. The free tier includes hosting for hobby projects with generous limits. Upgrade to Pro for production workloads starting at $5/month." },
                                { q: "Can I migrate from Vercel or Netlify?", a: "Yes! Migrating to Foxnett is simple. Connect your GitHub repository, and our auto-detection will handle the configuration for most frameworks, dynamic apps, and static sites." },
                                { q: "Do you support server-side databases?", a: "Absolutely. We offer managed PostgreSQL, MySQL, and MariaDB instances with daily backups and zero-downtime scaling." },
                                { q: "What frameworks are supported?", a: "Foxnett supports Next.js, React, Vue, Nuxt, Django, Flask, Laravel, WordPress, and many more. We automatically detect your framework and configure everything for you." }
                            ].map((faq, i) => (
                                <div key={i} className="p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:border-primary-600 transition-colors cursor-pointer group">
                                    <h4 className="text-xl font-bold text-gray-900 mb-2 flex justify-between items-center">
                                        {faq.q}
                                        <span className="text-primary-600 group-hover:rotate-90 transition-transform">→</span>
                                    </h4>
                                    <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Modern CTA Section */}
                <section className="py-32 bg-neutral-50 px-6">
                    <div className="container mx-auto">
                        <div className="bg-neutral-950 rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden shadow-2xl">
                            {/* Ambient background effect */}
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-primary-600/10 to-transparent pointer-events-none"></div>

                            <div className="relative z-10 space-y-10">
                                <h2 className="text-5xl md:text-7xl font-black text-white uppercase italic tracking-tighter">
                                    Ready to <span className="text-primary-500">Scale?</span>
                                </h2>
                                <p className="text-xl text-neutral-400 max-w-2xl mx-auto leading-relaxed">
                                    Join the next generation of engineers building on the world's most programmable infrastructure.
                                </p>
                                <div className="flex flex-col items-center gap-8">
                                    <a href="#signup" className="px-12 py-6 bg-white text-neutral-900 rounded-2xl text-lg font-black uppercase tracking-widest hover:bg-neutral-100 transition-all hover:-translate-y-1 shadow-xl">
                                        Start Deploying Free
                                    </a>
                                    <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-[0.2em] text-neutral-500">
                                        <span>Free Tier Available</span>
                                        <span className="w-1 h-1 rounded-full bg-neutral-800"></span>
                                        <span>No Credit Card Required</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
