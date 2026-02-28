import { useState, useEffect } from 'react';
import { Leaf, Menu, X, Flower2 } from 'lucide-react';
import { Link, useRouterState } from '@tanstack/react-router';

// Deduplicated nav links
const dedupedNavLinks = [
    { label: 'How It Works', href: '/about-the-mat' },
    { label: 'Who We Serve', href: '/target-market' },
    { label: 'Future Plans', href: '/future-plans' },
    { label: 'Support & Join', href: '/support' },
    { label: 'Team', href: '/team' },
    { label: 'Our Garden 🌸', href: '/our-garden' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const routerState = useRouterState();
    const currentPath = routerState.location.pathname;

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setMenuOpen(false);
    }, [currentPath]);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                scrolled
                    ? 'bg-cream/95 backdrop-blur-md border-b border-sage/20 shadow-soft'
                    : 'bg-cream/90 backdrop-blur-sm border-b border-sage/10'
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 group shrink-0">
                    <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-2xl bg-sage flex items-center justify-center glow-sage-sm group-hover:glow-sage transition-all duration-300 group-hover:animate-wiggle">
                        <Leaf className="w-4 h-4 sm:w-5 sm:h-5 text-cream" fill="currentColor" />
                    </div>
                    <span className="font-display font-extrabold text-base sm:text-lg text-foreground tracking-tight whitespace-nowrap">
                        Current<span className="text-sage">Steps</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-5">
                    {dedupedNavLinks.map((link) => (
                        <Link
                            key={link.href}
                            to={link.href}
                            className={`text-sm font-semibold transition-colors duration-200 hover:scale-105 inline-block ${
                                link.label.includes('Garden')
                                    ? 'text-petal-deep hover:text-petal font-bold'
                                    : currentPath === link.href
                                    ? 'text-sage'
                                    : 'text-muted-foreground hover:text-sage'
                            }`}
                        >
                            {link.label === 'Support & Join' ? (
                                <span className="flex items-center gap-1">
                                    <Flower2 className="w-3 h-3 text-petal animate-sparkle" />
                                    {link.label}
                                </span>
                            ) : link.label}
                        </Link>
                    ))}
                </nav>

                {/* CTA - desktop only */}
                <a
                    href="https://www.instagram.com/current.steps"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-pill bg-sage text-cream text-sm font-bold hover:bg-moss transition-all duration-200 glow-sage-sm hover:glow-sage hover:scale-105 active:scale-95 shrink-0"
                >
                    Follow Us 🌿
                </a>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden text-foreground hover:text-sage transition-colors shrink-0 p-1"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="md:hidden bg-cream border-t border-sage/20 px-6 py-5 flex flex-col gap-4 rounded-b-3xl shadow-soft-lg">
                    {dedupedNavLinks.map((link) => (
                        <Link
                            key={link.href}
                            to={link.href}
                            onClick={() => setMenuOpen(false)}
                            className={`text-sm font-semibold transition-colors duration-200 ${
                                link.label.includes('Garden')
                                    ? 'text-petal-deep font-bold'
                                    : currentPath === link.href
                                    ? 'text-sage'
                                    : 'text-muted-foreground hover:text-sage'
                            }`}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <a
                        href="https://www.instagram.com/current.steps"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-pill bg-sage text-cream text-sm font-bold hover:bg-moss transition-all duration-200 mt-2"
                    >
                        Follow @current.steps 🌿
                    </a>
                </div>
            )}
        </header>
    );
}
