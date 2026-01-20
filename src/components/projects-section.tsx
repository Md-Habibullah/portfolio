// components/projects-section.tsx
"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Star, Database, Globe, Code2, Shield, Lock, Users, Package, MapPin, Eye, Cpu, Zap, Server, Network, Clock, Layers, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const ProjectsSection = () => {
    const [hoveredProject, setHoveredProject] = useState<string | null>(null);

    const projects = [
        {
            id: "guide",
            title: "LocalEyes",
            subtitle: "Tourist Guide Discovery Platform",
            description: "A sophisticated platform connecting tourists with local guides, featuring intelligent matching, secure booking, and community-driven reviews.",
            tech: ["Next.js 15", "PostgreSQL", "Express", "Prisma", "TypeScript", "Passport.js", "OAuth2", "Redis", "Tailwind"],
            category: "Full Stack PREN",
            image: "🗺️",
            features: [
                "AI-Powered Guide Matching",
                "Secure Booking System",
                "Real-time Chat & Notifications",
                "Review & Rating System",
                "Multi-language Support"
            ],
            security: ["Passport.js Strategies", "OAuth2 Providers", "Session Management", "CSRF Protection", "Data Encryption"],
            github: "https://github.com/Md-Habibullah/local-eyes-client",
            live: "https://localeyesdb.vercel.app",
            primaryColor: "from-emerald-500 to-teal-500",
            accentColor: "bg-gradient-to-r from-emerald-500/20 to-teal-500/20",
            stats: [
                { label: "Database Models", value: "12+", icon: <Database className="w-3 h-3 sm:w-4 sm:h-4" /> },
                { label: "Auth Providers", value: "4+", icon: <Lock className="w-3 h-3 sm:w-4 sm:h-4" /> },
                { label: "API Routes", value: "30+", icon: <Network className="w-3 h-3 sm:w-4 sm:h-4" /> },
                { label: "User Types", value: "2", icon: <Users className="w-3 h-3 sm:w-4 sm:h-4" /> }
            ]
        },
        {
            id: "parcel",
            title: "MamaParcel",
            subtitle: "Intelligent Parcel Management System",
            description: "A comprehensive logistics platform with advanced security, real-time tracking, and multi-vendor management system for parcel delivery services.",
            tech: ["Express.js", "MongoDB", "React", "Redux Toolkit", "Mongoose", "Passport.js", "JWT", "OAuth2", "Socket.io"],
            category: "Full Stack MERN",
            image: "📦",
            features: [
                "Multi-role Authentication (Admin/Vendor/Customer)",
                "Real-time Parcel Tracking",
                "Payment Integration",
                "Advanced Analytics Dashboard",
                "Secure API Architecture"
            ],
            security: ["JWT + Refresh Tokens", "OAuth2 Integration", "Role-based Access Control", "Rate Limiting", "Input Validation"],
            github: "https://github.com/Md-Habibullah/mama-parcel-client-b5a5",
            live: "https://mamaparcel.vercel.app",
            primaryColor: "from-orange-500 to-amber-500",
            accentColor: "bg-gradient-to-r from-orange-500/20 to-amber-500/20",
            stats: [
                { label: "Authentication Layers", value: "3", icon: <Shield className="w-3 h-3 sm:w-4 sm:h-4" /> },
                { label: "Database Collections", value: "8+", icon: <Database className="w-3 h-3 sm:w-4 sm:h-4" /> },
                { label: "API Endpoints", value: "25+", icon: <Server className="w-3 h-3 sm:w-4 sm:h-4" /> },
                { label: "User Roles", value: "3", icon: <Users className="w-3 h-3 sm:w-4 sm:h-4" /> }
            ]
        }
    ];

    const architectureHighlights = [
        {
            title: "Secure Authentication",
            description: "Advanced JWT + Passport.js with OAuth2 integration",
            projects: ["Both Projects"],
            icon: <Shield className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
        },
        {
            title: "Role-Based Access",
            description: "Multi-level permission system with middleware protection",
            projects: ["Both Projects"],
            icon: <Lock className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
        },
        {
            title: "Database Architecture",
            description: "Optimized models with relations and indexing",
            projects: ["Both Projects"],
            icon: <Database className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
        },
        {
            title: "Real-time Features",
            description: "WebSocket integration for live updates",
            projects: ["MamaParcel"],
            icon: <Zap className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
        },
        {
            title: "Type Safety",
            description: "Full TypeScript implementation with Prisma",
            projects: ["LocalEyes"],
            icon: <Code2 className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
        },
        {
            title: "Scalable API",
            description: "RESTful architecture with rate limiting",
            projects: ["Both Projects"],
            icon: <Server className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
        }
    ];

    return (
        <section id="projects" className="py-12 sm:py-16 md:py-20 lg:py-32 relative overflow-hidden">
            {/* Animated Background - Responsive */}
            <div className="absolute inset-0">
                <div className="absolute top-0 left-1/4 w-40 h-40 sm:w-64 sm:h-64 md:w-[500px] md:h-[500px] lg:w-[600px] lg:h-[600px] rounded-full bg-gradient-to-r from-cosmic-primary/5 to-transparent blur-lg sm:blur-xl md:blur-2xl lg:blur-3xl animate-pulse-slow" />
                <div className="absolute bottom-0 right-1/4 w-32 h-32 sm:w-48 sm:h-48 md:w-[400px] md:h-[400px] lg:w-[500px] lg:h-[500px] rounded-full bg-gradient-to-r from-cosmic-accent/3 to-transparent blur-lg sm:blur-xl md:blur-2xl lg:blur-3xl animate-pulse-slow" style={{ animationDelay: "2s" }} />

                {/* Floating Tech Icons - Responsive */}
                <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 6, repeat: Infinity }}
                    className="absolute top-10 sm:top-20 left-4 sm:left-10 text-2xl sm:text-3xl md:text-4xl opacity-10 sm:opacity-20"
                >
                    <Package />
                </motion.div>
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 7, repeat: Infinity, delay: 1 }}
                    className="absolute bottom-10 sm:bottom-20 right-4 sm:right-10 text-2xl sm:text-3xl md:text-4xl opacity-10 sm:opacity-20"
                >
                    <MapPin />
                </motion.div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 relative z-10">
                {/* Updated Section Header - Responsive */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
                    className="text-center mb-8 sm:mb-12 md:mb-16 lg:mb-24"
                >
                    <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1, type: "spring" }}
                        className="inline-flex items-center px-4 sm:px-5 py-2 sm:py-2.5 md:px-6 md:py-3 rounded-full glass-effect mb-4 sm:mb-6 border border-cosmic-primary/30 shadow-cosmic"
                    >
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            className="mr-2 sm:mr-3"
                        >
                            <Star className="w-4 h-4 sm:w-5 sm:h-5 text-cosmic-accent" />
                        </motion.div>
                        <span className="text-xs sm:text-sm md:text-base font-semibold tracking-wide">INDUSTRY PROJECTS</span>
                        <motion.div
                            animate={{ rotate: -360 }}
                            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                            className="ml-2 sm:ml-3"
                        >
                            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-cosmic-primary" />
                        </motion.div>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl xl:text-8xl font-heading font-bold mb-4 sm:mb-6"
                    >
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cosmic-primary via-white to-cosmic-secondary">
                            Production
                        </span>
                        <br />
                        <span className="text-gradient-primary relative inline-block mt-1 sm:mt-2">
                            Applications
                            <motion.span
                                animate={{ width: ["0%", "100%", "0%"] }}
                                transition={{ duration: 3, repeat: Infinity }}
                                className="absolute -bottom-1 sm:-bottom-2 left-0 h-0.5 sm:h-1 bg-gradient-to-r from-cosmic-primary to-cosmic-secondary rounded-full"
                            />
                        </span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                        className="text-base sm:text-lg md:text-xl text-cosmic-text-secondary max-w-3xl mx-auto leading-relaxed px-2 sm:px-0"
                    >
                        <span className="text-cosmic-primary font-semibold">2 production-ready applications</span> showcasing expertise in
                        <span className="text-cosmic-secondary font-semibold"> secure architecture</span> and
                        <span className="text-cosmic-accent font-semibold"> scalable solutions</span>.
                    </motion.p>
                </motion.div>

                {/* Projects Showcase - Responsive */}
                <div className="grid lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8 lg:gap-12 mb-12 sm:mb-16 md:mb-20">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.15 }}
                            onMouseEnter={() => setHoveredProject(project.id)}
                            onMouseLeave={() => setHoveredProject(null)}
                            className="relative group"
                        >
                            {/* Project Card */}
                            <Card className="glass-effect border-white/10 shadow-cosmic-lg sm:shadow-cosmic-lg overflow-hidden h-full transition-all duration-500 hover:shadow-cosmic-xl">
                                <CardContent className="p-0 h-full flex flex-col">
                                    {/* Project Header with Gradient - FIXED HEIGHT */}
                                    <div className={`relative h-32 sm:h-36 md:h-40 ${project.accentColor} overflow-hidden flex-shrink-0`}>
                                        {/* Animated Background Pattern */}
                                        <div className="absolute inset-0 opacity-10 sm:opacity-20">
                                            <div className="absolute inset-0" style={{
                                                backgroundImage: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.1) 0%, transparent 50%),
                                                radial-gradient(circle at 70% 70%, rgba(255,255,255,0.05) 0%, transparent 50%)`
                                            }} />
                                        </div>

                                        {/* Project Icon */}
                                        <motion.div
                                            animate={hoveredProject === project.id ? { scale: 1.05, rotate: 3 } : { scale: 1, rotate: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="absolute top-4 sm:top-5 left-4 sm:left-5 text-3xl sm:text-4xl md:text-5xl"
                                        >
                                            {project.image}
                                        </motion.div>

                                        {/* Category Badge */}
                                        <div className="absolute top-4 sm:top-5 right-4 sm:right-5">
                                            <span className="px-2 sm:px-2.5 py-1 rounded-full glass-effect text-xs sm:text-xs font-bold backdrop-blur-sm border border-white/10">
                                                {project.category}
                                            </span>
                                        </div>

                                        {/* Project Title - Moved up to give space */}
                                        <div className="absolute bottom-4 sm:bottom-5 left-4 sm:left-5 right-4 sm:right-5">
                                            <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-0.5 truncate">{project.title}</h3>
                                            <p className="text-xs sm:text-sm text-cosmic-text-secondary/90 truncate">{project.subtitle}</p>
                                        </div>
                                    </div>

                                    {/* Stats Bar - NOW BELOW THE HEADER */}
                                    <div className="px-4 sm:px-5 pt-4 pb-2 border-b border-white/5">
                                        <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
                                            {project.stats.map((stat, i) => (
                                                <motion.div
                                                    key={i}
                                                    initial={{ opacity: 0, y: 10 }}
                                                    whileInView={{ opacity: 1, y: 0 }}
                                                    viewport={{ once: true }}
                                                    transition={{ delay: i * 0.1 }}
                                                    whileHover={{ scale: 1.05 }}
                                                    className="p-2 sm:p-2.5 rounded-lg glass-effect text-center border border-white/5"
                                                >
                                                    <div className="flex items-center justify-center gap-1 sm:gap-1.5 mb-1">
                                                        {stat.icon}
                                                        <span className="text-sm sm:text-base font-bold">{stat.value}</span>
                                                    </div>
                                                    <p className="text-[10px] sm:text-xs text-cosmic-text-secondary leading-tight">{stat.label}</p>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Project Content - REST OF THE CONTENT */}
                                    <div className="flex-1 p-4 sm:p-5 md:p-6 flex flex-col">
                                        <p className="text-sm sm:text-base text-cosmic-text-secondary mb-4 sm:mb-5 leading-relaxed flex-1">
                                            {project.description}
                                        </p>

                                        {/* Key Features */}
                                        <div className="mb-4 sm:mb-5">
                                            <h4 className="text-sm sm:text-base font-bold mb-2 sm:mb-3 flex items-center gap-2">
                                                <Zap className="w-3 h-3 sm:w-4 sm:h-4 text-cosmic-accent" />
                                                Key Features
                                            </h4>
                                            <div className="space-y-1.5">
                                                {project.features.map((feature, i) => (
                                                    <motion.div
                                                        key={i}
                                                        initial={{ opacity: 0, x: -10 }}
                                                        whileInView={{ opacity: 1, x: 0 }}
                                                        viewport={{ once: true }}
                                                        transition={{ delay: i * 0.1 }}
                                                        className="flex items-center gap-2 p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-all duration-300"
                                                    >
                                                        <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-cosmic-primary to-cosmic-secondary flex-shrink-0" />
                                                        <span className="text-xs sm:text-sm flex-1">{feature}</span>
                                                    </motion.div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Security Features */}
                                        <div className="mb-4 sm:mb-5">
                                            <h4 className="text-sm sm:text-base font-bold mb-2 sm:mb-3 flex items-center gap-2">
                                                <Shield className="w-3 h-3 sm:w-4 sm:h-4 text-cosmic-primary" />
                                                Security
                                            </h4>
                                            <div className="flex flex-wrap gap-1.5">
                                                {project.security.map((item, i) => (
                                                    <motion.span
                                                        key={i}
                                                        initial={{ opacity: 0, scale: 0.8 }}
                                                        whileInView={{ opacity: 1, scale: 1 }}
                                                        viewport={{ once: true }}
                                                        transition={{ delay: i * 0.05 }}
                                                        whileHover={{ scale: 1.05 }}
                                                        className="px-2 py-1 rounded-full glass-effect text-xs font-medium border border-white/5"
                                                    >
                                                        {item}
                                                    </motion.span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Technologies */}
                                        <div className="mb-5 sm:mb-6">
                                            <h4 className="text-sm sm:text-base font-bold mb-2 sm:mb-3 flex items-center gap-2">
                                                <Code2 className="w-3 h-3 sm:w-4 sm:h-4 text-cosmic-secondary" />
                                                Tech Stack
                                            </h4>
                                            <div className="flex flex-wrap gap-1.5">
                                                {project.tech.map((tech, i) => (
                                                    <motion.span
                                                        key={tech}
                                                        initial={{ opacity: 0, scale: 0 }}
                                                        whileInView={{ opacity: 1, scale: 1 }}
                                                        viewport={{ once: true }}
                                                        transition={{ delay: i * 0.05 }}
                                                        whileHover={{ scale: 1.1, y: -2 }}
                                                        className="px-2 py-1 rounded-full glass-effect text-xs font-medium border border-white/5 hover:border-cosmic-primary/30 transition-all duration-300 cursor-pointer"
                                                    >
                                                        {tech}
                                                    </motion.span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Action Buttons */}
                                        <div className="flex gap-2 mt-auto">
                                            <Button
                                                variant="outline"
                                                onClick={() => window.open(project.github, '_blank')}
                                                className="flex-1 rounded-full border-cosmic-primary/30 hover:bg-cosmic-primary/10 hover:border-cosmic-primary transition-all duration-300 group/btn py-2"
                                            >
                                                <Github className="w-3 h-3 sm:w-3.5 sm:h-3.5 mr-1.5 group-hover/btn:scale-110 transition-transform duration-300" />
                                                <span className="text-xs sm:text-sm">Code</span>
                                            </Button>
                                            <Button
                                                onClick={() => window.open(project.live, '_blank')}
                                                className={`flex-1 rounded-full bg-gradient-to-r ${project.primaryColor} text-white hover:shadow-cosmic-lg transition-all duration-300 group/btn py-2`}
                                            >
                                                <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5 mr-1.5 group-hover/btn:scale-110 transition-transform duration-300" />
                                                <span className="text-xs sm:text-sm">Live</span>
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Hover Glow Effect */}
                            <div className={`absolute -inset-1 rounded-lg sm:rounded-xl md:rounded-2xl bg-gradient-to-r ${project.primaryColor} blur-lg sm:blur-xl opacity-0 group-hover:opacity-10 sm:group-hover:opacity-20 transition-opacity duration-500 -z-10`} />
                        </motion.div>
                    ))}
                </div>

                {/* Architecture Highlights - Responsive */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="mb-12 sm:mb-16 md:mb-20"
                >
                    <Card className="glass-effect border-white/10 shadow-cosmic-lg sm:shadow-cosmic-lg overflow-hidden">
                        <CardContent className="p-4 sm:p-6 md:p-8">
                            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 sm:mb-8 md:mb-10">
                                <div className="mb-4 md:mb-0">
                                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">
                                        <span className="text-gradient-primary">Architecture</span>{" "}
                                        <span className="text-gradient-accent">Highlights</span>
                                    </h3>
                                    <p className="text-sm sm:text-base text-cosmic-text-secondary max-w-2xl">
                                        Advanced system design patterns and security implementations used across both production applications.
                                    </p>
                                </div>
                                <div>
                                    <div className="inline-flex items-center px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-gradient-to-r from-cosmic-primary/10 to-cosmic-secondary/10 border border-cosmic-primary/20">
                                        <Layers className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 sm:mr-2 text-cosmic-primary" />
                                        <span className="text-xs sm:text-sm font-bold">SYSTEM DESIGN</span>
                                    </div>
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
                                {architectureHighlights.map((highlight, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 15 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                        whileHover={{ scale: 1.02, y: -3 }}
                                        className="p-4 sm:p-6 rounded-lg sm:rounded-xl md:rounded-2xl glass-effect border border-white/5 hover:border-cosmic-primary/20 transition-all duration-300"
                                    >
                                        <div className="flex items-start gap-3 sm:gap-4">
                                            <div className="p-2 sm:p-3 rounded-lg sm:rounded-xl bg-gradient-to-r from-cosmic-primary/10 to-cosmic-secondary/10">
                                                <div className="text-cosmic-primary">
                                                    {highlight.icon}
                                                </div>
                                            </div>
                                            <div>
                                                <h4 className="text-base sm:text-lg font-bold mb-1.5 sm:mb-2">{highlight.title}</h4>
                                                <p className="text-xs sm:text-sm text-cosmic-text-secondary mb-2 sm:mb-3">{highlight.description}</p>
                                                <div className="flex flex-wrap gap-1.5">
                                                    {highlight.projects.map((project, i) => (
                                                        <span
                                                            key={i}
                                                            className="px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-white/5 text-xs font-medium"
                                                        >
                                                            {project}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Industry Experience Summary - Responsive */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                >
                    <Card className="glass-effect border-white/10 shadow-cosmic-lg sm:shadow-cosmic-lg overflow-hidden relative group">
                        {/* Animated Background */}
                        <div className="absolute inset-0 opacity-5 sm:opacity-10">
                            <div className="absolute inset-0" style={{
                                backgroundImage: `radial-gradient(circle at 20% 50%, rgba(108, 99, 255, 0.15) 0%, transparent 50%),
                                                  radial-gradient(circle at 80% 20%, rgba(54, 209, 220, 0.1) 0%, transparent 50%)`,
                            }} />
                        </div>

                        <CardContent className="p-4 sm:p-6 md:p-8 relative z-10">
                            <div className="grid lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8 items-center">
                                <div>
                                    <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 sm:mb-6">
                                        <span className="text-gradient-primary">Production</span>{" "}
                                        <span className="text-gradient-accent">Experience</span>
                                    </h3>
                                    <p className="text-sm sm:text-base md:text-lg text-cosmic-text-secondary mb-6 sm:mb-8">
                                        <span className="text-cosmic-primary font-bold">2 industry-standard applications</span> deployed with
                                        <span className="text-cosmic-secondary font-bold"> complex authentication systems</span> and
                                        <span className="text-cosmic-accent font-bold"> scalable architectures</span>.
                                    </p>

                                    <div className="space-y-4 sm:space-y-6">
                                        <div className="flex items-start gap-3 sm:gap-4">
                                            <div className="p-1.5 sm:p-2 rounded-full bg-gradient-to-r from-emerald-500/20 to-teal-500/20">
                                                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-emerald-500" />
                                            </div>
                                            <div>
                                                <h4 className="text-base sm:text-lg md:text-xl font-bold mb-1.5 sm:mb-2">LocalEyes</h4>
                                                <p className="text-xs sm:text-sm text-cosmic-text-secondary">
                                                    PREN stack with <span className="text-emerald-500 font-semibold">PostgreSQL + Prisma ORM</span>,
                                                    implementing secure OAuth2 and sophisticated database modeling for tourism services.
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-3 sm:gap-4">
                                            <div className="p-1.5 sm:p-2 rounded-full bg-gradient-to-r from-cosmic-primary/20 to-cosmic-secondary/20">
                                                <Package className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-cosmic-primary" />
                                            </div>
                                            <div>
                                                <h4 className="text-base sm:text-lg md:text-xl font-bold mb-1.5 sm:mb-2">MamaParcel</h4>
                                                <p className="text-xs sm:text-sm text-cosmic-text-secondary">
                                                    Full MERN stack with <span className="text-cosmic-primary font-semibold">advanced JWT + Passport.js authentication</span>,
                                                    featuring multi-role access control and real-time parcel tracking.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 md:gap-4">
                                    {[
                                        { icon: <Globe className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8" />, value: "2", label: "Live Apps", color: "text-cosmic-primary" },
                                        { icon: <Database className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8" />, value: "2", label: "Database Systems", color: "text-cosmic-secondary" },
                                        { icon: <Shield className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8" />, value: "3+", label: "Auth Strategies", color: "text-cosmic-accent" },
                                        { icon: <Clock className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8" />, value: "3+", label: "Years Expertise", color: "text-cosmic-primary" },
                                        { icon: <Users className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8" />, value: "5+", label: "User Roles", color: "text-cosmic-secondary" },
                                        { icon: <Server className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8" />, value: "50+", label: "API Endpoints", color: "text-cosmic-accent" },
                                    ].map((stat, index) => (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            whileInView={{ opacity: 1, scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.1 }}
                                            whileHover={{ scale: 1.05, y: -3 }}
                                            className="p-3 sm:p-4 md:p-6 rounded-lg sm:rounded-xl glass-effect text-center border border-white/5"
                                        >
                                            <div className={`${stat.color} mb-2 sm:mb-3 flex justify-center`}>
                                                {stat.icon}
                                            </div>
                                            <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-1">{stat.value}</div>
                                            <p className="text-xs sm:text-sm text-cosmic-text-secondary">{stat.label}</p>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </section>
    );
};

export default ProjectsSection;