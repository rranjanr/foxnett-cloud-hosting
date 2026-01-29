import Header from './components/Header';
import Footer from './components/Footer';

export default function Home() {
    return (
        <>
            <Header />
            <main>
                {/* Hero Section */}
                <section className="relative bg-gradient-to-b from-white to-gray-50 pt-8 pb-20 md:pt-12 md:pb-32 overflow-hidden">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1400px] h-[1400px] bg-gradient-radial from-primary-100/30 to-transparent pointer-events-none"></div>

                    <div className="container mx-auto px-4 relative z-10">
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
                            <div className="space-y-8">
                                <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 border border-green-200 rounded-full text-sm font-semibold">
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                        <path d="M13.5 4.5L6 12L2.5 8.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    Trusted by 10,000+ developers
                                </div>

                                <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 leading-[1.1]">
                                    The Modern Cloud Platform for <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-500">Developers</span>
                                </h1>

                                <p className="text-xl md:text-2xl text-gray-600 leading-relaxed max-w-2xl">
                                    Deploy web applications instantly from <span className="font-mono text-primary-600 bg-primary-50 px-2 py-0.5 rounded">git push</span>. Zero configuration required.
                                    Automatic SSL, global CDN, and infinite scalability.
                                </p>

                                <div className="flex flex-col sm:flex-row gap-4">
                                    <a href="#signup" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-xl text-lg font-bold hover:shadow-2xl hover:-translate-y-1 transition-all">
                                        Start Deploying Free
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                            <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </a>
                                    <a href="#docs" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-gray-900 border-2 border-gray-300 rounded-xl text-lg font-bold hover:border-primary-600 hover:text-primary-600 hover:-translate-y-1 transition-all">
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M6 2L14 2M6 18L14 18M10 2L10 18M2 6L18 6M2 14L18 14" strokeLinecap="round" />
                                        </svg>
                                        View Documentation
                                    </a>
                                </div>

                                {/* Moved Limited Offer Badge */}
                                <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-50 text-accent-700 border border-accent-100 rounded-xl group/offer cursor-pointer hover:bg-accent-100 transition-all w-fit mt-6">
                                    <span className="flex h-2 w-2 rounded-full bg-accent-500 animate-ping"></span>
                                    <span className="text-sm font-bold tracking-tight">
                                        Limited Offer: <span className="font-black text-accent-600">$50 free credits</span> on signup
                                    </span>
                                    <svg className="w-4 h-4 text-accent-400 group-hover/offer:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                    </svg>
                                </div>

                                <div className="flex items-center gap-8 pt-4 flex-wrap">
                                    <div>
                                        <div className="text-2xl font-bold text-primary-600">99.9%</div>
                                        <div className="text-sm text-gray-500">Uptime SLA</div>
                                    </div>
                                    <div className="w-px h-12 bg-gray-200"></div>
                                    <div>
                                        <div className="text-2xl font-bold text-primary-600">&lt;60s</div>
                                        <div className="text-sm text-gray-500">Deploy Time</div>
                                    </div>
                                    <div className="w-px h-12 bg-gray-200"></div>
                                    <div>
                                        <div className="text-2xl font-bold text-primary-600">$50</div>
                                        <div className="text-sm text-gray-500">Free Credits</div>
                                    </div>
                                </div>
                            </div>

                            <div className="relative">
                                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-white">
                                    <img src="/dashboard.png" alt="Foxnett Cloud Dashboard" className="w-full h-auto block" />
                                    <div className="absolute -inset-5 bg-gradient-to-r from-primary-200 to-primary-400 opacity-20 blur-3xl -z-10 animate-pulse"></div>
                                </div>
                                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary-600/10 rounded-full blur-3xl -z-10"></div>
                                <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary-400/10 rounded-full blur-3xl -z-10"></div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* How It Works */}
                <section className="py-24">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                                From Code to Production in 3 Steps
                            </h2>
                            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                                Deploy your application in under a minute with our streamlined workflow
                            </p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="relative p-8 bg-white border border-gray-200 rounded-2xl hover:-translate-y-2 hover:shadow-2xl hover:border-primary-600 transition-all">
                                <div className="absolute -top-4 right-6 text-7xl font-black text-gray-100">01</div>
                                <div className="relative w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600 mb-6">
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M9 11L12 14L22 4" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M21 12V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V5C3 3.89543 3.89543 3 5 3H16" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-3">Connect</h3>
                                <p className="text-gray-600 leading-relaxed">
                                    Connect your GitHub repository with one click. Foxnett auto-detects your framework and configuration.
                                </p>
                            </div>

                            <div className="relative p-8 bg-white border border-gray-200 rounded-2xl hover:-translate-y-2 hover:shadow-2xl hover:border-primary-600 transition-all">
                                <div className="absolute -top-4 right-6 text-7xl font-black text-gray-100">02</div>
                                <div className="relative w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600 mb-6">
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M12 2L2 7L12 12L22 7L12 2Z" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M2 17L12 22L22 17" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M2 12L12 17L22 12" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-3">Deploy</h3>
                                <p className="text-gray-600 leading-relaxed">
                                    Push your code. Every commit triggers a new build and deployment automatically.
                                </p>
                            </div>

                            <div className="relative p-8 bg-white border border-gray-200 rounded-2xl hover:-translate-y-2 hover:shadow-2xl hover:border-primary-600 transition-all">
                                <div className="absolute -top-4 right-6 text-7xl font-black text-gray-100">03</div>
                                <div className="relative w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600 mb-6">
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-3">Scale</h3>
                                <p className="text-gray-600 leading-relaxed">
                                    Traffic spikes are handled automatically using global edge infrastructure.
                                </p>
                            </div>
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
                                    quote: "We migrated from AWS and reduced our DevOps time by 90%. Foxnett just works. No more wrestling with infrastructure.",
                                    author: "Sarah Chen",
                                    role: "CTO, TechStart",
                                    avatar: "SC"
                                },
                                {
                                    quote: "Push to deploy changed how we ship. Zero downtime deployments and instant rollbacks saved us during a critical launch.",
                                    author: "Marcus Rodriguez",
                                    role: "Lead Developer, DesignCo",
                                    avatar: "MR"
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

                {/* Pricing */}
                <section className="py-24">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                                Simple, Transparent Pricing
                            </h2>
                            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                                Start free. Scale as you grow. No surprise bills.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                            <div className="p-8 bg-white border-2 border-gray-200 rounded-3xl hover:shadow-xl hover:border-gray-300 transition-all">
                                <div className="text-center mb-6">
                                    <div className="inline-block px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-bold uppercase mb-4">
                                        For Side Projects
                                    </div>
                                    <h4 className="text-2xl font-bold text-gray-900 mb-4">Hobby</h4>
                                    <div className="flex items-baseline justify-center gap-1">
                                        <span className="text-6xl font-black text-gray-900">$0</span>
                                        <span className="text-gray-500 text-lg">/month</span>
                                    </div>
                                </div>
                                <ul className="space-y-3 mb-8">
                                    {['1 Project', '100GB Bandwidth', 'Automatic SSL', 'GitHub Integration', 'Community Support'].map((f, i) => (
                                        <li key={i} className="flex items-center gap-2 text-gray-700">
                                            <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                                <a href="#signup" className="block w-full py-4 text-center bg-gray-100 text-gray-900 rounded-xl font-bold hover:bg-gray-200 transition-colors">
                                    Get Started Free
                                </a>
                            </div>

                            <div className="relative p-8 bg-gradient-to-br from-primary-600 to-primary-700 rounded-3xl shadow-2xl transform md:scale-105 border-4 border-primary-500">
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-accent-500 text-white rounded-full text-sm font-black shadow-lg">
                                    ⚡ MOST POPULAR
                                </div>
                                <div className="text-center mb-6">
                                    <div className="inline-block px-3 py-1 bg-white/20 text-white rounded-full text-xs font-bold uppercase mb-4">
                                        For Professionals
                                    </div>
                                    <h4 className="text-2xl font-bold text-white mb-4">Pro</h4>
                                    <div className="flex items-baseline justify-center gap-1">
                                        <span className="text-6xl font-black text-white">$5</span>
                                        <span className="text-primary-100 text-lg">/month</span>
                                    </div>
                                </div>
                                <ul className="space-y-3 mb-8">
                                    {['Unlimited Projects', '1TB Bandwidth', 'Managed Databases', 'Priority Support', 'Advanced Analytics', 'Custom Domains'].map((f, i) => (
                                        <li key={i} className="flex items-center gap-2 text-white/90">
                                            <svg className="w-5 h-5 text-accent-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                                <a href="#signup" className="block w-full py-4 text-center bg-white text-primary-900 rounded-xl font-bold hover:bg-gray-50 transition-colors shadow-lg">
                                    Start Pro Trial
                                </a>
                            </div>

                            <div className="p-8 bg-white border-2 border-gray-200 rounded-3xl hover:shadow-xl hover:border-gray-300 transition-all">
                                <div className="text-center mb-6">
                                    <div className="inline-block px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-bold uppercase mb-4">
                                        For Teams
                                    </div>
                                    <h4 className="text-2xl font-bold text-gray-900 mb-4">Enterprise</h4>
                                    <div className="flex items-baseline justify-center gap-1">
                                        <span className="text-5xl font-black text-gray-900">Custom</span>
                                    </div>
                                </div>
                                <ul className="space-y-3 mb-8">
                                    {['99.99% SLA', 'Dedicated Support', 'SSO & SAML', 'Audit Logs', 'Custom Contracts', 'White-glove Migration'].map((f, i) => (
                                        <li key={i} className="flex items-center gap-2 text-gray-700">
                                            <svg className="w-5 h-5 text-primary-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                                <a href="#contact" className="block w-full py-4 text-center bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-colors">
                                    Contact Sales
                                </a>
                            </div>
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
                                { q: "How does the $50 free credit work?", a: "When you create a new account, we automatically apply $50 to your balance. These credits can be used for any Foxnett Cloud services and expire after 60 days." },
                                { q: "Is there a limit to how many sites I can host?", a: "The Hobby plan is limited to 1 project, while the Pro and Enterprise plans allow for unlimited projects and custom domains." },
                                { q: "Can I migrate from Vercel or Netlify?", a: "Yes! Migrating to Foxnett is simple. Connect your GitHub repository, and our auto-detection will handle the configuration for most frameworks dynamic apps and static sites." },
                                { q: "Do you support server-side databases?", a: "Absolutely. We offer managed PostgreSQL, MySQL, and MariaDB instances that scale automatically with your application." }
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

                {/* CTA Section */}
                <section className="py-24">
                    <div className="container mx-auto px-4">
                        <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-3xl p-12 md:p-16 text-center text-white">
                            <h2 className="text-4xl md:text-5xl font-bold mb-4">Ready to Deploy?</h2>
                            <p className="text-xl mb-8 opacity-90">Join 10,000+ developers shipping faster with Foxnett Cloud</p>
                            <div className="flex flex-col items-center gap-4">
                                <a href="#signup" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-600 rounded-lg text-lg font-semibold hover:shadow-2xl hover:-translate-y-1 transition-all">
                                    Start Deploying Free
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                        <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </a>
                                <p className="text-sm opacity-80">$50 free credits • No credit card required</p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
