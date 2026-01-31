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
                            <path d="M 150 400 Q 400 650 1100 450" fill="none" stroke="#22c55e" strokeWidth="2" />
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
                            <a href="#signup" className="px-14 py-5 bg-neutral-900 text-white rounded-xl text-xs font-black uppercase tracking-[0.25em] hover:bg-neutral-800 transition-all shadow-xl hover:-translate-y-1 active:scale-95">
                                GET STARTED
                            </a>
                            <a href="#expert" className="px-14 py-5 bg-transparent border-2 border-neutral-900 text-neutral-900 rounded-xl text-xs font-black uppercase tracking-[0.25em] hover:bg-neutral-900 hover:text-white transition-all hover:-translate-y-1 active:scale-95">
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
                                        <span className="text-[#22c55e] font-bold">~</span>
                                        <span className="text-white">git push origin main</span>
                                    </div>
                                    <div className="text-neutral-500 pl-8">
                                        % Total    % Received % Xferd  Average Speed   Time    Time     Time  Current
                                        <br />
                                        100  1248  100  1248    0     0   5212      0 --:--:-- --:--:-- --:--:--  5243
                                    </div>
                                    <div className="flex gap-4 pt-4">
                                        <span className="text-[#22c55e] font-bold">~</span>
                                        <span className="text-white">foxnett deploy</span>
                                    </div>
                                    <div className="space-y-1 pl-8">
                                        <div className="flex items-center gap-3 text-[#22c55e]">
                                            <span>✓</span> <span>Building application...</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-[#22c55e]">
                                            <span>✓</span> <span>Provisioning global edge resources...</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-[#22c55e]">
                                            <span>✓</span> <span>Propagation complete in 42ms</span>
                                        </div>
                                    </div>
                                    <div className="pt-4 flex items-center gap-4">
                                        <span className="text-[#22c55e] font-bold">~</span>
                                        <span className="px-3 py-1 bg-[#22c55e]/10 text-[#22c55e] border border-[#22c55e]/20 rounded text-[10px] font-bold uppercase tracking-wider">
                                            LIVE: https://app.foxnett.cloud 🚀
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Decoration Glow */}
                            <div className="absolute -inset-10 bg-[#22c55e]/10 blur-[100px] -z-10 rounded-full opacity-30"></div>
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
                <section className="py-32 bg-white">
                    <div className="container mx-auto px-6">
                        <div className="mb-20">
                            <h2 className="text-3xl font-black text-neutral-900 uppercase mb-4 tracking-tighter">Infrastructure Specs</h2>
                            <p className="text-neutral-500 max-w-xl">A deep dive into the hardware and software capabilities that power your applications.</p>
                        </div>

                        <div className="overflow-x-auto border border-neutral-200 rounded-3xl shadow-lg">
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-neutral-50 border-b border-neutral-200">
                                    <tr>
                                        <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400">Feature</th>
                                        <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-neutral-900">GPU Nodes</th>
                                        <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-neutral-900">Standard CPU</th>
                                        <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-neutral-900">Serverless</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-neutral-100">
                                    {[
                                        ["Architecture", "NVIDIA Hopper", "AMD EPYC 4th Gen", "Firecracker MicroVM"],
                                        ["Memory Type", "HBM3 High Bandwidth", "DDR5 ECC Ready", "Transparent Auto-scale"],
                                        ["Network Speed", "400Gbps InfiniBand", "100Gbps Ethernet", "Global Edge Network"],
                                        ["Disk Performance", "NVMe RAID 0", "Enterprise SSD", "Ephemeral Persistence"],
                                        ["Cold Start", "N/A (Persistent)", "N/A (Persistent)", "< 30ms Startup"],
                                        ["SLA Guarantee", "99.99%", "99.99%", "99.9%"]
                                    ].map((row, i) => (
                                        <tr key={i} className="hover:bg-neutral-50/50 transition-colors">
                                            <td className="px-8 py-5 text-sm font-bold text-neutral-900">{row[0]}</td>
                                            <td className="px-8 py-5 text-sm text-neutral-500">{row[1]}</td>
                                            <td className="px-8 py-5 text-sm text-neutral-500">{row[2]}</td>
                                            <td className="px-8 py-5 text-sm text-neutral-500 italic">{row[3]}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                {/* Code Example Section */}
                <section className="py-16 bg-gray-900">
                    <div className="container mx-auto px-4">
                        <div className="max-w-4xl mx-auto">
                            <div className="text-center mb-12">
                                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                                    Deploy in <span className="text-accent-500">3 Commands</span>
                                </h2>
                                <p className="text-lg text-gray-400">
                                    It's really that simple. No complex configuration files needed.
                                </p>
                            </div>

                            <div className="bg-gray-950 rounded-2xl border border-gray-800 overflow-hidden shadow-2xl">
                                <div className="flex items-center gap-2 px-4 py-3 bg-gray-800 border-b border-gray-700">
                                    <div className="flex gap-1.5">
                                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                    </div>
                                    <span className="text-sm text-gray-400 ml-2 font-mono">terminal</span>
                                </div>
                                <div className="p-6 font-mono text-sm">
                                    <div className="space-y-3">
                                        <div className="flex items-start gap-3">
                                            <span className="text-gray-500 select-none">$</span>
                                            <span className="text-green-400">git</span>
                                            <span className="text-blue-400">add</span>
                                            <span className="text-gray-300">.</span>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <span className="text-gray-500 select-none">$</span>
                                            <span className="text-green-400">git</span>
                                            <span className="text-blue-400">commit</span>
                                            <span className="text-yellow-400">-m</span>
                                            <span className="text-orange-400">"Deploy to production"</span>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <span className="text-gray-500 select-none">$</span>
                                            <span className="text-green-400">git</span>
                                            <span className="text-blue-400">push</span>
                                            <span className="text-gray-300">origin main</span>
                                        </div>
                                        <div className="mt-4 pt-4 border-t border-gray-800">
                                            <div className="text-gray-500">
                                                <span className="text-accent-500">✓</span> Building...
                                            </div>
                                            <div className="text-gray-500">
                                                <span className="text-accent-500">✓</span> Deploying...
                                            </div>
                                            <div className="text-green-400 font-semibold">
                                                <span className="text-accent-500">✓</span> Live at https://your-app.foxnett.cloud
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Overview */}
                <section className="py-24 bg-gray-50">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                                Everything You Need to Ship Fast
                            </h2>
                            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                                Enterprise-grade features included by default
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {[
                                { icon: 'M9 19C-2 19 -2 5 9 5M15 5C26 5 26 19 15 19M9 12H15', title: 'Push to Deploy', desc: 'Automatic deployments on every git push. Zero configuration needed.' },
                                { icon: 'M3 11H21V22H3V11ZM7 11V7C7 4.23858 9.23858 2 12 2C14.7614 2 17 4.23858 17 7V11', title: 'Automatic SSL Certificates', desc: 'Free HTTPS for all domains with automatic renewal.' },
                                { icon: 'M3 9L12 2L21 9V20C21 21.1046 20.1046 22 19 22H5C3.89543 22 3 21.1046 3 20V9ZM9 22V12H15V22', title: 'Instant Rollbacks', desc: 'One-click rollback to any previous deployment.' },
                                { icon: 'M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2ZM2 12H22M12 2C14.5 4.5 16 8 16 12C16 16 14.5 19.5 12 22C9.5 19.5 8 16 8 12C8 8 9.5 4.5 12 2Z', title: 'Custom Domains', desc: 'Connect unlimited custom domains with DNS management.' },
                                { icon: 'M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z', title: 'Secure Environment Variables', desc: 'Encrypted secrets management with audit logs.' },
                                { icon: 'M14 2H6C4.89543 2 4 2.89543 4 4V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V8L14 2ZM14 2V8H20M12 18V12M9 15L12 12L15 15', title: 'Real-time Logs', desc: 'Live deployment logs and application monitoring.' },
                            ].map((feature, i) => (
                                <div key={i} className="p-8 bg-white border border-gray-200 rounded-xl hover:-translate-y-1 hover:shadow-lg hover:border-primary-600 transition-all text-center">
                                    <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600 mx-auto mb-4">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d={feature.icon} strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <h4 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h4>
                                    <p className="text-gray-600">{feature.desc}</p>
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

                {/* Marketplace */}
                <section className="py-24 bg-gray-50">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                                One-Click Applications
                            </h2>
                            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                                Deploy production-ready apps instantly
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                            {[
                                { icon: 'WP', name: 'WordPress', type: 'CMS Platform', desc: 'Launch a fully configured WordPress site in under 2 minutes with a managed database.' },
                                { icon: 'G', name: 'Ghost', type: 'Publishing Platform', desc: 'Modern publishing platform with memberships and newsletters built in.' },
                                { icon: 'n8n', name: 'n8n', type: 'Workflow Automation', desc: 'Self-hosted automation with full data ownership.' },
                                { icon: 'M', name: 'Matomo', type: 'Analytics Platform', desc: 'Privacy-focused analytics with full GDPR compliance.' },
                            ].map((app, i) => (
                                <div key={i} className="p-8 bg-white border border-gray-200 rounded-xl hover:shadow-lg hover:border-primary-600 transition-all">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-14 h-14 bg-primary-600 text-white rounded-xl flex items-center justify-center font-bold text-lg">
                                            {app.icon}
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold text-gray-900">{app.name}</h4>
                                            <p className="text-sm text-gray-500">{app.type}</p>
                                        </div>
                                    </div>
                                    <p className="text-gray-600 mb-4">{app.desc}</p>
                                    <a href={`#${app.name.toLowerCase()}`} className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700">
                                        Deploy {app.name} →
                                    </a>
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
