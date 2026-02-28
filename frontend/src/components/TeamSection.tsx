import { User } from 'lucide-react';
import { Link } from '@tanstack/react-router';

const teamMembers = [
    {
        name: 'Team Member',
        role: 'Project Lead & Engineer',
        bio: 'Leads the design and engineering of the Current Steps prototype, overseeing piezoelectric integration and energy output testing.',
        initials: 'TM',
        emoji: '🌿',
        cardBg: 'bg-sage/8',
        border: 'border-sage/25 hover:border-sage/60',
        avatarBg: 'bg-sage/15 border-sage/25 group-hover:border-sage/60',
        badgeBg: 'bg-sage',
        roleColor: 'text-sage',
    },
    {
        name: 'Team Member',
        role: 'Research & Development',
        bio: 'Drives the research into biomechanical energy harvesting, material selection, and efficiency analysis for the prototype mat.',
        initials: 'TM',
        emoji: '🔬',
        cardBg: 'bg-lavender/8',
        border: 'border-lavender/25 hover:border-lavender/60',
        avatarBg: 'bg-lavender/15 border-lavender/25 group-hover:border-lavender/60',
        badgeBg: 'bg-lavender',
        roleColor: 'text-lavender',
    },
];

export default function TeamSection() {
    return (
        <section id="team" className="section-alt py-24 md:py-32 relative overflow-hidden">
            {/* Decorative leaves */}
            <div className="absolute top-16 right-10 text-sage opacity-25 animate-sparkle-float pointer-events-none text-4xl">
                🌿
            </div>
            <div className="absolute bottom-20 left-8 text-petal opacity-25 animate-sparkle-float delay-400 pointer-events-none text-3xl">
                🌸
            </div>

            <div className="max-w-7xl mx-auto px-6">
                {/* Section header */}
                <div className="text-center mb-6">
                    <span className="inline-flex items-center gap-2 text-sage text-sm font-bold uppercase tracking-widest mb-3">
                        <span className="animate-sparkle">👥</span>
                        The People
                    </span>
                    <h2 className="font-display font-black text-4xl md:text-5xl text-foreground mb-4">
                        Meet the Team 🙌
                    </h2>
                </div>

                {/* Narrative */}
                <div className="max-w-3xl mx-auto text-center mb-16">
                    <p className="text-muted-foreground text-lg leading-relaxed">
                        Current Steps began as a prototype project with a simple but powerful idea: what if the energy
                        we expend walking could be put to work? Our team of passionate innovators is dedicated to
                        turning that idea into a practical, eco-friendly energy solution for schools, businesses,
                        and communities everywhere. 🌿
                    </p>
                </div>

                {/* Team cards — two members, centered */}
                <div className="flex flex-col sm:flex-row justify-center gap-8 mb-16 max-w-2xl mx-auto">
                    {teamMembers.map((member, index) => (
                        <div
                            key={index}
                            className={`group flex-1 p-8 rounded-3xl ${member.cardBg} bg-surface border-2 ${member.border} transition-all duration-300 hover:shadow-card-fun hover:-translate-y-3 hover:scale-[1.02] text-center`}
                        >
                            {/* Avatar */}
                            <div className={`relative mx-auto w-20 h-20 rounded-2xl border-2 ${member.avatarBg} flex items-center justify-center mb-5 group-hover:animate-wiggle transition-all duration-300`}>
                                <User className="w-9 h-9 text-muted-foreground/50" />
                                <div className={`absolute -bottom-2 -right-2 w-8 h-8 rounded-xl ${member.badgeBg} flex items-center justify-center text-lg shadow-soft`}>
                                    {member.emoji}
                                </div>
                            </div>

                            {/* Info */}
                            <h3 className="font-display font-black text-lg text-foreground mb-1">{member.name}</h3>
                            <p className={`text-sm font-bold mb-3 ${member.roleColor}`}>{member.role}</p>
                            <p className="text-muted-foreground text-sm leading-relaxed">{member.bio}</p>
                        </div>
                    ))}
                </div>

                {/* Mission callout */}
                <div className="relative rounded-3xl overflow-hidden border-2 border-sage/25 p-8 md:p-12 text-center bg-surface">
                    <div className="absolute inset-0 bg-gradient-to-br from-sage/8 via-transparent to-petal/8" />
                    <div className="absolute top-4 left-6 text-sage opacity-30 animate-sparkle-float pointer-events-none text-2xl">
                        🌿
                    </div>
                    <div className="absolute bottom-4 right-6 text-petal opacity-25 animate-sparkle-float delay-300 pointer-events-none text-xl">
                        🌸
                    </div>
                    <div className="relative z-10">
                        <h3 className="font-display font-black text-2xl md:text-3xl text-foreground mb-4">
                            Our Mission 🌍
                        </h3>
                        <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto mb-6">
                            We believe sustainable energy should be accessible to everyone. By harnessing the power of
                            human movement, we're creating a greener future — one step at a time. 🌱
                        </p>
                        <Link
                            to="/support"
                            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-pill bg-sage text-cream font-bold text-sm hover:bg-moss transition-all duration-200 glow-sage-sm hover:glow-sage hover:scale-105 active:scale-95"
                        >
                            Support Our Mission 🌿
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
