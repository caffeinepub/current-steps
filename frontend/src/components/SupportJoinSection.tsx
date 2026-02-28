import { SiInstagram } from 'react-icons/si';
import { Megaphone, Heart, Share2, Users } from 'lucide-react';

export default function SupportJoinSection() {
    return (
        <section id="support-join" className="section-cream py-24 md:py-32 relative overflow-hidden">
            {/* Decorative background blobs */}
            <div
                className="absolute top-0 left-1/4 w-96 h-96 rounded-full pointer-events-none opacity-15"
                style={{ background: 'radial-gradient(circle, oklch(0.75 0.08 140) 0%, transparent 70%)' }}
            />
            <div
                className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full pointer-events-none opacity-10"
                style={{ background: 'radial-gradient(circle, oklch(0.82 0.08 15) 0%, transparent 70%)' }}
            />

            {/* Floating leaves */}
            <div className="absolute top-12 left-[6%] text-sage opacity-30 animate-sparkle-float pointer-events-none text-3xl">
                🌿
            </div>
            <div className="absolute top-1/3 right-[7%] text-petal opacity-35 animate-sparkle-float delay-300 pointer-events-none text-3xl">
                🌸
            </div>
            <div className="absolute bottom-20 left-[12%] text-terracotta opacity-25 animate-sparkle-float delay-500 pointer-events-none text-2xl">
                🌼
            </div>
            <div className="absolute bottom-16 right-[10%] text-lavender opacity-30 animate-sparkle-float delay-200 pointer-events-none text-2xl">
                🌷
            </div>

            <div className="max-w-5xl mx-auto px-6 relative z-10">
                {/* Section header */}
                <div className="text-center mb-14">
                    <span className="inline-flex items-center gap-2 text-sage text-sm font-bold uppercase tracking-widest mb-3">
                        <span className="animate-sparkle">🌱</span>
                        Get Involved
                    </span>
                    <h2 className="font-display font-black text-4xl md:text-5xl text-foreground mb-4">
                        Support & Join Us 🌸
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
                        Current Steps is a community-powered mission. Whether you follow along, share our story,
                        or reach out to collaborate — every bit of support helps us grow! 🙌
                    </p>
                </div>

                {/* Two cards */}
                <div className="grid md:grid-cols-2 gap-8">
                    {/* Join the Community card */}
                    <div className="group relative rounded-3xl border-2 border-sage/30 bg-surface overflow-hidden transition-all duration-300 hover:border-sage/70 hover:shadow-card-fun hover:-translate-y-3 hover:scale-[1.02]">
                        {/* Gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-br from-sage/8 via-transparent to-sage/4 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        {/* Top accent bar */}
                        <div className="h-1.5 w-full bg-gradient-to-r from-sage/60 via-sage to-sage/60" />

                        <div className="relative p-8 md:p-10">
                            {/* Icon cluster */}
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-16 h-16 rounded-2xl bg-sage/10 border-2 border-sage/30 flex items-center justify-center group-hover:bg-sage/20 group-hover:animate-wiggle transition-all duration-300">
                                    <Users className="w-8 h-8 text-sage" />
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="text-3xl animate-sparkle">🌱</span>
                                </div>
                            </div>

                            <h3 className="font-display font-black text-2xl text-foreground mb-3">
                                Join the Community
                            </h3>
                            <p className="text-muted-foreground leading-relaxed mb-4">
                                Follow us on Instagram to stay up to date with our latest experiments, milestones,
                                and behind-the-scenes moments. Be part of the movement from day one! 🎉
                            </p>

                            {/* Perks list */}
                            <ul className="space-y-2 mb-8">
                                {[
                                    '📸 Behind-the-scenes updates',
                                    '🔬 Live prototype progress',
                                    '🎓 STEM education content',
                                    '🌍 Community impact stories',
                                ].map((perk) => (
                                    <li key={perk} className="flex items-center gap-2 text-sm text-foreground/80 font-medium">
                                        <span className="w-1.5 h-1.5 rounded-full bg-sage flex-shrink-0" />
                                        {perk}
                                    </li>
                                ))}
                            </ul>

                            <a
                                href="https://www.instagram.com/current.steps"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-pill bg-sage text-cream font-bold text-sm hover:bg-moss transition-all duration-200 glow-sage-sm hover:glow-sage hover:scale-105 active:scale-95 group/btn"
                            >
                                <SiInstagram className="w-4 h-4 group-hover/btn:animate-wiggle" />
                                Follow @current.steps
                                <span className="animate-sparkle">🌿</span>
                            </a>
                        </div>
                    </div>

                    {/* Support the Project card */}
                    <div className="group relative rounded-3xl border-2 border-petal/25 bg-surface overflow-hidden transition-all duration-300 hover:border-petal/60 hover:shadow-card-fun hover:-translate-y-3 hover:scale-[1.02]">
                        {/* Gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-br from-petal/8 via-transparent to-petal/4 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        {/* Top accent bar */}
                        <div className="h-1.5 w-full bg-gradient-to-r from-petal/40 via-petal to-petal/40" />

                        <div className="relative p-8 md:p-10">
                            {/* Icon cluster */}
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-16 h-16 rounded-2xl bg-petal/10 border-2 border-petal/25 flex items-center justify-center group-hover:bg-petal/20 group-hover:animate-wiggle transition-all duration-300">
                                    <Megaphone className="w-8 h-8 text-petal-deep" />
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="text-3xl animate-sparkle delay-200">🌸</span>
                                </div>
                            </div>

                            <h3 className="font-display font-black text-2xl text-foreground mb-3">
                                Support the Project
                            </h3>
                            <p className="text-muted-foreground leading-relaxed mb-4">
                                Help us spread the word about sustainable energy! Share our story with friends,
                                teachers, or businesses who might want to get involved. Every share makes a difference. 💪
                            </p>

                            {/* Ways to support */}
                            <ul className="space-y-2 mb-8">
                                {[
                                    '📣 Share our Instagram posts',
                                    '🤝 Connect us with schools or gyms',
                                    '💬 DM us to collaborate',
                                    '⭐ Spread the word in your community',
                                ].map((way) => (
                                    <li key={way} className="flex items-center gap-2 text-sm text-foreground/80 font-medium">
                                        <span className="w-1.5 h-1.5 rounded-full bg-petal flex-shrink-0" />
                                        {way}
                                    </li>
                                ))}
                            </ul>

                            <a
                                href="https://www.instagram.com/current.steps"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-pill border-2 border-petal/50 text-petal-deep font-bold text-sm hover:bg-petal/10 hover:border-petal/80 transition-all duration-200 hover:scale-105 active:scale-95 group/btn"
                            >
                                <Share2 className="w-4 h-4 group-hover/btn:animate-wiggle" />
                                Send Us a DM
                                <Heart className="w-4 h-4 text-petal animate-heart-beat" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom feel-good banner */}
                <div className="mt-12 text-center p-8 rounded-3xl border-2 border-sage/20 bg-sage/5 relative overflow-hidden">
                    <div className="absolute top-3 right-5 text-petal opacity-30 animate-sparkle-float pointer-events-none text-xl">
                        🌸
                    </div>
                    <div className="absolute bottom-3 left-5 text-sage opacity-25 animate-sparkle-float delay-400 pointer-events-none text-xl">
                        🌿
                    </div>
                    <p className="font-display font-black text-xl text-foreground mb-2">
                        Together, we can power the future — one step at a time! 👟🌱
                    </p>
                    <p className="text-muted-foreground text-sm">
                        Join our growing community of eco-innovators and sustainability champions.
                    </p>
                </div>
            </div>

            {/* Wavy bottom divider */}
            <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
                <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full" preserveAspectRatio="none">
                    <path d="M0,20 C360,60 720,0 1080,40 C1260,55 1380,15 1440,20 L1440,60 L0,60 Z" fill="oklch(0.95 0.018 90)" />
                </svg>
            </div>
        </section>
    );
}
