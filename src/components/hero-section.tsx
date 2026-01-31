// components/hero-section.tsx
"use client";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import profile from '@/assets/profile.jpg'
import {
    ChevronDown,
    Github,
    Linkedin,
    Download,
    Sparkles,
    Database,
    Server,
    Monitor,
    Cpu,
    Layers,
    Terminal,
    Code2,
    GitBranch,
    FileCode,
    Network,
    Box,
    Zap,
    Globe,
    Smartphone
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import Image from "next/image";

// ================== MOBILE UI COMPONENT ==================

interface MobileHeroProps {
    scrollToSection: (section: string) => void;
    isMobile: boolean;
}

const MobileHero = ({ scrollToSection, isMobile }: MobileHeroProps) => (
    <div className="md:hidden">
        <div className="container mx-auto px-4 relative z-10 pt-16 pb-20">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center my-8 md:my-0 md:mb-8"
            >
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring" }}
                    className="inline-flex items-center px-4 py-2 rounded-full glass-effect mb-6 border border-cosmic-primary/30"
                >
                    <Sparkles className="w-4 h-4 text-cosmic-accent mr-2" />
                    <span className="text-sm font-medium">Full Stack Developer</span>
                    <Smartphone className="w-4 h-4 text-cosmic-primary ml-2" />
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-4xl font-heading font-bold mb-3"
                >
                    <span className="text-gradient-primary">Md Habibullah</span>
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-lg font-semibold mb-4 h-12"
                >
                    <TypeAnimation
                        sequence={[
                            "MERN Stack",
                            2000,
                            "PREN Stack",
                            2000,
                            "Next.js Expert",
                            2000,
                            "Full Stack Dev",
                            2000,
                        ]}
                        wrapper="span"
                        speed={50}
                        repeat={Infinity}
                        className="text-gradient-accent"
                    />
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-base text-cosmic-text-secondary mb-6 px-4"
                >
                    Crafting digital experiences with <span className="text-cosmic-primary font-semibold">3+ years</span> of expertise.
                    Passionate about clean code and modern architecture.
                </motion.p>
            </motion.div>

            {/* Mobile Avatar Orb */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative mx-auto mb-10"
            >
                <div className="relative w-64 h-64 mx-auto">
                    {/* Outer Ring */}
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0 rounded-full border-2 border-dashed border-cosmic-primary/30"
                    />

                    {/* Avatar Center with Image */}
                    <div className="absolute inset-12 rounded-full overflow-hidden glass-effect shadow-cosmic border-2 border-cosmic-primary/30">
                        <div className="w-full h-full bg-gradient-to-br from-cosmic-primary/20 via-cosmic-dark/50 to-cosmic-secondary/20">
                            <div className="relative w-full h-full">
                                <Image
                                    src={profile}
                                    alt="Md Habibullah Avatar"
                                    fill
                                    className="object-cover rounded-full p-1"
                                    priority
                                    unoptimized
                                />
                            </div>
                        </div>
                    </div>

                    {/* Floating Tech Badges - Mobile Optimized */}
                    {[
                        { icon: <Monitor className="w-3 h-3" />, text: "React", color: "text-cosmic-primary", top: "top-2", left: "left-1/2" },
                        { icon: <Layers className="w-3 h-3" />, text: "Next.js", color: "text-cosmic-accent", top: "top-8", right: "right-8" },
                        { icon: <Server className="w-3 h-3" />, text: "Node.js", color: "text-cosmic-secondary", bottom: "bottom-8", right: "right-8" },
                        { icon: <Terminal className="w-3 h-3" />, text: "Express", color: "text-cosmic-primary", bottom: "bottom-2", left: "left-1/2" },
                        { icon: <Database className="w-3 h-3" />, text: "MongoDB", color: "text-cosmic-accent", bottom: "bottom-8", left: "left-8" },
                        { icon: <Cpu className="w-3 h-3" />, text: "PostgreSQL", color: "text-cosmic-secondary", top: "top-8", left: "left-8" },
                    ].map((tech, index) => (
                        <motion.div
                            key={tech.text}
                            animate={{
                                rotate: 360,
                                scale: [1, 1.05, 1]
                            }}
                            transition={{
                                rotate: { duration: 20, repeat: Infinity, ease: "linear", delay: index * 3 },
                                scale: { duration: 2, repeat: Infinity, delay: index * 0.5 }
                            }}
                            className={`absolute ${tech.top} ${tech.left || tech.right} ${tech.left ? '-translate-x-1/2' : tech.right ? 'translate-x-1/2' : ''} ${tech.top?.includes('top') ? '-translate-y-1/2' : tech.bottom ? 'translate-y-1/2' : ''}`}
                        >
                            <div className={`px-3 py-1.5 rounded-full glass-effect shadow-cosmic flex items-center gap-1.5 ${tech.color}`}>
                                {tech.icon}
                                <span className="text-xs font-semibold">{tech.text}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* Mobile Stats */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="grid grid-cols-3 gap-3 mb-8 px-4"
            >
                <div className="text-center p-3 rounded-xl glass-effect border border-white/10">
                    <div className="text-xl font-bold text-cosmic-primary">3+</div>
                    <div className="text-xs text-cosmic-text-secondary">Years Exp</div>
                </div>
                <div className="text-center p-3 rounded-xl glass-effect border border-white/10">
                    <div className="text-xl font-bold text-cosmic-secondary">30+</div>
                    <div className="text-xs text-cosmic-text-secondary">Projects</div>
                </div>
                <div className="text-center p-3 rounded-xl glass-effect border border-white/10">
                    <div className="text-xl font-bold text-cosmic-accent">8+</div>
                    <div className="text-xs text-cosmic-text-secondary">Stacks</div>
                </div>
            </motion.div>

            {/* Mobile CTA Buttons */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="flex flex-col gap-3 px-4 mb-8"
            >
                <Button
                    onClick={() => scrollToSection("#projects")}
                    className="py-4 rounded-xl bg-gradient-to-r from-cosmic-primary to-cosmic-secondary text-white hover:shadow-cosmic-lg transition-all"
                >
                    <Sparkles className="w-5 h-5 mr-2" />
                    View My Work
                </Button>

                <Button
                    onClick={() =>
                        window.open(
                            "https://drive.google.com/drive/folders/1ezJXxForS5uVP1Q1SL21gVl3VYFXmJ5X",
                            "_blank"
                        )
                    }
                    variant="outline"
                    className="py-4 rounded-xl border-cosmic-primary/30 hover:bg-cosmic-primary/10"
                >
                    <Download className="w-5 h-5 mr-2" />
                    Download Resume
                </Button>
            </motion.div>

            {/* Mobile Social Links */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="flex justify-center space-x-6 px-4 mb-6"
            >
                <motion.a
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    href="https://github.com/Md-Habibullah"
                    target="_blank"
                    className="w-12 h-12 rounded-full glass-effect flex items-center justify-center hover:bg-cosmic-primary/20"
                >
                    <Github className="w-5 h-5" />
                </motion.a>
                <motion.a
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    href="https://www.linkedin.com/in/md-habibullah1"
                    target="_blank"
                    className="w-12 h-12 rounded-full glass-effect flex items-center justify-center hover:bg-cosmic-primary/20"
                >
                    <Linkedin className="w-5 h-5" />
                </motion.a>
                <motion.a
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    href="https://github.com/Md-Habibullah"
                    target="_blank"
                    className="w-12 h-12 rounded-full glass-effect flex items-center justify-center hover:bg-cosmic-primary/20"
                >
                    <Globe className="w-5 h-5" />
                </motion.a>
            </motion.div>

            {/* Mobile Tech Stack */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="px-4"
            >
                <h3 className="text-center text-lg font-semibold mb-4 text-gradient-primary">Tech Stack</h3>
                <div className="grid grid-cols-4 gap-3">
                    {[
                        { icon: <Code2 className="w-4 h-4" />, label: "TS", color: "bg-blue-500/20" },
                        { icon: <Monitor className="w-4 h-4" />, label: "React", color: "bg-cyan-500/20" },
                        { icon: <Zap className="w-4 h-4" />, label: "Next", color: "bg-gray-800/20" },
                        { icon: <Server className="w-4 h-4" />, label: "Node", color: "bg-green-500/20" },
                        { icon: <Database className="w-4 h-4" />, label: "Mongo", color: "bg-green-500/20" },
                        { icon: <Terminal className="w-4 h-4" />, label: "Express", color: "bg-gray-700/20" },
                        { icon: <FileCode className="w-4 h-4" />, label: "Prisma", color: "bg-gray-900/20" },
                        { icon: <GitBranch className="w-4 h-4" />, label: "Redux", color: "bg-purple-500/20" },
                    ].map((tech, index) => (
                        <motion.div
                            key={tech.label}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.9 + index * 0.1 }}
                            className="flex flex-col items-center p-3 rounded-xl glass-effect hover:bg-white/5 transition-colors"
                        >
                            <div className={`p-2 rounded-lg ${tech.color} mb-1`}>
                                {tech.icon}
                            </div>
                            <span className="text-xs font-medium">{tech.label}</span>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </div>
    </div>
);

// ================== DESKTOP UI COMPONENT ==================

interface DesktopHeroProps {
    scrollToSection: (section: string) => void;
}

const DesktopHero = ({ scrollToSection }: DesktopHeroProps) => (
    <div className="hidden md:block">
        <div className="container mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Left Column - Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center lg:text-left"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="inline-flex items-center px-4 py-2 rounded-full glass-effect mb-6"
                    >
                        <Sparkles className="w-4 h-4 text-cosmic-accent mr-2" />
                        <span className="text-sm font-medium">Full Stack Developer</span>
                    </motion.div>

                    <h1 className="text-5xl md:text-7xl font-heading font-bold mb-4">
                        <span className="text-gradient-primary">Md Habibullah</span>
                    </h1>

                    <div className="text-2xl md:text-3xl font-semibold mb-6 h-20">
                        <TypeAnimation
                            sequence={[
                                "MERN Stack Specialist",
                                2000,
                                "PREN Stack Specialist",
                                2000,
                                "Next.js Expert",
                                2000,
                                "Full Stack Architect",
                                2000,
                                "Backend Developer",
                                2000,
                                "Frontend Wizard",
                                2000,
                            ]}
                            wrapper="span"
                            speed={50}
                            repeat={Infinity}
                            className="text-gradient-accent"
                        />
                    </div>

                    <p className="text-xl text-cosmic-text-secondary mb-8 max-w-2xl">
                        Crafting digital experiences with <span className="text-cosmic-primary font-semibold">3+ years</span> of expertise in building scalable web applications.
                        Passionate about clean code, modern architecture, and cutting-edge technologies.
                    </p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                    >
                        <Button
                            onClick={() => scrollToSection("#projects")}
                            className="px-8 py-6 rounded-full bg-gradient-to-r from-cosmic-primary to-cosmic-secondary text-white hover:shadow-cosmic-lg transition-all duration-300"
                            size="lg"
                        >
                            <Sparkles className="w-5 h-5 mr-2" />
                            View My Work
                        </Button>

                        <Button
                            onClick={() =>
                                window.open(
                                    "https://drive.google.com/drive/folders/1ezJXxForS5uVP1Q1SL21gVl3VYFXmJ5X",
                                    "_blank"
                                )
                            }
                            variant="outline"
                            className="px-8 py-6 rounded-full border-cosmic-primary/30 hover:bg-cosmic-primary/10 hover:border-cosmic-primary transition-all duration-300"
                            size="lg"
                        >
                            <Download className="w-5 h-5 mr-2" />
                            Download resume
                        </Button>
                    </motion.div>

                    {/* Social Links */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="flex items-center justify-center lg:justify-start space-x-4 mt-8"
                    >
                        <motion.a
                            whileHover={{ scale: 1.1, y: -5 }}
                            whileTap={{ scale: 0.95 }}
                            href="https://github.com/Md-Habibullah"
                            target="_blank"
                            className="w-12 h-12 rounded-full glass-effect flex items-center justify-center hover:bg-cosmic-primary/20 transition-all duration-300"
                        >
                            <Github className="w-5 h-5" />
                        </motion.a>
                        <motion.a
                            whileHover={{ scale: 1.1, y: -5 }}
                            whileTap={{ scale: 0.95 }}
                            href="https://www.linkedin.com/in/md-habibullah1"
                            target="_blank"
                            className="w-12 h-12 rounded-full glass-effect flex items-center justify-center hover:bg-cosmic-primary/20 transition-all duration-300"
                        >
                            <Linkedin className="w-5 h-5" />
                        </motion.a>
                    </motion.div>
                </motion.div>

                {/* Right Column - Enhanced Avatar/Visual with Tech Stack */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative flex justify-center"
                >
                    <div className="relative w-80 h-80 md:w-[28rem] md:h-[28rem]">
                        {/* Outer Orbital Rings */}
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-0 rounded-full border border-dashed border-cosmic-primary/20"
                        />

                        <motion.div
                            animate={{ rotate: -360 }}
                            transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-6 rounded-full border border-dashed border-cosmic-secondary/20"
                        />

                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-12 rounded-full border border-dashed border-cosmic-accent/20"
                        />

                        {/* Avatar Image at Center */}
                        <div className="absolute inset-20 rounded-full overflow-hidden glass-effect shadow-cosmic-lg border-4 border-cosmic-primary/30">
                            <div className="w-full h-full bg-gradient-to-br from-cosmic-primary/20 via-cosmic-dark/50 to-cosmic-secondary/20">
                                <div className="relative w-full h-full">
                                    <Image
                                        src={profile}
                                        alt="Md Habibullah Avatar"
                                        fill
                                        className="object-cover rounded-full p-2"
                                        priority
                                        unoptimized
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Orbiting Technology Badges - Client Side */}
                        <motion.div
                            animate={{
                                rotate: 360,
                                scale: [1, 1.1, 1]
                            }}
                            transition={{
                                rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                                scale: { duration: 3, repeat: Infinity }
                            }}
                            className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2"
                        >
                            <div className="px-4 py-2 rounded-full glass-effect shadow-cosmic flex items-center gap-2">
                                <Monitor className="w-4 h-4 text-cosmic-primary" />
                                <span className="text-sm font-semibold text-cosmic-primary">React</span>
                            </div>
                        </motion.div>

                        <motion.div
                            animate={{
                                rotate: 360,
                                scale: [1, 1.1, 1]
                            }}
                            transition={{
                                rotate: { duration: 20, repeat: Infinity, ease: "linear", delay: 2.5 },
                                scale: { duration: 3, repeat: Infinity, delay: 1 }
                            }}
                            className="absolute top-1/4 right-0 -translate-y-1/2 translate-x-1/2"
                        >
                            <div className="px-4 py-2 rounded-full glass-effect shadow-cosmic flex items-center gap-2">
                                <Layers className="w-4 h-4 text-cosmic-accent" />
                                <span className="text-sm font-semibold text-cosmic-accent">Next.js</span>
                            </div>
                        </motion.div>

                        {/* Server Side Technologies */}
                        <motion.div
                            animate={{
                                rotate: 360,
                                scale: [1, 1.1, 1]
                            }}
                            transition={{
                                rotate: { duration: 20, repeat: Infinity, ease: "linear", delay: 5 },
                                scale: { duration: 3, repeat: Infinity, delay: 2 }
                            }}
                            className="absolute bottom-1/4 right-0 -translate-y-1/2 translate-x-1/2"
                        >
                            <div className="px-4 py-2 rounded-full glass-effect shadow-cosmic flex items-center gap-2">
                                <Server className="w-4 h-4 text-cosmic-secondary" />
                                <span className="text-sm font-semibold text-cosmic-secondary">Node.js</span>
                            </div>
                        </motion.div>

                        <motion.div
                            animate={{
                                rotate: 360,
                                scale: [1, 1.1, 1]
                            }}
                            transition={{
                                rotate: { duration: 20, repeat: Infinity, ease: "linear", delay: 7.5 },
                                scale: { duration: 3, repeat: Infinity, delay: 3 }
                            }}
                            className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2"
                        >
                            <div className="px-4 py-2 rounded-full glass-effect shadow-cosmic flex items-center gap-2">
                                <Terminal className="w-4 h-4 text-cosmic-primary" />
                                <span className="text-sm font-semibold text-cosmic-primary">Express</span>
                            </div>
                        </motion.div>

                        {/* Database Technologies */}
                        <motion.div
                            animate={{
                                rotate: 360,
                                scale: [1, 1.1, 1]
                            }}
                            transition={{
                                rotate: { duration: 20, repeat: Infinity, ease: "linear", delay: 10 },
                                scale: { duration: 3, repeat: Infinity, delay: 4 }
                            }}
                            className="absolute bottom-1/4 left-0 -translate-y-1/2 -translate-x-1/2"
                        >
                            <div className="px-4 py-2 rounded-full glass-effect shadow-cosmic flex items-center gap-2">
                                <Database className="w-4 h-4 text-cosmic-accent" />
                                <span className="text-sm font-semibold text-cosmic-accent">MongoDB</span>
                            </div>
                        </motion.div>

                        <motion.div
                            animate={{
                                rotate: 360,
                                scale: [1, 1.1, 1]
                            }}
                            transition={{
                                rotate: { duration: 20, repeat: Infinity, ease: "linear", delay: 12.5 },
                                scale: { duration: 3, repeat: Infinity, delay: 5 }
                            }}
                            className="absolute top-1/4 left-0 -translate-y-1/2 -translate-x-1/2"
                        >
                            <div className="px-4 py-2 rounded-full glass-effect shadow-cosmic flex items-center gap-2">
                                <Cpu className="w-4 h-4 text-cosmic-secondary" />
                                <span className="text-sm font-semibold text-cosmic-secondary">PostgreSQL</span>
                            </div>
                        </motion.div>

                        {/* Additional Tech Badges */}
                        <motion.div
                            animate={{
                                x: [0, 10, 0, -10, 0],
                                y: [0, -10, 0, 10, 0]
                            }}
                            transition={{ duration: 8, repeat: Infinity }}
                            className="absolute -top-6 left-8 px-3 py-1.5 rounded-full glass-effect shadow-cosmic flex items-center gap-1.5"
                        >
                            <Code2 className="w-3.5 h-3.5 text-cosmic-primary" />
                            <span className="text-xs font-semibold text-cosmic-primary">TypeScript</span>
                        </motion.div>

                        <motion.div
                            animate={{
                                x: [0, -10, 0, 10, 0],
                                y: [0, 10, 0, -10, 0]
                            }}
                            transition={{ duration: 7, repeat: Infinity, delay: 1 }}
                            className="absolute -bottom-6 right-8 px-3 py-1.5 rounded-full glass-effect shadow-cosmic flex items-center gap-1.5"
                        >
                            <GitBranch className="w-3.5 h-3.5 text-cosmic-secondary" />
                            <span className="text-xs font-semibold text-cosmic-secondary">Redux</span>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </div>
    </div>
);

// ================== MAIN COMPONENT ==================

const HeroSection = () => {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);

        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const scrollToSection = (section: string) => {
        document.querySelector(section)?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section
            id="home"
            className="min-h-screen relative flex items-center justify-center overflow-hidden"
        >
            {/* Animated Background Elements */}
            <div className="absolute inset-0">
                {/* Floating Orbs - Responsive */}
                <motion.div
                    animate={{ y: [0, -20, 0] }}
                    transition={{ duration: 6, repeat: Infinity }}
                    className={`absolute ${isMobile ? 'top-1/4 left-1/4 w-48 h-48' : 'top-1/4 left-1/4 w-64 h-64'} rounded-full bg-gradient-to-r from-cosmic-primary/10 to-cosmic-secondary/10 blur-3xl`}
                />
                <motion.div
                    animate={{ y: [0, 20, 0] }}
                    transition={{ duration: 8, repeat: Infinity, delay: 1 }}
                    className={`absolute ${isMobile ? 'bottom-1/4 right-1/4 w-64 h-64' : 'bottom-1/4 right-1/4 w-96 h-96'} rounded-full bg-gradient-to-r from-cosmic-accent/5 to-cosmic-primary/5 blur-3xl`}
                />
            </div>

            {/* Responsive Layout */}
            <MobileHero
                scrollToSection={scrollToSection}
                isMobile={isMobile}
            />
            <DesktopHero
                scrollToSection={scrollToSection}
            />

            {/* Scroll Indicator */}
            <motion.button
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                onClick={() => scrollToSection("#about")}
                className="absolute bottom-8 left-1/2 transform -translate-x-1/2 p-2 rounded-full glass-effect z-20"
            >
                <ChevronDown className="w-6 h-6 text-cosmic-primary" />
            </motion.button>
        </section>
    );
};

export default HeroSection;