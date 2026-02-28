import { FlaskConical, Wrench, TrendingUp, Atom, Globe } from 'lucide-react';

const milestones = [
    {
        icon: FlaskConical,
        emoji: '🔬',
        phase: 'Phase 01',
        title: 'Finalize Data & Analysis',
        description:
            'Complete collection of all prototype data, thoroughly analyze the efficiency of our mat, and determine whether our hypothesis is supported by real-world results.',
        status: 'In Progress',
    },
    {
        icon: Wrench,
        emoji: '🔧',
        phase: 'Phase 02',
        title: 'Refine the Prototype',
        description:
            'Use findings to refine the prototype further — maximizing energy output per step, improving durability, and optimizing the mat for long-term performance.',
        status: 'Upcoming',
    },
    {
        icon: TrendingUp,
        emoji: '📈',
        phase: 'Phase 03',
        title: 'Scale for High-Traffic Areas',
        description:
            'Design and test mats for higher-traffic environments such as school corridors, gym floors, and public transit hubs to dramatically increase energy generation.',
        status: 'Planned',
    },
    {
        icon: Atom,
        emoji: '🌿',
        phase: 'Phase 04',
        title: 'Explore Advanced Materials',
        description:
            'Investigate flexible polymers and advanced piezoelectric disc configurations to improve energy conversion efficiency and reduce production costs.',
        status: 'Planned',
    },
    {
        icon: Globe,
        emoji: '🌍',
        phase: 'Phase 05',
        title: 'Everyday Energy Harvesting',
        description:
            'Achieve our ultimate goal: providing a practical, environmentally friendly source of electricity in everyday settings — making clean energy as simple as taking a step.',
        status: 'Vision',
    },
];

const statusColors: Record<string, string> = {
    'In Progress': 'text-sage border-sage/50 bg-sage/10',
    'Upcoming': 'text-terracotta border-terracotta/40 bg-terracotta/8',
    'Planned': 'text-lavender border-lavender/40 bg-lavender/8',
    'Vision': 'text-petal-deep border-petal/40 bg-petal/8',
};

const statusEmoji: Record<string, string> = {
    'In Progress': '🌱',
    'Upcoming': '🌿',
    'Planned': '🍃',
    'Vision': '🌸',
};

export default function FuturePlansSection() {
    return (
        <section
            id="future"
            className="relative py-24 md:py-32 overflow-hidden"
        >
            {/* Background image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25"
                style={{ backgroundImage: "url('/assets/generated/section-bg.dim_1920x600.png')" }}
            />
            <div className="absolute inset-0 bg-cream/85" />

            {/* Decorative leaves */}
            <div className="absolute top-20 left-[5%] text-sage opacity-30 animate-sparkle-float pointer-events-none text-4xl">
                🌿
            </div>
            <div className="absolute top-1/2 right-[4%] text-petal opacity-30 animate-sparkle-float delay-300 pointer-events-none text-3xl">
                🌸
            </div>
            <div className="absolute bottom-24 left-[8%] text-terracotta opacity-20 animate-sparkle-float delay-600 pointer-events-none text-2xl">
                🌼
            </div>

            <div className="relative z-10 max-w-5xl mx-auto px-6">
                {/* Section header */}
                <div className="text-center mb-16">
                    <span className="inline-flex items-center gap-2 text-sage text-sm font-bold uppercase tracking-widest mb-3">
                        <span className="animate-sparkle">🗺️</span>
                        The Roadmap
                    </span>
                    <h2 className="font-display font-black text-4xl md:text-5xl text-foreground mb-4">
                        Future Plans 🌱
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        We're just getting started. Here's where Current Steps is headed — from prototype refinement
                        to a world where every step powers something.
                    </p>
                </div>

                {/* Timeline */}
                <div className="relative">
                    {/* Vertical line */}
                    <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-sage/60 via-sage/20 to-transparent md:-translate-x-px" />

                    <div className="space-y-10">
                        {milestones.map((milestone, index) => {
                            const Icon = milestone.icon;
                            const isEven = index % 2 === 0;

                            return (
                                <div
                                    key={milestone.phase}
                                    className={`relative flex items-start gap-6 md:gap-0 ${
                                        isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                                    }`}
                                >
                                    {/* Dot */}
                                    <div className="relative z-10 flex-shrink-0 md:absolute md:left-1/2 md:-translate-x-1/2 md:top-6">
                                        <div className="w-12 h-12 rounded-2xl bg-cream border-2 border-sage/40 flex items-center justify-center glow-sage-sm hover:animate-wiggle transition-all duration-300 cursor-default shadow-soft">
                                            <Icon className="w-5 h-5 text-sage" />
                                        </div>
                                    </div>

                                    {/* Card */}
                                    <div
                                        className={`flex-1 md:w-[calc(50%-3rem)] ${
                                            isEven ? 'md:pr-12 md:text-right' : 'md:pl-12 md:ml-auto'
                                        } pl-0 md:pl-0`}
                                    >
                                        <div className="group p-6 rounded-3xl bg-surface border-2 border-border hover:border-sage/40 transition-all duration-300 hover:shadow-card-fun hover:-translate-y-1">
                                            <div
                                                className="flex items-center gap-3 mb-3"
                                                style={{
                                                    flexDirection: isEven ? 'row-reverse' : 'row',
                                                    justifyContent: isEven ? 'flex-end' : 'flex-start',
                                                }}
                                            >
                                                <span className={`px-3 py-1 rounded-pill text-xs font-bold border-2 ${statusColors[milestone.status]}`}>
                                                    {statusEmoji[milestone.status]} {milestone.status}
                                                </span>
                                                <span className="text-sage text-xs font-black uppercase tracking-widest">
                                                    {milestone.phase}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-2 mb-2" style={{ justifyContent: isEven ? 'flex-end' : 'flex-start' }}>
                                                <h3 className="font-display font-black text-lg text-foreground">
                                                    {milestone.title}
                                                </h3>
                                                <span className="text-xl group-hover:animate-bounce-pop">{milestone.emoji}</span>
                                            </div>
                                            <p className="text-sm text-muted-foreground leading-relaxed">
                                                {milestone.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Wavy bottom divider */}
            <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
                <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full" preserveAspectRatio="none">
                    <path d="M0,30 C240,0 480,60 720,30 C960,0 1200,60 1440,30 L1440,60 L0,60 Z" fill="oklch(0.97 0.015 90)" />
                </svg>
            </div>
        </section>
    );
}
