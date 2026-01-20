export default function Loading() {
    const starPositions = Array.from({ length: 20 }, (_, i) => ({
        left: (i * 15) % 100,
        top: (i * 7) % 100,
        size: 1 + (i % 3),
    }));

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-cosmic-darker via-cosmic-dark to-cosmic-darker">
            {/* Simple Animated Stars */}
            <div className="absolute inset-0">
                {starPositions.map((star, i) => (
                    <div
                        key={i}
                        className="absolute rounded-full bg-white"
                        style={{
                            left: `${star.left}%`,
                            top: `${star.top}%`,
                            width: `${star.size}px`,
                            height: `${star.size}px`,
                            animation: `pulse ${2 + (i % 3)}s ease-in-out infinite`,
                            animationDelay: `${(i * 0.3) % 2}s`,
                        }}
                    />
                ))}
            </div>

            {/* Simple Loading Content */}
            <div className="relative z-10 flex flex-col items-center justify-center">
                {/* Animated Orb */}
                <div className="relative mb-8">
                    <div className="w-32 h-32 rounded-full bg-gradient-to-r from-cosmic-primary/20 to-cosmic-secondary/20 flex items-center justify-center animate-pulse">
                        <div className="text-4xl">🚀</div>
                    </div>
                </div>

                {/* Loading Text */}
                <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center">
                    <span className="text-gradient-primary">Md Habibullah</span>
                </h1>

                <div className="inline-flex items-center px-4 py-2 rounded-full glass-effect mb-6">
                    <span className="text-sm font-medium">Full Stack Developer</span>
                </div>

                <p className="text-lg text-cosmic-text-secondary mb-8 text-center max-w-md">
                    Loading cosmic portfolio...
                </p>

                {/* Simple Progress Bar */}
                <div className="w-64 h-2 rounded-full bg-white/10 overflow-hidden">
                    <div
                        className="h-full bg-gradient-to-r from-cosmic-primary to-cosmic-secondary rounded-full animate-pulse"
                        style={{ width: '70%' }}
                    />
                </div>
            </div>
        </div>
    );
}