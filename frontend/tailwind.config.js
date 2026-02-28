import typography from '@tailwindcss/typography';
import containerQueries from '@tailwindcss/container-queries';
import animate from 'tailwindcss-animate';

/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ['class'],
    content: ['index.html', 'src/**/*.{js,ts,jsx,tsx,html,css}'],
    theme: {
        container: {
            center: true,
            padding: '2rem',
            screens: {
                '2xl': '1400px'
            }
        },
        extend: {
            fontFamily: {
                sans: ['Space Grotesk', 'system-ui', 'sans-serif'],
                display: ['Nunito', 'system-ui', 'sans-serif'],
                serif: ['Lora', 'Georgia', 'serif'],
            },
            colors: {
                border: 'oklch(var(--border) / <alpha-value>)',
                input: 'oklch(var(--input) / <alpha-value>)',
                ring: 'oklch(var(--ring) / <alpha-value>)',
                background: 'oklch(var(--background))',
                foreground: 'oklch(var(--foreground))',
                // Plant-vibes pastel palette
                sage: {
                    DEFAULT: 'oklch(0.58 0.10 140)',
                    light: 'oklch(0.75 0.08 140)',
                    pale: 'oklch(0.88 0.05 140)',
                    muted: 'oklch(0.58 0.10 140 / 0.15)',
                },
                moss: {
                    DEFAULT: 'oklch(0.48 0.10 130)',
                    light: 'oklch(0.65 0.10 130)',
                },
                cream: {
                    DEFAULT: 'oklch(0.97 0.015 90)',
                    warm: 'oklch(0.93 0.025 80)',
                    deep: 'oklch(0.88 0.03 80)',
                },
                petal: {
                    DEFAULT: 'oklch(0.82 0.08 15)',
                    deep: 'oklch(0.68 0.10 15)',
                    pale: 'oklch(0.92 0.04 15)',
                },
                lavender: {
                    DEFAULT: 'oklch(0.78 0.09 290)',
                    pale: 'oklch(0.90 0.05 290)',
                },
                terracotta: {
                    DEFAULT: 'oklch(0.68 0.10 35)',
                    pale: 'oklch(0.85 0.06 35)',
                },
                surface: {
                    DEFAULT: 'oklch(0.99 0.008 90)',
                    alt: 'oklch(0.95 0.018 90)',
                    raised: 'oklch(0.93 0.022 90)',
                    warm: 'oklch(0.96 0.020 80)',
                },
                primary: {
                    DEFAULT: 'oklch(var(--primary) / <alpha-value>)',
                    foreground: 'oklch(var(--primary-foreground))'
                },
                secondary: {
                    DEFAULT: 'oklch(var(--secondary) / <alpha-value>)',
                    foreground: 'oklch(var(--secondary-foreground))'
                },
                destructive: {
                    DEFAULT: 'oklch(var(--destructive) / <alpha-value>)',
                    foreground: 'oklch(var(--destructive-foreground))'
                },
                muted: {
                    DEFAULT: 'oklch(var(--muted) / <alpha-value>)',
                    foreground: 'oklch(var(--muted-foreground) / <alpha-value>)'
                },
                accent: {
                    DEFAULT: 'oklch(var(--accent) / <alpha-value>)',
                    foreground: 'oklch(var(--accent-foreground))'
                },
                popover: {
                    DEFAULT: 'oklch(var(--popover))',
                    foreground: 'oklch(var(--popover-foreground))'
                },
                card: {
                    DEFAULT: 'oklch(var(--card))',
                    foreground: 'oklch(var(--card-foreground))'
                },
                chart: {
                    1: 'oklch(var(--chart-1))',
                    2: 'oklch(var(--chart-2))',
                    3: 'oklch(var(--chart-3))',
                    4: 'oklch(var(--chart-4))',
                    5: 'oklch(var(--chart-5))'
                },
                sidebar: {
                    DEFAULT: 'oklch(var(--sidebar))',
                    foreground: 'oklch(var(--sidebar-foreground))',
                    primary: 'oklch(var(--sidebar-primary))',
                    'primary-foreground': 'oklch(var(--sidebar-primary-foreground))',
                    accent: 'oklch(var(--sidebar-accent))',
                    'accent-foreground': 'oklch(var(--sidebar-accent-foreground))',
                    border: 'oklch(var(--sidebar-border))',
                    ring: 'oklch(var(--sidebar-ring))'
                }
            },
            borderRadius: {
                lg: 'var(--radius)',
                md: 'calc(var(--radius) - 2px)',
                sm: 'calc(var(--radius) - 4px)',
                xl: '1.25rem',
                '2xl': '1.5rem',
                '3xl': '2rem',
                '4xl': '2.5rem',
                'pill': '9999px',
            },
            boxShadow: {
                xs: '0 1px 2px 0 rgba(0,0,0,0.04)',
                sage: '0 0 18px oklch(0.58 0.10 140 / 0.35), 0 0 36px oklch(0.58 0.10 140 / 0.15)',
                'sage-sm': '0 0 10px oklch(0.58 0.10 140 / 0.25)',
                'card-hover': '0 8px 32px oklch(0.28 0.04 130 / 0.12), 0 0 20px oklch(0.58 0.10 140 / 0.08)',
                'card-fun': '0 12px 40px oklch(0.58 0.10 140 / 0.18), 0 2px 8px oklch(0.28 0.04 130 / 0.08)',
                'soft': '0 4px 24px oklch(0.28 0.04 130 / 0.10)',
                'soft-lg': '0 8px 40px oklch(0.28 0.04 130 / 0.14)',
                'petal': '0 4px 20px oklch(0.82 0.08 15 / 0.25)',
            },
            keyframes: {
                'accordion-down': {
                    from: { height: '0' },
                    to: { height: 'var(--radix-accordion-content-height)' }
                },
                'accordion-up': {
                    from: { height: 'var(--radix-accordion-content-height)' },
                    to: { height: '0' }
                },
                wiggle: {
                    '0%, 100%': { transform: 'rotate(0deg)' },
                    '20%': { transform: 'rotate(-8deg)' },
                    '40%': { transform: 'rotate(8deg)' },
                    '60%': { transform: 'rotate(-5deg)' },
                    '80%': { transform: 'rotate(5deg)' },
                },
                'bounce-pop': {
                    '0%': { transform: 'scale(1)' },
                    '30%': { transform: 'scale(1.12)' },
                    '60%': { transform: 'scale(0.96)' },
                    '80%': { transform: 'scale(1.04)' },
                    '100%': { transform: 'scale(1)' },
                },
                'sparkle-spin': {
                    '0%, 100%': { transform: 'scale(1) rotate(0deg)', opacity: '1' },
                    '25%': { transform: 'scale(1.3) rotate(15deg)', opacity: '0.8' },
                    '50%': { transform: 'scale(0.9) rotate(-10deg)', opacity: '1' },
                    '75%': { transform: 'scale(1.2) rotate(5deg)', opacity: '0.9' },
                },
                'leaf-sway': {
                    '0%, 100%': { transform: 'rotate(-5deg) translateY(0px)' },
                    '33%': { transform: 'rotate(5deg) translateY(-8px)' },
                    '66%': { transform: 'rotate(-3deg) translateY(-4px)' },
                },
            },
            animation: {
                'accordion-down': 'accordion-down 0.2s ease-out',
                'accordion-up': 'accordion-up 0.2s ease-out',
                'wiggle': 'wiggle 0.4s ease-in-out',
                'bounce-pop': 'bounce-pop 0.4s ease-in-out',
                'sparkle': 'sparkle-spin 3s ease-in-out infinite',
                'leaf-sway': 'leaf-sway 5s ease-in-out infinite',
            }
        }
    },
    plugins: [typography, containerQueries, animate]
};
