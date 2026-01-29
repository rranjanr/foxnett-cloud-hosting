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
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
            <div className="container mx-auto px-4">
                <nav className="flex items-center justify-between h-20 gap-8">
                    {/* Logo */}
                    <a href="/" className="flex items-center shrink-0 hover:opacity-80 transition-opacity">
                        <img src="/logo.png" alt="FOXNETT" className="h-9 w-auto" />
                    </a>

                    {/* Desktop Navigation */}
                    <ul className="hidden lg:flex items-center gap-2">
                        {/* Mega Menu: Features */}
                        <li className="relative group">
                            <button className="flex items-center gap-1.5 px-4 py-2 text-gray-600 hover:text-primary-600 font-semibold transition-colors rounded-lg hover:bg-gray-50 uppercase text-[11px] tracking-widest">
                                Features
                                <svg className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            {/* Mega Menu Content */}
                            <div className="absolute top-full left-0 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 -translate-y-2">
                                <div className="bg-white border border-gray-100 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] p-8 min-w-[750px] grid grid-cols-2 gap-10">
                                    {megaMenuData.features.map((section, idx) => (
                                        <div key={idx} className="space-y-6">
                                            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.25em] border-b border-gray-50 pb-3">{section.title}</h4>
                                            <div className="space-y-2">
                                                {section.items.map((item, itemIdx) => (
                                                    <a key={itemIdx} href="#" className="flex items-start gap-4 p-4 -mx-4 rounded-2xl hover:bg-primary-50/50 transition-all group/item">
                                                        <div className="shrink-0 w-11 h-11 bg-primary-100/30 text-primary-600 rounded-xl flex items-center justify-center group-hover/item:bg-primary-600 group-hover/item:text-white transition-all shadow-sm">
                                                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                                                            </svg>
                                                        </div>
                                                        <div>
                                                            <div className="font-bold text-gray-900 group-hover/item:text-primary-600 transition-colors">{item.name}</div>
                                                            <div className="text-sm text-gray-500 leading-relaxed">{item.desc}</div>
                                                        </div>
                                                    </a>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </li>

                        {/* Mega Menu: Use Cases */}
                        <li className="relative group">
                            <button className="flex items-center gap-1.5 px-4 py-2 text-gray-600 hover:text-primary-600 font-semibold transition-colors rounded-lg hover:bg-gray-50 uppercase text-[11px] tracking-widest">
                                Solutions
                                <svg className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            <div className="absolute top-full left-0 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 -translate-y-2">
                                <div className="bg-white border border-gray-100 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] p-8 min-w-[400px]">
                                    {megaMenuData.solutions.map((section, idx) => (
                                        <div key={idx} className="space-y-6">
                                            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.25em] border-b border-gray-50 pb-3">{section.title}</h4>
                                            <div className="space-y-2">
                                                {section.items.map((item, itemIdx) => (
                                                    <a key={itemIdx} href="#" className="flex items-start gap-4 p-4 -mx-4 rounded-2xl hover:bg-primary-50/50 transition-all group/item">
                                                        <div className="shrink-0 w-11 h-11 bg-primary-100/30 text-primary-600 rounded-xl flex items-center justify-center group-hover/item:bg-primary-600 group-hover/item:text-white transition-all shadow-sm">
                                                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                                                            </svg>
                                                        </div>
                                                        <div>
                                                            <div className="font-bold text-gray-900 group-hover/item:text-primary-600 transition-colors">{item.name}</div>
                                                            <div className="text-sm text-gray-500 leading-relaxed">{item.desc}</div>
                                                        </div>
                                                    </a>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </li>

                        <li><a href="#pricing" className="px-4 py-2 text-gray-600 hover:text-primary-600 font-semibold transition-colors rounded-lg hover:bg-gray-50 uppercase text-[11px] tracking-widest">Pricing</a></li>
                        <li><a href="#docs" className="px-4 py-2 text-gray-600 hover:text-primary-600 font-semibold transition-colors rounded-lg hover:bg-gray-50 uppercase text-[11px] tracking-widest">Docs</a></li>
                    </ul>

                    {/* CTA Buttons */}
                    <div className="hidden md:flex items-center gap-3">
                        <a href="#login" className="px-4 py-2 text-gray-600 hover:text-primary-600 font-bold tracking-tight transition-colors transition-transform hover:scale-105 active:scale-95">Login</a>
                        <a href="#signup" className="px-7 py-3 bg-primary-600 text-white rounded-2xl font-black text-sm uppercase tracking-wider hover:bg-primary-700 hover:shadow-[0_10px_30px_rgba(99,102,241,0.4)] hover:-translate-y-0.5 transition-all shadow-lg active:scale-95">
                            Get Started
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden p-3 rounded-2xl bg-gray-50 text-gray-900 hover:bg-gray-100 transition-all active:scale-90"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            {isMobileMenuOpen ? (
                                <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" />
                            ) : (
                                <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
                            )}
                        </svg>
                    </button>
                </nav>
            </div>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div className="lg:hidden absolute top-20 inset-x-0 bg-white border-b border-gray-100 shadow-2xl p-6 space-y-4 animate-in fade-in slide-in-from-top-4">
                    <div className="space-y-1">
                        <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest pb-2 px-4">Menu</div>
                        <a href="#" className="block px-4 py-3 rounded-xl font-bold text-gray-900 hover:bg-gray-50">Features</a>
                        <a href="#" className="block px-4 py-3 rounded-xl font-bold text-gray-900 hover:bg-gray-50">Solutions</a>
                        <a href="#pricing" className="block px-4 py-3 rounded-xl font-bold text-gray-900 hover:bg-gray-50">Pricing</a>
                        <a href="#docs" className="block px-4 py-3 rounded-xl font-bold text-gray-900 hover:bg-gray-50">Documentation</a>
                    </div>
                    <div className="pt-4 border-t border-gray-100 space-y-3">
                        <a href="#signup" className="block w-full py-4 bg-primary-600 text-white text-center rounded-2xl font-black uppercase tracking-wider shadow-lg">Get Started Free</a>
                        <a href="#login" className="block w-full py-4 text-center text-gray-900 font-bold">Sign In</a>
                    </div>
                </div>
            )}
        </header>
    );
}
