export default function Footer() {
    return (
        <footer className="relative bg-gray-50 border-t border-gray-200 pt-16 pb-8 mt-24 overflow-hidden">
            {/* Background Watermark */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.2] select-none overflow-hidden">
                <div className="text-[20rem] font-black text-gray-900 tracking-tighter leading-none whitespace-nowrap">
                    FOXNETT
                </div>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-12 mb-12">
                    {/* Brand Column */}
                    <div className="lg:col-span-2 relative">
                        {/* <h2 className="text-5xl font-black text-gray-900 tracking-tight mb-4">FOXNETT</h2> */}
                        <p className="text-xl font-bold text-accent-500 mb-3">
                            Deploy in Seconds. Scale with Confidence.
                        </p>
                        <p className="text-gray-700 mb-8 max-w-md leading-relaxed text-base">
                            The modern cloud platform built by developers, for developers. Zero configuration, infinite scalability.
                        </p>

                        {/* Trust Indicators */}
                        <div className="flex gap-8 flex-wrap">
                            <div>
                                <div className="text-2xl font-bold text-primary-600">10,000+</div>
                                <div className="text-sm text-gray-500 font-medium">Developers</div>
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-primary-600">99.9%</div>
                                <div className="text-sm text-gray-500 font-medium">Uptime SLA</div>
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-primary-600">&lt;60s</div>
                                <div className="text-sm text-gray-500 font-medium">Deploy Time</div>
                            </div>
                        </div>
                    </div>

                    {/* Product Links */}
                    <div>
                        <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Product</h4>
                        <ul className="space-y-2.5">
                            <li><a href="#features" className="text-gray-600 hover:text-primary-600 transition-colors">Features</a></li>
                            <li><a href="#github" className="text-gray-600 hover:text-primary-600 transition-colors">GitHub Integration</a></li>
                            <li><a href="#ssl" className="text-gray-600 hover:text-primary-600 transition-colors">Automatic SSL</a></li>
                            <li><a href="#apps" className="text-gray-600 hover:text-primary-600 transition-colors">One-Click Apps</a></li>
                            <li><a href="#databases" className="text-gray-600 hover:text-primary-600 transition-colors">Managed Databases</a></li>
                            <li><a href="#env" className="text-gray-600 hover:text-primary-600 transition-colors">Environment Variables</a></li>
                            <li><a href="#pricing" className="text-gray-600 hover:text-primary-600 transition-colors">Pricing</a></li>
                            <li><a href="#roadmap" className="text-gray-600 hover:text-primary-600 transition-colors">Roadmap</a></li>
                        </ul>
                    </div>

                    {/* Frameworks */}
                    <div>
                        <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Frameworks</h4>
                        <ul className="space-y-2.5">
                            <li><a href="#nextjs" className="text-gray-600 hover:text-primary-600 transition-colors">Next.js</a></li>
                            <li><a href="#react" className="text-gray-600 hover:text-primary-600 transition-colors">React</a></li>
                            <li><a href="#vue" className="text-gray-600 hover:text-primary-600 transition-colors">Vue & Nuxt</a></li>
                            <li><a href="#django" className="text-gray-600 hover:text-primary-600 transition-colors">Django</a></li>
                            <li><a href="#flask" className="text-gray-600 hover:text-primary-600 transition-colors">Flask & FastAPI</a></li>
                            <li><a href="#laravel" className="text-gray-600 hover:text-primary-600 transition-colors">Laravel</a></li>
                            <li><a href="#wordpress" className="text-gray-600 hover:text-primary-600 transition-colors">WordPress</a></li>
                            <li><a href="#static" className="text-gray-600 hover:text-primary-600 transition-colors">Static Sites</a></li>
                        </ul>
                    </div>

                    {/* Use Cases */}
                    <div>
                        <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Use Cases</h4>
                        <ul className="space-y-2.5">
                            <li><a href="#startups" className="text-gray-600 hover:text-primary-600 transition-colors">Startups</a></li>
                            <li><a href="#agencies" className="text-gray-600 hover:text-primary-600 transition-colors">Agencies</a></li>
                            <li><a href="#ecommerce" className="text-gray-600 hover:text-primary-600 transition-colors">E-commerce</a></li>
                            <li><a href="#saas" className="text-gray-600 hover:text-primary-600 transition-colors">SaaS Applications</a></li>
                            <li><a href="#blogs" className="text-gray-600 hover:text-primary-600 transition-colors">Blogs & Content</a></li>
                            <li><a href="#portfolio" className="text-gray-600 hover:text-primary-600 transition-colors">Portfolios</a></li>
                            <li><a href="#api" className="text-gray-600 hover:text-primary-600 transition-colors">API Hosting</a></li>
                            <li><a href="#microservices" className="text-gray-600 hover:text-primary-600 transition-colors">Microservices</a></li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Resources</h4>
                        <ul className="space-y-2.5">
                            <li><a href="#docs" className="text-gray-600 hover:text-primary-600 transition-colors">Documentation</a></li>
                            <li><a href="#api-docs" className="text-gray-600 hover:text-primary-600 transition-colors">API Reference</a></li>
                            <li><a href="#guides" className="text-gray-600 hover:text-primary-600 transition-colors">Guides & Tutorials</a></li>
                            <li><a href="#blog" className="text-gray-600 hover:text-primary-600 transition-colors">Blog</a></li>
                            <li><a href="#changelog" className="text-gray-600 hover:text-primary-600 transition-colors">Changelog</a></li>
                            <li><a href="#status" className="text-gray-600 hover:text-primary-600 transition-colors">Status Page</a></li>
                            <li><a href="#community" className="text-gray-600 hover:text-primary-600 transition-colors">Community</a></li>
                            <li><a href="#support" className="text-gray-600 hover:text-primary-600 transition-colors">Support</a></li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Company</h4>
                        <ul className="space-y-2.5">
                            <li><a href="#about" className="text-gray-600 hover:text-primary-600 transition-colors">About Us</a></li>
                            <li><a href="#careers" className="text-gray-600 hover:text-primary-600 transition-colors">Careers</a></li>
                            <li><a href="#enterprise" className="text-gray-600 hover:text-primary-600 transition-colors">Enterprise</a></li>
                            <li><a href="#partners" className="text-gray-600 hover:text-primary-600 transition-colors">Partners</a></li>
                            <li><a href="#security" className="text-gray-600 hover:text-primary-600 transition-colors">Security</a></li>
                            <li><a href="#compliance" className="text-gray-600 hover:text-primary-600 transition-colors">Compliance</a></li>
                            <li><a href="#privacy" className="text-gray-600 hover:text-primary-600 transition-colors">Privacy Policy</a></li>
                            <li><a href="#terms" className="text-gray-600 hover:text-primary-600 transition-colors">Terms of Service</a></li>
                        </ul>
                    </div>
                </div>

                {/* Divider */}
                <div className="h-px bg-gray-200 my-8"></div>

                {/* Bottom Footer */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div className="flex flex-col gap-3">
                        <p className="text-sm text-gray-500">
                            © 2026 Foxnett Cloud. All rights reserved.
                        </p>
                        <div className="flex items-center gap-3 text-sm flex-wrap">
                            <a href="#privacy" className="text-gray-600 hover:text-primary-600 transition-colors">Privacy</a>
                            <span className="text-gray-400">•</span>
                            <a href="#terms" className="text-gray-600 hover:text-primary-600 transition-colors">Terms</a>
                            <span className="text-gray-400">•</span>
                            <a href="#cookies" className="text-gray-600 hover:text-primary-600 transition-colors">Cookies</a>
                            <span className="text-gray-400">•</span>
                            <a href="#security" className="text-gray-600 hover:text-primary-600 transition-colors">Security</a>
                        </div>
                    </div>

                    {/* Social Links */}
                    <div className="flex gap-3">
                        <a href="#twitter" className="w-10 h-10 flex items-center justify-center bg-white border border-gray-200 rounded-lg text-gray-600 hover:bg-primary-600 hover:text-white hover:border-primary-600 hover:-translate-y-1 hover:shadow-md transition-all" aria-label="Twitter">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                            </svg>
                        </a>
                        <a href="#github" className="w-10 h-10 flex items-center justify-center bg-white border border-gray-200 rounded-lg text-gray-600 hover:bg-primary-600 hover:text-white hover:border-primary-600 hover:-translate-y-1 hover:shadow-md transition-all" aria-label="GitHub">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                            </svg>
                        </a>
                        <a href="#linkedin" className="w-10 h-10 flex items-center justify-center bg-white border border-gray-200 rounded-lg text-gray-600 hover:bg-primary-600 hover:text-white hover:border-primary-600 hover:-translate-y-1 hover:shadow-md transition-all" aria-label="LinkedIn">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                            </svg>
                        </a>
                        <a href="#discord" className="w-10 h-10 flex items-center justify-center bg-white border border-gray-200 rounded-lg text-gray-600 hover:bg-primary-600 hover:text-white hover:border-primary-600 hover:-translate-y-1 hover:shadow-md transition-all" aria-label="Discord">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0 a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
