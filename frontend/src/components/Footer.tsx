import { SiInstagram } from 'react-icons/si';
import { Leaf, Heart } from 'lucide-react';
import { Link } from '@tanstack/react-router';

export default function Footer() {
    const year = new Date().getFullYear();
    const hostname = typeof window !== 'undefined' ? window.location.hostname : 'current-steps';
    const utmContent = encodeURIComponent(hostname);

    return (
        <footer className="bg-surface border-t-2 border-sage/20 rounded-t-3xl">
            {/* Main footer content */}
            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid md:grid-cols-3 gap-12">
                    {/* Brand column */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <div className="w-9 h-9 rounded-2xl bg-sage flex items-center justify-center glow-sage-sm hover:animate-wiggle transition-all duration-300 cursor-pointer">
                                <Leaf className="w-5 h-5 text-cream" fill="currentColor" />
                            </div>
                            <span className="font-display font-extrabold text-lg text-foreground">
                                Current<span className="text-sage">Steps</span>
                            </span>
                            <span className="animate-sparkle text-base">🌿</span>
                        </div>
                        <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
                            Transforming everyday human movement into clean, sustainable electrical energy. 🌱
                        </p>
                        {/* Instagram */}
                        <a
                            href="https://www.instagram.com/current.steps"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-sage/10 border-2 border-sage/20 text-sage text-sm font-bold hover:bg-sage/20 hover:border-sage/50 transition-all duration-200 group hover:scale-105 active:scale-95"
                        >
                            <SiInstagram className="w-4 h-4 group-hover:animate-wiggle" />
                            @current.steps
                            <span className="text-muted-foreground text-xs font-normal">· 21 followers</span>
                        </a>
                    </div>

                    {/* Quick links */}
                    <div>
                        <h4 className="font-display font-black text-foreground mb-4 text-sm uppercase tracking-widest flex items-center gap-2">
                            <span className="text-sage animate-sparkle">🌿</span>
                            Explore
                        </h4>
                        <ul className="space-y-3">
                            {[
                                { label: 'How It Works', href: '/about-the-mat' },
                                { label: 'Who We Serve', href: '/target-market' },
                                { label: 'Future Plans', href: '/future-plans' },
                                { label: 'Support & Join', href: '/support' },
                                { label: 'Meet the Team', href: '/team' },
                                { label: 'Our Garden 🌸', href: '/our-garden' },
                            ].map((link) => (
                                <li key={link.href}>
                                    <Link
                                        to={link.href}
                                        className="text-sm text-muted-foreground hover:text-sage transition-colors duration-200 font-medium hover:translate-x-1 inline-block"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Mission */}
                    <div>
                        <h4 className="font-display font-black text-foreground mb-4 text-sm uppercase tracking-widest flex items-center gap-2">
                            <span className="animate-sparkle">🌱</span>
                            Mission
                        </h4>
                        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                            Empowering communities and schools with innovative energy-generating mats that promote
                            eco-friendly practices.
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {['🌿 Sustainable', '💡 Innovative', '🤝 Community-Driven'].map((tag) => (
                                <span
                                    key={tag}
                                    className="px-3 py-1.5 rounded-pill text-xs font-bold bg-sage/10 border-2 border-sage/20 text-sage hover:bg-sage/20 hover:scale-105 transition-all duration-200 cursor-default"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-sage/10">
                <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="text-xs text-muted-foreground font-medium">
                        © {year} Current Steps. All rights reserved. 🌿
                    </p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                        Built with{' '}
                        <Heart className="w-3 h-3 text-petal fill-petal inline animate-heart-beat" />{' '}
                        using{' '}
                        <a
                            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${utmContent}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sage hover:text-moss transition-colors font-semibold"
                        >
                            caffeine.ai
                        </a>
                    </p>
                </div>
            </div>
        </footer>
    );
}
