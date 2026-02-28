import { Leaf, Cpu, Battery, Sprout } from 'lucide-react';

const features = [
    {
        icon: Leaf,
        emoji: '🌿',
        title: 'Piezoelectric Technology',
        description:
            'Embedded piezoelectric discs convert mechanical pressure from footsteps into electrical voltage — no fuel, no emissions.',
    },
    {
        icon: Battery,
        emoji: '🔋',
        title: 'Powers Everyday Devices',
        description:
            'Generated electricity can charge lights, phones, sensors, and other low-power devices in real time or via storage.',
    },
    {
        icon: Cpu,
        emoji: '🌱',
        title: 'Smart & Scalable',
        description:
            'Designed for schools, offices, gyms, and public spaces. Scales from a single mat to high-traffic corridor installations.',
    },
    {
        icon: Sprout,
        emoji: '🍃',
        title: 'Eco-Friendly Materials',
        description:
            'Built using locally sourced materials where possible to reduce costs, carbon footprint, and environmental impact.',
    },
];

export default function AboutMatSection() {
    return (
        <section id="how-it-works" className="section-alt py-24 md:py-32 relative overflow-hidden">
            {/* Decorative leaves */}
            <div className="absolute top-12 right-12 text-sage opacity-30 animate-sparkle-float pointer-events-none text-4xl">
                🌿
            </div>
            <div className="absolute bottom-20 left-8 text-petal opacity-25 animate-sparkle-float delay-400 pointer-events-none text-3xl">
                🌸
            </div>

            <div className="max-w-7xl mx-auto px-6">
                {/* Section header */}
                <div className="text-center mb-16">
                    <span className="inline-flex items-center gap-2 text-sage text-sm font-bold uppercase tracking-widest mb-3">
                        <span className="animate-sparkle">🌱</span>
                        The Technology
                    </span>
                    <h2 className="font-display font-black text-4xl md:text-5xl text-foreground mb-4">
                        How the Mat Works 🔬
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        A revolutionary approach to energy generation — hidden beneath your feet, activated by every step.
                    </p>
                </div>

                {/* Main content grid */}
                <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
                    {/* Image */}
                    <div className="relative group">
                        <div className="absolute -inset-2 rounded-3xl bg-sage/15 blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="relative rounded-3xl overflow-hidden border-2 border-sage/20 group-hover:border-sage/50 transition-all duration-300 shadow-soft-lg">
                            <img
                                src="/assets/generated/mat-illustration.dim_800x500.png"
                                alt="Current Steps energy-generating mat illustration"
                                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            {/* Overlay label */}
                            <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 bg-cream/90 backdrop-blur-sm rounded-2xl px-4 py-3 border border-sage/20">
                                <div className="w-2.5 h-2.5 rounded-full bg-sage animate-pulse flex-shrink-0" />
                                <span className="text-sm text-foreground font-semibold">
                                    Prototype Mat — Active Energy Generation 🌿
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Text content */}
                    <div className="space-y-6">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-pill bg-sage/10 border-2 border-sage/30 text-sage text-xs font-bold uppercase tracking-wider">
                            <Leaf className="w-3 h-3 animate-sparkle" fill="currentColor" />
                            Step → Electricity
                        </div>
                        <h3 className="font-display font-black text-3xl text-foreground leading-tight">
                            Turning Footsteps Into
                            <span className="text-sage"> Clean Energy</span> 🌱
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                            The Current Steps mat uses an array of piezoelectric discs embedded beneath a durable surface layer.
                            When pressure is applied — from walking, standing, or any foot traffic — the discs flex and generate
                            a small electrical charge. Multiply that by thousands of daily steps, and you have a meaningful,
                            continuous source of renewable energy.
                        </p>
                        <p className="text-muted-foreground leading-relaxed">
                            The mat is designed to be unobtrusive and durable, fitting seamlessly into existing environments
                            while silently harvesting energy that would otherwise be wasted.
                        </p>

                        {/* Use cases */}
                        <div className="flex flex-wrap gap-2 pt-2">
                            {['🏫 Schools', '🏢 Offices', '🏋️ Gyms', '🌆 Public Spaces', '🔬 STEM Labs'].map((tag) => (
                                <span
                                    key={tag}
                                    className="px-4 py-1.5 rounded-pill text-xs font-bold bg-cream border-2 border-sage/20 text-sage hover:bg-sage/10 hover:border-sage/50 transition-all duration-200 hover:scale-105 cursor-default"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Feature cards */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature) => {
                        const Icon = feature.icon;
                        return (
                            <div
                                key={feature.title}
                                className="group p-6 rounded-3xl bg-surface border-2 border-border hover:border-sage/50 transition-all duration-300 hover:shadow-card-fun hover:-translate-y-2 hover:scale-[1.02] cursor-default"
                            >
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="w-11 h-11 rounded-2xl bg-sage/10 border-2 border-sage/20 flex items-center justify-center group-hover:bg-sage/20 group-hover:border-sage/50 transition-all duration-300 group-hover:animate-wiggle">
                                        <Icon className="w-5 h-5 text-sage" />
                                    </div>
                                    <span className="text-2xl group-hover:animate-bounce-pop">{feature.emoji}</span>
                                </div>
                                <h4 className="font-display font-bold text-foreground mb-2">{feature.title}</h4>
                                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Wavy bottom divider */}
            <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
                <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full" preserveAspectRatio="none">
                    <path d="M0,30 C360,60 720,0 1080,30 C1260,45 1380,20 1440,30 L1440,60 L0,60 Z" fill="oklch(0.97 0.015 90)" />
                </svg>
            </div>
        </section>
    );
}
