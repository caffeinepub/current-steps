import { useRef, useState, useEffect, useCallback } from 'react';
import { Eraser, Paintbrush, Trash2, Sprout } from 'lucide-react';

// Pastel color palette for drawing
const PALETTE = [
    { color: '#c8e6c9', label: 'Sage' },
    { color: '#a5d6a7', label: 'Moss' },
    { color: '#f8bbd0', label: 'Petal Pink' },
    { color: '#f48fb1', label: 'Rose' },
    { color: '#e1bee7', label: 'Lavender' },
    { color: '#ce93d8', label: 'Lilac' },
    { color: '#ffccbc', label: 'Terracotta' },
    { color: '#ffab91', label: 'Peach' },
    { color: '#fff9c4', label: 'Butter' },
    { color: '#ffe082', label: 'Honey' },
    { color: '#b2dfdb', label: 'Mint' },
    { color: '#80cbc4', label: 'Teal' },
    { color: '#d7ccc8', label: 'Pebble' },
    { color: '#8d6e63', label: 'Bark' },
    { color: '#ffffff', label: 'White' },
];

const BRUSH_SIZES = [
    { size: 4, label: 'S' },
    { size: 10, label: 'M' },
    { size: 20, label: 'L' },
];

// A pre-planted example flower as a simple SVG data URL
const EXAMPLE_FLOWER_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
  <circle cx="60" cy="60" r="12" fill="#ffe082"/>
  <ellipse cx="60" cy="35" rx="10" ry="16" fill="#f48fb1" opacity="0.9"/>
  <ellipse cx="60" cy="85" rx="10" ry="16" fill="#f48fb1" opacity="0.9"/>
  <ellipse cx="35" cy="60" rx="16" ry="10" fill="#f48fb1" opacity="0.9"/>
  <ellipse cx="85" cy="60" rx="16" ry="10" fill="#f48fb1" opacity="0.9"/>
  <ellipse cx="42" cy="42" rx="10" ry="16" fill="#ce93d8" opacity="0.8" transform="rotate(45 42 42)"/>
  <ellipse cx="78" cy="42" rx="10" ry="16" fill="#ce93d8" opacity="0.8" transform="rotate(-45 78 42)"/>
  <ellipse cx="42" cy="78" rx="10" ry="16" fill="#ce93d8" opacity="0.8" transform="rotate(-45 42 78)"/>
  <ellipse cx="78" cy="78" rx="10" ry="16" fill="#ce93d8" opacity="0.8" transform="rotate(45 78 78)"/>
  <circle cx="60" cy="60" r="12" fill="#ffe082"/>
  <circle cx="60" cy="60" r="6" fill="#ffab91"/>
</svg>`;

const EXAMPLE_FLOWER_URL = `data:image/svg+xml;base64,${btoa(EXAMPLE_FLOWER_SVG)}`;

interface PlantedFlower {
    id: number;
    dataUrl: string;
    plantedAt: Date;
    label: string;
}

const FLOWER_LABELS = [
    'A little bloom 🌸', 'Garden friend 🌼', 'Sunshine petal 🌻',
    'Sweet blossom 🌷', 'Wild flower 🌺', 'Tiny garden gem 💐',
    'Meadow friend 🌸', 'Petal power 🌼', 'Bloom with love 🌷',
];

export default function VirtualGardenSection() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isDrawing, setIsDrawing] = useState(false);
    const [color, setColor] = useState(PALETTE[2].color);
    const [brushSize, setBrushSize] = useState(BRUSH_SIZES[1].size);
    const [isEraser, setIsEraser] = useState(false);
    const [plantedFlowers, setPlantedFlowers] = useState<PlantedFlower[]>([
        {
            id: 0,
            dataUrl: EXAMPLE_FLOWER_URL,
            plantedAt: new Date(),
            label: 'First bloom 🌸',
        },
    ]);
    const [justPlanted, setJustPlanted] = useState(false);
    const lastPos = useRef<{ x: number; y: number } | null>(null);

    // Initialize canvas with white background
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.fillStyle = '#fffdf7';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }, []);

    const getPos = (e: React.MouseEvent | React.TouchEvent, canvas: HTMLCanvasElement) => {
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        if ('touches' in e) {
            const touch = e.touches[0];
            return {
                x: (touch.clientX - rect.left) * scaleX,
                y: (touch.clientY - rect.top) * scaleY,
            };
        }
        return {
            x: (e.clientX - rect.left) * scaleX,
            y: (e.clientY - rect.top) * scaleY,
        };
    };

    const startDrawing = useCallback((e: React.MouseEvent | React.TouchEvent) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        e.preventDefault();
        setIsDrawing(true);
        const pos = getPos(e, canvas);
        lastPos.current = pos;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, (isEraser ? brushSize * 1.5 : brushSize) / 2, 0, Math.PI * 2);
        ctx.fillStyle = isEraser ? '#fffdf7' : color;
        ctx.fill();
    }, [color, brushSize, isEraser]);

    const draw = useCallback((e: React.MouseEvent | React.TouchEvent) => {
        if (!isDrawing) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        e.preventDefault();
        const ctx = canvas.getContext('2d');
        if (!ctx || !lastPos.current) return;

        const pos = getPos(e, canvas);
        const effectiveBrush = isEraser ? brushSize * 1.5 : brushSize;

        ctx.beginPath();
        ctx.moveTo(lastPos.current.x, lastPos.current.y);
        ctx.lineTo(pos.x, pos.y);
        ctx.strokeStyle = isEraser ? '#fffdf7' : color;
        ctx.lineWidth = effectiveBrush;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();

        lastPos.current = pos;
    }, [isDrawing, color, brushSize, isEraser]);

    const stopDrawing = useCallback(() => {
        setIsDrawing(false);
        lastPos.current = null;
    }, []);

    const clearCanvas = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.fillStyle = '#fffdf7';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    };

    const plantFlower = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const dataUrl = canvas.toDataURL('image/png');
        const label = FLOWER_LABELS[Math.floor(Math.random() * FLOWER_LABELS.length)];
        setPlantedFlowers((prev) => [
            ...prev,
            {
                id: Date.now(),
                dataUrl,
                plantedAt: new Date(),
                label,
            },
        ]);
        setJustPlanted(true);
        setTimeout(() => setJustPlanted(false), 2000);
        clearCanvas();
    };

    return (
        <section id="garden" className="section-alt py-24 md:py-32 relative overflow-hidden">
            {/* Decorative leaves */}
            <div className="absolute top-10 left-[5%] text-sage opacity-30 animate-sparkle-float pointer-events-none text-4xl">🌿</div>
            <div className="absolute top-20 right-[6%] text-petal opacity-35 animate-sparkle-float delay-300 pointer-events-none text-3xl">🌸</div>
            <div className="absolute bottom-16 left-[8%] text-terracotta opacity-25 animate-sparkle-float delay-500 pointer-events-none text-2xl">🌼</div>
            <div className="absolute bottom-24 right-[5%] text-lavender opacity-30 animate-sparkle-float delay-200 pointer-events-none text-3xl">🌷</div>

            <div className="max-w-5xl mx-auto px-6 relative z-10">
                {/* Section header */}
                <div className="text-center mb-12">
                    <span className="inline-flex items-center gap-2 text-sage text-sm font-bold uppercase tracking-widest mb-3">
                        <span className="animate-sparkle">🌱</span>
                        Interactive
                    </span>
                    <h2 className="font-display font-black text-4xl md:text-5xl text-foreground mb-4">
                        Our Little Garden 🌸
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
                        Draw your own flower and plant it in our virtual community garden! 
                        Use the tools below to create something beautiful, then press <strong className="text-sage">Plant It! 🌱</strong> to add it to our garden. 🎨
                    </p>
                </div>

                {/* Drawing area */}
                <div className="bg-surface rounded-3xl border-2 border-sage/25 shadow-soft-lg overflow-hidden mb-10">
                    {/* Toolbar */}
                    <div className="px-5 py-4 border-b border-sage/15 bg-cream/60 flex flex-wrap items-center gap-4">
                        {/* Color palette */}
                        <div className="flex items-center gap-1.5 flex-wrap">
                            {PALETTE.map((p) => (
                                <button
                                    key={p.color}
                                    title={p.label}
                                    onClick={() => { setColor(p.color); setIsEraser(false); }}
                                    className={`w-7 h-7 rounded-full border-2 transition-all duration-150 hover:scale-110 active:scale-95 ${
                                        color === p.color && !isEraser
                                            ? 'border-foreground scale-110 shadow-soft'
                                            : 'border-transparent hover:border-muted-foreground/40'
                                    }`}
                                    style={{ backgroundColor: p.color }}
                                    aria-label={p.label}
                                />
                            ))}
                        </div>

                        {/* Divider */}
                        <div className="w-px h-8 bg-sage/20 hidden sm:block" />

                        {/* Brush sizes */}
                        <div className="flex items-center gap-2">
                            {BRUSH_SIZES.map((b) => (
                                <button
                                    key={b.size}
                                    onClick={() => { setBrushSize(b.size); setIsEraser(false); }}
                                    title={`Brush size ${b.label}`}
                                    className={`w-9 h-9 rounded-xl font-bold text-xs transition-all duration-150 hover:scale-105 active:scale-95 border-2 ${
                                        brushSize === b.size && !isEraser
                                            ? 'bg-sage text-cream border-sage shadow-soft'
                                            : 'bg-cream border-sage/25 text-muted-foreground hover:border-sage/50'
                                    }`}
                                >
                                    {b.label}
                                </button>
                            ))}
                        </div>

                        {/* Divider */}
                        <div className="w-px h-8 bg-sage/20 hidden sm:block" />

                        {/* Tools */}
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setIsEraser(false)}
                                title="Brush"
                                className={`w-9 h-9 rounded-xl flex items-center justify-center border-2 transition-all duration-150 hover:scale-105 active:scale-95 ${
                                    !isEraser
                                        ? 'bg-sage text-cream border-sage shadow-soft'
                                        : 'bg-cream border-sage/25 text-muted-foreground hover:border-sage/50'
                                }`}
                            >
                                <Paintbrush className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => setIsEraser(true)}
                                title="Eraser"
                                className={`w-9 h-9 rounded-xl flex items-center justify-center border-2 transition-all duration-150 hover:scale-105 active:scale-95 ${
                                    isEraser
                                        ? 'bg-petal text-cream border-petal shadow-soft'
                                        : 'bg-cream border-sage/25 text-muted-foreground hover:border-sage/50'
                                }`}
                            >
                                <Eraser className="w-4 h-4" />
                            </button>
                            <button
                                onClick={clearCanvas}
                                title="Clear canvas"
                                className="w-9 h-9 rounded-xl flex items-center justify-center border-2 bg-cream border-terracotta/30 text-terracotta hover:bg-terracotta/10 hover:border-terracotta/60 transition-all duration-150 hover:scale-105 active:scale-95"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    {/* Canvas */}
                    <div className="relative flex items-center justify-center p-4 bg-cream/30">
                        <canvas
                            ref={canvasRef}
                            width={600}
                            height={400}
                            className="rounded-2xl border-2 border-sage/20 cursor-crosshair touch-none w-full max-w-[600px]"
                            style={{ background: '#fffdf7' }}
                            onMouseDown={startDrawing}
                            onMouseMove={draw}
                            onMouseUp={stopDrawing}
                            onMouseLeave={stopDrawing}
                            onTouchStart={startDrawing}
                            onTouchMove={draw}
                            onTouchEnd={stopDrawing}
                        />
                        {/* Hint overlay when canvas is empty */}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <p className="text-muted-foreground/30 font-display font-bold text-lg select-none">
                                Draw your flower here 🌸
                            </p>
                        </div>
                    </div>

                    {/* Plant button */}
                    <div className="px-5 py-4 border-t border-sage/15 bg-cream/60 flex items-center justify-between gap-4">
                        <p className="text-sm text-muted-foreground">
                            🎨 Draw a flower, then plant it in our community garden below!
                        </p>
                        <button
                            onClick={plantFlower}
                            className={`inline-flex items-center gap-2 px-6 py-3 rounded-pill font-bold text-sm transition-all duration-200 hover:scale-105 active:scale-95 ${
                                justPlanted
                                    ? 'bg-terracotta text-cream glow-sage'
                                    : 'bg-sage text-cream hover:bg-moss glow-sage-sm hover:glow-sage'
                            }`}
                        >
                            <Sprout className="w-4 h-4" />
                            {justPlanted ? 'Planted! 🎉' : 'Plant It! 🌱'}
                        </button>
                    </div>
                </div>

                {/* Community Garden Grid */}
                <div className="rounded-3xl border-2 border-sage/25 overflow-hidden shadow-soft-lg">
                    {/* Garden header */}
                    <div
                        className="relative px-6 py-5 border-b border-sage/15"
                        style={{
                            backgroundImage: "url('/assets/generated/garden-ground.dim_1200x300.png')",
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                        }}
                    >
                        <div className="absolute inset-0 bg-cream/80" />
                        <div className="relative z-10 flex items-center justify-between">
                            <div>
                                <h3 className="font-display font-black text-xl text-foreground flex items-center gap-2">
                                    🌻 Community Garden
                                </h3>
                                <p className="text-sm text-muted-foreground mt-0.5">
                                    {plantedFlowers.length} flower{plantedFlowers.length !== 1 ? 's' : ''} planted so far 🌱
                                </p>
                            </div>
                            <div className="flex gap-1 text-2xl animate-sparkle-float">
                                🌿🌸🍃
                            </div>
                        </div>
                    </div>

                    {/* Flowers grid */}
                    <div className="p-6 bg-cream/40">
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                            {plantedFlowers.map((flower) => (
                                <div
                                    key={flower.id}
                                    className="group flex flex-col items-center gap-2 p-3 rounded-2xl bg-surface border-2 border-sage/15 hover:border-sage/40 hover:shadow-soft transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03]"
                                >
                                    <div className="w-full aspect-square rounded-xl overflow-hidden border border-sage/10 bg-cream/60">
                                        <img
                                            src={flower.dataUrl}
                                            alt={flower.label}
                                            className="w-full h-full object-contain"
                                        />
                                    </div>
                                    <p className="text-xs text-center text-muted-foreground font-medium leading-tight">
                                        {flower.label}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Empty state (shouldn't show since we pre-populate) */}
                        {plantedFlowers.length === 0 && (
                            <div className="text-center py-12">
                                <p className="text-4xl mb-3">🌱</p>
                                <p className="text-muted-foreground font-medium">
                                    The garden is waiting for its first flower!
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Garden ground strip */}
                    <div className="h-8 bg-gradient-to-b from-sage/10 to-sage/20 border-t border-sage/15 flex items-center justify-center gap-3 text-lg">
                        🌱🌿🌱🍃🌱🌿🌱🍃🌱🌿🌱
                    </div>
                </div>
            </div>
        </section>
    );
}
