// components/cosmic-background.tsx - Simpler Version
"use client";

import { useEffect, useState } from "react";

const CosmicBackground = () => {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setIsMounted(true);
    }, []);

    if (!isMounted) {
        return (
            <div className="fixed inset-0 z-0 overflow-hidden cosmic-bg">
                {/* Minimal static version for SSR */}
                <div
                    className="absolute inset-0 opacity-5"
                    style={{
                        backgroundImage: `linear-gradient(rgba(108, 99, 255, 0.3) 1px, transparent 1px),
                               linear-gradient(90deg, rgba(108, 99, 255, 0.3) 1px, transparent 1px)`,
                        backgroundSize: "50px 50px",
                    }}
                />
            </div>
        );
    }

    return (
        <div className="fixed inset-0 z-0 overflow-hidden cosmic-bg">
            {/* Static elements that don't use random values */}
            <div
                className="absolute inset-0 opacity-5"
                style={{
                    backgroundImage: `linear-gradient(rgba(108, 99, 255, 0.3) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(108, 99, 255, 0.3) 1px, transparent 1px)`,
                    backgroundSize: "50px 50px",
                }}
            />

            {/* Nebula Effects - Fixed positions */}
            <div className="absolute rounded-full animate-float-slow"
                style={{
                    left: "20%",
                    top: "30%",
                    width: "300px",
                    height: "300px",
                    background: "rgba(108, 99, 255, 0.15)",
                    filter: "blur(80px)",
                }}
            />
            <div className="absolute rounded-full animate-float-slow"
                style={{
                    left: "70%",
                    top: "60%",
                    width: "300px",
                    height: "300px",
                    background: "rgba(54, 209, 220, 0.1)",
                    filter: "blur(80px)",
                    animationDelay: "1s",
                }}
            />
            <div className="absolute rounded-full animate-float-slow"
                style={{
                    left: "40%",
                    top: "80%",
                    width: "300px",
                    height: "300px",
                    background: "rgba(255, 107, 157, 0.08)",
                    filter: "blur(80px)",
                    animationDelay: "2s",
                }}
            />

            {/* Pre-defined particle positions */}
            {[
                { x: 20, y: 20, size: 60, delay: 0 },
                { x: 80, y: 40, size: 100, delay: 0.5 },
                { x: 40, y: 60, size: 80, delay: 1 },
                { x: 60, y: 80, size: 120, delay: 1.5 },
                { x: 10, y: 90, size: 90, delay: 2 },
                { x: 90, y: 10, size: 70, delay: 2.5 },
                { x: 30, y: 30, size: 110, delay: 3 },
                { x: 70, y: 70, size: 85, delay: 3.5 },
            ].map((particle, i) => (
                <div
                    key={`particle-${i}`}
                    className="absolute rounded-full bg-gradient-to-r from-cosmic-primary/20 to-cosmic-secondary/20 animate-float-fast"
                    style={{
                        left: `${particle.x}%`,
                        top: `${particle.y}%`,
                        width: `${particle.size}px`,
                        height: `${particle.size}px`,
                        filter: "blur(40px)",
                        animationDelay: `${particle.delay}s`,
                    }}
                />
            ))}
        </div>
    );
};

export default CosmicBackground;