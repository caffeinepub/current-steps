import { SiInstagram } from 'react-icons/si';
import { Leaf } from 'lucide-react';
import { Link } from '@tanstack/react-router';

export default function HeroSection() {
    return (
        <section
            id="about"
            className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
        >
            {/* Background image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: "url('/assets/generated/hero-bg.dim_1920x1080.png')" }}
            />

            {/* Soft cream overlay */}
            <div className="absolute inset-0 bg-cream/70" />

            {/* Subtle botanical dot pattern */}
            <div
                className="absolute inset-0 opacity-5"
                style={{
                    backgroundImage: `radial-gradient(circle, oklch(0.48 0.10 130) 1.5px, transparent 1.5px)`,
                    backgroundSize: '40px 40px',
                }}
            />

            {/* Soft radial glow */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: 'radial-gradient(ellipse 80% 60% at 50% 60%, oklch(0.75 0.08 140 / 0.18) 0%, transparent 70%)',
                }}
            />

            {/* Floating leaf decorations */}
            <div className="absolute top-1/4 left-[8%] text-sage opacity-50 animate-sparkle-float pointer-events-none text-3xl">
                🌿
            </div>
            <div className="absolute top-1/3 right-[10%] text-petal opacity-60 animate-sparkle-float delay-300 pointer-events-none text-2xl">
                🌸
            </div>
            <div className="absolute bottom-1/3 left-[15%] text-sage opacity-40 animate-sparkle-float delay-500 pointer-events-none text-xl">
                🍃
            </div>
            <div className="absolute top-[20%] right-[20%] text-terracotta opacity-40 animate-sparkle-float delay-200 pointer-events-none text-2xl">
                🌼
            </div>
            <div className="absolute bottom-[30%] right-[8%] text-lavender opacity-50 animate-sparkle-float delay-600 pointer-events-none text-xl">
                🌷
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-5 py-2 rounded-pill border-2 border-sage/40 bg-sage/10 text-sage text-sm font-bold mb-8 animate-fade-in-up">
                    <Leaf className="w-3.5 h-3.5 animate-sparkle" fill="currentColor" />
                    Biomechanical Energy Harvesting
                    <span className="text-base">🌱</span>
                </div>

                {/* Headline */}
                <h1 className="font-display font-black text-5xl md:text-7xl lg:text-8xl leading-none tracking-tight text-foreground mb-6 animate-fade-in-up delay-100">
                    Every Step
                    <br />
                    <span className="text-sage">Grows Something</span>
                </h1>

                {/* Mission statement */}
                <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up delay-200">
                    Current Steps transforms everyday human movement into clean, sustainable electrical energy.
                    Our innovative mats harness the power of daily activity to empower communities and schools. 🌿
                </p>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-300">
                    <a
                        href="https://www.instagram.com/current.steps"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 px-8 py-4 rounded-pill bg-sage text-cream font-bold text-base hover:bg-moss transition-all duration-200 glow-sage hover:shadow-sage hover:scale-105 active:scale-95 group"
                    >
                        <SiInstagram className="w-5 h-5 group-hover:animate-wiggle" />
                        Follow @current.steps
                    </a>
                    <Link
                        to="/about-the-mat"
                        className="inline-flex items-center gap-2 px-8 py-4 rounded-pill border-2 border-sage/40 text-sage font-bold text-base hover:bg-sage/10 hover:border-sage/70 transition-all duration-200 hover:scale-105 active:scale-95"
                    >
                        Learn How It Works 🌿
                    </Link>
                </div>

                {/* Stats row */}
                <div className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto animate-fade-in-up delay-400">
                    {[
                        { value: '100%', label: 'Clean Energy', emoji: '🌿' },
                        { value: '0', label: 'Emissions', emoji: '🍃' },
                        { value: '∞', label: 'Steps', emoji: '👟' },
                    ].map((stat) => (
                        <div key={stat.label} className="text-center group">
                            <div className="font-display font-black text-3xl text-sage group-hover:animate-bounce-pop">{stat.value}</div>
                            <div className="text-xs text-muted-foreground mt-1 uppercase tracking-widest">{stat.label} {stat.emoji}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Wavy bottom divider */}
            <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
                <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full" preserveAspectRatio="none">
                    <path d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z" fill="oklch(0.95 0.018 90)" />
                </svg>
            </div>
        </section>
    );
}
