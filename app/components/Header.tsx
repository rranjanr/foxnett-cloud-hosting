'use client';

import { useState } from 'react';

export default function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <>
            {/* Promotional Banner */}
            <div className="relative bg-gradient-to-r from-accent-600 via-accent-500 to-accent-600 text-white py-4 overflow-hidden shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
                <div className="container mx-auto px-4 relative z-10">
                    <div className="flex items-center justify-center gap-4 flex-wrap text-center">
                        <span className="text-2xl animate-bounce">🎁</span>
                        <p className="text-base md:text-lg font-semibold">
                            <strong className="font-black text-white">LIMITED OFFER:</strong> Get <span className="text-2xl font-black mx-1">$50</span> in FREE credits when you sign up today!
                        </p>
                        <a href="#signup" className="px-6 py-2 bg-white text-accent-600 font-bold rounded-full hover:bg-gray-100 hover:scale-105 transition-all shadow-lg">
                            Claim Now →
                        </a>
                    </div>
                </div>
            </div>

            {/* Main Header */}
            <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200">
                <div className="container mx-auto px-4">
                    <nav className="flex items-center justify-between py-4 gap-8">
                        {/* Logo */}
                        <a href="/" className="flex items-center hover:scale-105 transition-transform">
                            <img src="/logo.png" alt="FOXNETT" className="h-10 w-auto" />
                        </a>

                        {/* Desktop Navigation */}
                        <ul className="hidden lg:flex items-center gap-6">
                            <li className="relative group">
                                <button className="flex items-center gap-1 px-3 py-2 text-gray-700 hover:text-primary-600 transition-colors font-medium">
                                    Features
                                    <svg className="w-3 h-3 group-hover:rotate-180 transition-transform" viewBox="0 0 12 12" fill="none">
                                        <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                    </svg>
                                </button>
                                <div className="absolute top-full left-0 mt-2 min-w-[280px] bg-white border border-gray-200 rounded-xl shadow-2xl p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform group-hover:translate-y-0 -translate-y-2">
                                    <a href="#github" className="block px-4 py-3 rounded-lg hover:bg-primary-50 hover:text-primary-600 transition-colors">
                                        <div className="font-semibold text-sm">GitHub Integration</div>
                                        <div className="text-xs text-gray-500 mt-0.5">Push to deploy workflow</div>
                                    </a>
                                    <a href="#ssl" className="block px-4 py-3 rounded-lg hover:bg-primary-50 hover:text-primary-600 transition-colors">
                                        <div className="font-semibold text-sm">Automatic SSL</div>
                                        <div className="text-xs text-gray-500 mt-0.5">Free HTTPS certificates</div>
                                    </a>
                                    <a href="#apps" className="block px-4 py-3 rounded-lg hover:bg-primary-50 hover:text-primary-600 transition-colors">
                                        <div className="font-semibold text-sm">One-Click Apps</div>
                                        <div className="text-xs text-gray-500 mt-0.5">WordPress, Ghost, n8n & more</div>
                                    </a>
                                    <a href="#databases" className="block px-4 py-3 rounded-lg hover:bg-primary-50 hover:text-primary-600 transition-colors">
                                        <div className="font-semibold text-sm">Managed Databases</div>
                                        <div className="text-xs text-gray-500 mt-0.5">MySQL, PostgreSQL, MariaDB</div>
                                    </a>
                                    <a href="#env" className="block px-4 py-3 rounded-lg hover:bg-primary-50 hover:text-primary-600 transition-colors">
                                        <div className="font-semibold text-sm">Environment Variables</div>
                                        <div className="text-xs text-gray-500 mt-0.5">Secure secrets management</div>
                                    </a>
                                </div>
                            </li>

                            <li className="relative group">
                                <button className="flex items-center gap-1 px-3 py-2 text-gray-700 hover:text-primary-600 transition-colors font-medium">
                                    Use Cases
                                    <svg className="w-3 h-3 group-hover:rotate-180 transition-transform" viewBox="0 0 12 12" fill="none">
                                        <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                    </svg>
                                </button>
                                <div className="absolute top-full left-0 mt-2 min-w-[280px] bg-white border border-gray-200 rounded-xl shadow-2xl p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform group-hover:translate-y-0 -translate-y-2">
                                    <a href="#startups" className="block px-4 py-3 rounded-lg hover:bg-primary-50 hover:text-primary-600 transition-colors">
                                        <div className="font-semibold text-sm">Startups</div>
                                        <div className="text-xs text-gray-500 mt-0.5">Ship faster without DevOps</div>
                                    </a>
                                    <a href="#agencies" className="block px-4 py-3 rounded-lg hover:bg-primary-50 hover:text-primary-600 transition-colors">
                                        <div className="font-semibold text-sm">Agencies</div>
                                        <div className="text-xs text-gray-500 mt-0.5">Manage multiple clients</div>
                                    </a>
                                    <a href="#ecommerce" className="block px-4 py-3 rounded-lg hover:bg-primary-50 hover:text-primary-600 transition-colors">
                                        <div className="font-semibold text-sm">E-commerce</div>
                                        <div className="text-xs text-gray-500 mt-0.5">Fast, secure hosting</div>
                                    </a>
                                    <a href="#saas" className="block px-4 py-3 rounded-lg hover:bg-primary-50 hover:text-primary-600 transition-colors">
                                        <div className="font-semibold text-sm">SaaS</div>
                                        <div className="text-xs text-gray-500 mt-0.5">Multi-tenant ready</div>
                                    </a>
                                    <a href="#blogs" className="block px-4 py-3 rounded-lg hover:bg-primary-50 hover:text-primary-600 transition-colors">
                                        <div className="font-semibold text-sm">Blogs & Content</div>
                                        <div className="text-xs text-gray-500 mt-0.5">SEO-optimized hosting</div>
                                    </a>
                                </div>
                            </li>

                            <li className="relative group">
                                <button className="flex items-center gap-1 px-3 py-2 text-gray-700 hover:text-primary-600 transition-colors font-medium">
                                    Frameworks
                                    <svg className="w-3 h-3 group-hover:rotate-180 transition-transform" viewBox="0 0 12 12" fill="none">
                                        <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                    </svg>
                                </button>
                                <div className="absolute top-full left-0 mt-2 min-w-[200px] bg-white border border-gray-200 rounded-xl shadow-2xl p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform group-hover:translate-y-0 -translate-y-2">
                                    <a href="#nextjs" className="block px-4 py-2.5 rounded-lg hover:bg-primary-50 hover:text-primary-600 transition-colors text-sm font-medium">Next.js</a>
                                    <a href="#react" className="block px-4 py-2.5 rounded-lg hover:bg-primary-50 hover:text-primary-600 transition-colors text-sm font-medium">React</a>
                                    <a href="#vue" className="block px-4 py-2.5 rounded-lg hover:bg-primary-50 hover:text-primary-600 transition-colors text-sm font-medium">Vue</a>
                                    <a href="#django" className="block px-4 py-2.5 rounded-lg hover:bg-primary-50 hover:text-primary-600 transition-colors text-sm font-medium">Django</a>
                                    <a href="#laravel" className="block px-4 py-2.5 rounded-lg hover:bg-primary-50 hover:text-primary-600 transition-colors text-sm font-medium">Laravel</a>
                                    <a href="#wordpress" className="block px-4 py-2.5 rounded-lg hover:bg-primary-50 hover:text-primary-600 transition-colors text-sm font-medium">WordPress</a>
                                </div>
                            </li>

                            <li>
                                <a href="#pricing" className="px-3 py-2 text-gray-700 hover:text-primary-600 transition-colors font-medium">Pricing</a>
                            </li>

                            <li>
                                <a href="#enterprise" className="px-3 py-2 text-gray-700 hover:text-primary-600 transition-colors font-medium">Enterprise</a>
                            </li>

                            <li>
                                <a href="#docs" className="px-3 py-2 text-gray-700 hover:text-primary-600 transition-colors font-medium">Docs</a>
                            </li>
                        </ul>

                        {/* CTA Buttons */}
                        <div className="hidden md:flex items-center gap-3">
                            <a href="#login" className="px-4 py-2 text-gray-700 hover:text-primary-600 transition-colors font-medium">Login</a>
                            <a href="#signup" className="px-6 py-2.5 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 hover:shadow-lg hover:-translate-y-0.5 transition-all">
                                Sign Up Free
                            </a>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            className="lg:hidden p-2"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            aria-label="Toggle menu"
                        >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path d="M3 12H21M3 6H21M3 18H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            </svg>
                        </button>
                    </nav>
                </div>
            </header>

            <style jsx>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 3s infinite;
        }
      `}</style>
        </>
    );
}
