'use client';

import { useState } from 'react';

export default function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const megaMenuData = {
        features: [
            {
                title: 'Development Flow',
                items: [
                    { name: 'GitHub Integration', desc: 'Connect, push, and deploy automatically.', icon: 'M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482v-1.7c-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z' },
                    { name: 'Push to Deploy', desc: 'Every git push triggers a new build.', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
                    { name: 'Instant Rollbacks', desc: 'Switch back to any version in seconds.', icon: 'M3 10h10a8 8 0 018 8v2M3 10l5-5m-5 5l5 5' },
                ]
            },
            {
                title: 'Infrastructure',
                items: [
                    { name: 'Automatic SSL', desc: 'Secure certificates for all domains.', icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z' },
                    { name: 'Global Edge CDN', desc: 'Static assets cached at the edge.', icon: 'M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9' },
                    { name: 'Managed DBs', desc: 'Cloud SQL, Postgres, and Redis.', icon: 'M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4' },
                ]
            }
        ],
        solutions: [
            {
                title: 'For Teams',
                items: [
                    { name: 'Startups', desc: 'Scale from zero to millions easily.', icon: 'M12 21l-8-4.5v-9L12 3l8 4.5v9l-8 4.5z' },
                    { name: 'Agencies', desc: 'Manage unlimited client projects.', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
                    { name: 'Enterprise', desc: 'Custom SLAs and dedicated support.', icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' },
                ]
            }
        ]
    };

    return (
        <header className="fixed top-6 inset-x-0 z-50 flex justify-center px-6">
            <div className="w-full max-w-7xl">
                <nav className="bg-[#F5F3EE]/70 backdrop-blur-2xl border border-neutral-200/40 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.05)] rounded-[2.5rem] px-3 py-2">
                    <div className="flex items-center justify-between">
                        {/* Logo */}
                        <a href="/" className="flex items-center shrink-0 pl-6 group transition-transform hover:scale-105">
                            <img src="/logo.png" alt="FOXNETT" className="h-7 w-auto mix-blend-multiply" />
                        </a>

                        {/* Desktop Navigation */}
                        <ul className="hidden lg:flex items-center bg-white/40 backdrop-blur-md border border-neutral-200/30 rounded-full px-2 py-1 gap-1">
                            {/* Features */}
                            <li className="relative group">
                                <button className="flex items-center gap-1.5 px-6 py-2.5 text-neutral-500 hover:text-neutral-900 font-bold transition-all rounded-full hover:bg-white/80 uppercase text-[10px] tracking-[0.2em]">
                                    Features
                                    <svg className="w-3 h-3 group-hover:rotate-180 transition-transform opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>
                                {/* Mega Menu */}
                                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 -translate-y-2 pointer-events-none group-hover:pointer-events-auto">
                                    <div className="bg-white/95 backdrop-blur-2xl border border-neutral-200/40 rounded-[2.5rem] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.12)] p-8 min-w-[700px] grid grid-cols-2 gap-10">
                                        {megaMenuData.features.map((section, idx) => (
                                            <div key={idx} className="space-y-6">
                                                <h4 className="text-[9px] font-black text-neutral-400 uppercase tracking-[0.3em] pb-3 border-b border-neutral-100">{section.title}</h4>
                                                <div className="space-y-1">
                                                    {section.items.map((item, itemIdx) => (
                                                        <a key={itemIdx} href="#" className="flex items-center gap-4 p-3 -mx-3 rounded-2xl hover:bg-neutral-50 transition-all group/item">
                                                            <div className="shrink-0 w-10 h-10 bg-neutral-100 text-neutral-600 rounded-xl flex items-center justify-center group-hover/item:bg-neutral-900 group-hover/item:text-white transition-all">
                                                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                                                                </svg>
                                                            </div>
                                                            <div>
                                                                <div className="font-bold text-neutral-900 text-sm">{item.name}</div>
                                                                <div className="text-xs text-neutral-500 line-clamp-1">{item.desc}</div>
                                                            </div>
                                                        </a>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </li>

                            <li className="relative group">
                                <button className="flex items-center gap-1.5 px-6 py-2.5 text-neutral-500 hover:text-neutral-900 font-bold transition-all rounded-full hover:bg-white/80 uppercase text-[10px] tracking-[0.2em]">
                                    Solutions
                                    <svg className="w-3 h-3 group-hover:rotate-180 transition-transform opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>
                                {/* Mega Menu */}
                                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 -translate-y-2 pointer-events-none group-hover:pointer-events-auto">
                                    <div className="bg-white/95 backdrop-blur-2xl border border-neutral-200/40 rounded-[2.5rem] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.12)] p-8 min-w-[350px]">
                                        {megaMenuData.solutions.map((section, idx) => (
                                            <div key={idx} className="space-y-6">
                                                <h4 className="text-[9px] font-black text-neutral-400 uppercase tracking-[0.3em] pb-3 border-b border-neutral-100">{section.title}</h4>
                                                <div className="space-y-1">
                                                    {section.items.map((item, itemIdx) => (
                                                        <a key={itemIdx} href="#" className="flex items-center gap-4 p-3 -mx-3 rounded-2xl hover:bg-neutral-50 transition-all group/item">
                                                            <div className="shrink-0 w-10 h-10 bg-neutral-100 text-neutral-600 rounded-xl flex items-center justify-center group-hover/item:bg-neutral-900 group-hover/item:text-white transition-all">
                                                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                                                                </svg>
                                                            </div>
                                                            <div>
                                                                <div className="font-bold text-neutral-900 text-sm">{item.name}</div>
                                                                <div className="text-xs text-neutral-500 line-clamp-1">{item.desc}</div>
                                                            </div>
                                                        </a>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </li>

                            <li><a href="#docs" className="px-6 py-2.5 text-neutral-500 hover:text-neutral-900 font-bold transition-all rounded-full hover:bg-white/80 uppercase text-[10px] tracking-[0.2em]">Docs</a></li>
                        </ul>

                        {/* CTA Buttons */}
                        <div className="flex items-center gap-2 pr-2">
                            <a href="#login" className="hidden md:block px-6 py-2.5 text-neutral-600 hover:text-neutral-900 font-bold uppercase text-[10px] tracking-[0.2em] transition-colors">Login</a>
                            <a href="#signup" className="px-8 py-3.5 bg-primary-600 text-white rounded-full font-black text-[10px] uppercase tracking-[0.25em] hover:bg-primary-700 hover:shadow-[0_12px_24px_-8px_rgba(34,123,255,0.3)] hover:-translate-y-0.5 transition-all active:scale-95 group flex items-center gap-2">
                                Start Ship
                                <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                </svg>
                            </a>

                            {/* Mobile Menu Button */}
                            <button
                                className="lg:hidden w-11 h-11 rounded-full bg-white/50 border border-neutral-200/40 flex items-center justify-center text-neutral-900 hover:bg-white transition-all active:scale-90 ml-2"
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                    {isMobileMenuOpen ? (
                                        <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" />
                                    ) : (
                                        <path d="M4 8h16M4 16h16" strokeLinecap="round" />
                                    )}
                                </svg>
                            </button>
                        </div>
                    </div>
                </nav>
            </div>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div className="lg:hidden absolute top-[calc(100%+1rem)] inset-x-6">
                    <div className="bg-white/95 backdrop-blur-2xl border border-neutral-200/40 rounded-[2.5rem] shadow-[0_24px_50px_rgba(0,0,0,0.1)] p-8 space-y-8 animate-in fade-in slide-in-from-top-4 duration-300">
                        <div className="space-y-2">
                            <div className="text-[9px] font-black text-neutral-400 uppercase tracking-[0.3em] pb-3 px-2 border-b border-neutral-100">Browse Menu</div>
                            <div className="grid grid-cols-1 gap-2 pt-2">
                                <a href="#" className="flex px-4 py-4 rounded-2xl font-bold text-neutral-900 hover:bg-neutral-50 text-sm uppercase tracking-widest">Features</a>
                                <a href="#" className="flex px-4 py-4 rounded-2xl font-bold text-neutral-900 hover:bg-neutral-50 text-sm uppercase tracking-widest">Solutions</a>
                                <a href="#docs" className="flex px-4 py-4 rounded-2xl font-bold text-neutral-900 hover:bg-neutral-50 text-sm uppercase tracking-widest">Docs</a>
                            </div>
                        </div>
                        <div className="space-y-3">
                            <a href="#signup" className="flex w-full py-5 bg-primary-600 text-white justify-center items-center rounded-2xl font-black uppercase text-xs tracking-[0.25em] shadow-xl hover:bg-primary-700">Get Started Now</a>
                            <a href="#login" className="flex w-full py-5 text-center text-neutral-900 justify-center font-bold uppercase text-[10px] tracking-[0.2em]">Sign In</a>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}
