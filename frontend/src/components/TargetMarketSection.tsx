import { GraduationCap, Dumbbell, Building2 } from 'lucide-react';

const markets = [
    {
        icon: GraduationCap,
        emoji: '🎓',
        title: 'Schools & Education',
        subtitle: 'Sustainability in the Classroom',
        description:
            'Integrate Current Steps mats into hallways, gyms, and common areas to generate real energy while teaching students about renewable technology and environmental responsibility.',
        benefits: ['STEM curriculum integration', 'Live energy data for learning', 'Sustainability certifications', 'Grant-eligible projects'],
        cardBg: 'bg-sage/8',
        borderColor: 'border-sage/25 hover:border-sage/60',
        iconBg: 'bg-sage/15 border-sage/25 group-hover:bg-sage/25',
        iconColor: 'text-sage',
        accentBar: 'from-sage/50 via-sage to-sage/50',
    },
    {
        icon: Dumbbell,
        emoji: '💪',
        title: 'Fitness Centers & Gyms',
        subtitle: 'Energy-Efficient Workouts',
        description:
            'High foot traffic in gyms makes them ideal for Current Steps mats. Convert the energy of thousands of daily workouts into electricity that powers your facility.',
        benefits: ['Reduce electricity bills', 'Market eco-friendly brand', 'High-traffic ROI', 'Seamless installation'],
        cardBg: 'bg-terracotta/8',
        borderColor: 'border-terracotta/25 hover:border-terracotta/60',
        iconBg: 'bg-terracotta/15 border-terracotta/25 group-hover:bg-terracotta/25',
        iconColor: 'text-terracotta',
        accentBar: 'from-terracotta/50 via-terracotta to-terracotta/50',
    },
    {
        icon: Building2,
        emoji: '🏢',
        title: 'Eco-Conscious Businesses',
        subtitle: 'Reduce Your Carbon Footprint',
        description:
            'Forward-thinking offices and businesses can deploy Current Steps mats in lobbies, corridors, and common areas to offset electricity costs and demonstrate environmental commitment.',
        benefits: ['Lower operational costs', 'ESG reporting benefits', 'Employee engagement', 'Scalable deployment'],
        cardBg: 'bg-lavender/8',
        borderColor: 'border-lavender/25 hover:border-lavender/60',
        iconBg: 'bg-lavender/15 border-lavender/25 group-hover:bg-lavender/25',
        iconColor: 'text-lavender',
        accentBar: 'from-lavender/50 via-lavender to-lavender/50',
    },
];

export default function TargetMarketSection() {
    return (
        <section id="target" className="section-cream py-24 md:py-32 relative overflow-hidden">
            {/* Decorative leaves */}
            <div className="absolute top-16 left-10 text-sage opacity-25 animate-sparkle-float delay-200 pointer-events-none text-4xl">
                🍃
            </div>
            <div className="absolute bottom-24 right-12 text-petal opacity-30 animate-sparkle-float delay-500 pointer-events-none text-3xl">
                🌸
            </div>
            <div className="absolute top-1/2 right-[3%] text-terracotta opacity-20 animate-sparkle-float delay-400 pointer-events-none text-2xl">
                🌼
            </div>

            <div className="max-w-7xl mx-auto px-6">
                {/* Section header */}
                <div className="text-center mb-16">
                    <span className="inline-flex items-center gap-2 text-sage text-sm font-bold uppercase tracking-widest mb-3">
                        <span className="animate-sparkle">🌍</span>
                        Who We Serve
                    </span>
                    <h2 className="font-display font-black text-4xl md:text-5xl text-foreground mb-4">
                        Built for Every Space 🏃
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Wherever people walk, Current Steps can generate clean energy. Our mats are designed
                        for the environments where people are most active.
                    </p>
                </div>

                {/* Market cards */}
                <div className="grid md:grid-cols-3 gap-8">
                    {markets.map((market) => {
                        const Icon = market.icon;
                        return (
                            <div
                                key={market.title}
                                className={`group relative rounded-3xl border-2 ${market.borderColor} ${market.cardBg} bg-surface overflow-hidden transition-all duration-300 hover:shadow-card-fun hover:-translate-y-3 hover:scale-[1.02]`}
                            >
                                {/* Top accent bar */}
                                <div className={`h-1.5 w-full bg-gradient-to-r ${market.accentBar}`} />

                                <div className="p-8">
                                    {/* Icon */}
                                    <div className="flex items-center gap-3 mb-5">
                                        <div className={`w-14 h-14 rounded-2xl border-2 ${market.iconBg} flex items-center justify-center group-hover:animate-wiggle transition-all duration-300`}>
                                            <Icon className={`w-7 h-7 ${market.iconColor}`} />
                                        </div>
                                        <span className="text-3xl group-hover:animate-bounce-pop">{market.emoji}</span>
                                    </div>

                                    <h3 className="font-display font-black text-xl text-foreground mb-1">{market.title}</h3>
                                    <p className={`text-xs font-bold uppercase tracking-wider mb-3 ${market.iconColor}`}>{market.subtitle}</p>
                                    <p className="text-sm text-muted-foreground leading-relaxed mb-5">{market.description}</p>

                                    {/* Benefits */}
                                    <ul className="space-y-2">
                                        {market.benefits.map((benefit) => (
                                            <li key={benefit} className="flex items-center gap-2 text-sm text-foreground/80 font-medium">
                                                <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${market.iconColor.replace('text-', 'bg-')}`} />
                                                {benefit}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        );
                    })}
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
