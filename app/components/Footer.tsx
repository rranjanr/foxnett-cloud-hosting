export default function Footer() {
    return (
        <footer className="relative bg-white border-t border-neutral-200 pt-32 pb-16 overflow-hidden">
            {/* Logo Watermark Background */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] select-none overflow-hidden grayscale">
                <img src="/logo.png" alt="" className="w-[60rem] h-auto object-contain" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 mb-24">
                    {/* Brand Info */}
                    <div className="col-span-2 space-y-8">
                        <img src="/logo.png" alt="Foxnett Logo" className="h-8 w-auto" />
                        <p className="text-sm text-neutral-500 max-w-xs leading-relaxed font-medium">
                            The high-performance cloud platform for world-class engineering teams.
                            Build, launch, and scale with global edge infrastructure.
                        </p>
                        <div className="flex gap-4">
                            {[
                                { label: "Twitter", href: "#", icon: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
                                { label: "GitHub", href: "#", icon: "M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" }
                            ].map((social, i) => (
                                <a key={i} href={social.href} className="w-10 h-10 flex items-center justify-center rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-400 hover:text-neutral-900 transition-all shadow-sm">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                        <path d={social.icon} />
                                    </svg>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Columns */}
                    {[
                        { title: "Product", links: ["Features", "GPU Cloud", "Serverless", "Edge Network", "Pricing"] },
                        { title: "Developers", links: ["Documentation", "API Reference", "Guides", "Cloud Status", "Open Source"] },
                        { title: "Company", links: ["About", "Enterprise", "Careers", "Security", "Contact"] },
                        { title: "Legal", links: ["Privacy", "Terms", "Compliance", "SLA", "Cookies"] }
                    ].map((col, i) => (
                        <div key={i} className="space-y-6">
                            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-neutral-900">{col.title}</h4>
                            <ul className="space-y-4">
                                {col.links.map((link, j) => (
                                    <li key={j}>
                                        <a href="#" className="text-sm text-neutral-500 hover:text-primary-600 transition-all">{link}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="pt-12 border-t border-neutral-100 flex flex-col md:flex-row items-center justify-between gap-8">
                    <p className="text-[11px] font-bold text-neutral-400 uppercase tracking-widest">
                        © 2026 Foxnett Cloud Platform. All rights reserved.
                    </p>
                    <div className="flex items-center gap-8">
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-green-500"></div>
                            <span className="text-[10px] font-black uppercase tracking-widest text-neutral-900">All Systems Operational</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
