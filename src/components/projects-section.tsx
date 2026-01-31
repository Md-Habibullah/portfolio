// components/projects-section.tsx
"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Eye, Star, Sparkles, Film } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import localeyes from '@/assets/localeyes.jpg'
import mamaparcel from '@/assets/mamaparcel.jpg'
import mediamarvels from '@/assets/mediamarvels.jpg'

const ProjectsSection = () => {
    const [hoveredProject, setHoveredProject] = useState<string | null>(null);
    const router = useRouter();

    const projects = [
        {
            id: "guide",
            title: "LocalEyes",
            subtitle: "Tourist Guide Discovery Platform",
            description: "A sophisticated platform connecting tourists with local guides, featuring intelligent matching, secure booking, and community-driven reviews.",
            tech: ["Next.js 15", "PostgreSQL", "Express", "Prisma", "TypeScript", "Passport.js", "OAuth2", "Redis", "Tailwind"],
            category: "Full Stack PREN",
            image: localeyes,
            github: "https://github.com/Md-Habibullah/local-eyes-client",
            live: "https://localeyesdb.vercel.app",
            primaryColor: "from-emerald-500 to-teal-500",
            accentColor: "bg-gradient-to-r from-emerald-500/20 to-teal-500/20",
            stats: [
                { label: "Database Models", value: "12+", color: "text-emerald-400" },
                { label: "Auth Providers", value: "4+", color: "text-teal-400" },
            ],
            detailsPage: "/projects/localeyes"
        },
        {
            id: "parcel",
            title: "MamaParcel",
            subtitle: "Intelligent Parcel Management System",
            description: "A comprehensive logistics platform with advanced security, real-time tracking, and multi-vendor management system for parcel delivery services.",
            tech: ["Express.js", "MongoDB", "React", "Redux Toolkit", "Mongoose", "Passport.js", "JWT", "OAuth2", "Socket.io"],
            category: "Full Stack MERN",
            image: mamaparcel,
            github: "https://github.com/Md-Habibullah/mama-parcel-client-b5a5",
            live: "https://mamaparcel.vercel.app",
            primaryColor: "from-orange-500 to-amber-500",
            accentColor: "bg-gradient-to-r from-orange-500/20 to-amber-500/20",
            stats: [
                { label: "Auth Layers", value: "3", color: "text-orange-400" },
                { label: "API Endpoints", value: "25+", color: "text-amber-400" },
            ],
            detailsPage: "/projects/mamaparcel"
        },
        {
            id: "media",
            title: "Media Marvels",
            subtitle: "Movie Collection Platform",
            description: "A comprehensive movie database and collection platform featuring Firebase authentication, movie discovery, and user movie lists.",
            tech: ["React", "Firebase", "Express.js", "MongoDB", "Node.js", "Tailwind CSS", "JWT", "Axios"],
            category: "Full Stack MERN",
            image: mediamarvels,
            github: "https://github.com/Md-Habibullah/MediaMarvels-client",
            live: "https://media-marvels.web.app",
            primaryColor: "from-purple-500 to-pink-500",
            accentColor: "bg-gradient-to-r from-purple-500/20 to-pink-500/20",
            stats: [
                { label: "Movies", value: "1000+", color: "text-purple-400" },
                { label: "Auth Method", value: "Firebase", color: "text-pink-400" },
            ],
            detailsPage: "/projects/media-marvels"
        }
    ];

    const handleViewDetails = (projectId: string) => {
        const project = projects.find(p => p.id === projectId);
        if (project?.detailsPage) {
            router.push(project.detailsPage);
        }
    };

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
                    <Star />
                </motion.div>
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 7, repeat: Infinity, delay: 1 }}
                    className="absolute bottom-10 sm:bottom-20 right-4 sm:right-10 text-2xl sm:text-3xl md:text-4xl opacity-10 sm:opacity-20"
                >
                    <Film />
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
                        <span className="text-xs sm:text-sm md:text-base font-semibold tracking-wide">PROJECT SHOWCASE</span>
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
                            Featured
                        </span>
                        <br />
                        <span className="text-gradient-primary relative inline-block mt-1 sm:mt-2">
                            Projects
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
                        <span className="text-cosmic-primary font-semibold">3 production-ready applications</span> showcasing
                        <span className="text-cosmic-secondary font-semibold"> modern web technologies</span> and
                        <span className="text-cosmic-accent font-semibold"> innovative solutions</span>.
                    </motion.p>
                </motion.div>

                {/* Outstanding Project Showcase - Responsive - 3 Projects */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-12 sm:mb-16 md:mb-20">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            onMouseEnter={() => setHoveredProject(project.id)}
                            onMouseLeave={() => setHoveredProject(null)}
                            className="relative group"
                        >
                            {/* Project Card with Outstanding Design */}
                            <Card className="glass-effect border-white/10 shadow-cosmic-lg sm:shadow-cosmic-lg overflow-hidden h-full transition-all duration-500 hover:shadow-cosmic-xl hover:scale-[1.02]">
                                <CardContent className="p-0 h-full flex flex-col">
                                    {/* Project Image with Gradient Overlay */}
                                    <div className={`relative h-48 sm:h-56 md:h-64 overflow-hidden group/image`}>
                                        {/* Gradient Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10 opacity-0 group-hover/image:opacity-100 transition-opacity duration-500" />

                                        {/* Main Project Image */}
                                        <motion.div
                                            animate={hoveredProject === project.id ? { scale: 1.05 } : { scale: 1 }}
                                            transition={{ duration: 0.3 }}
                                            className="relative w-full h-full"
                                        >
                                            <Image
                                                src={project.image}
                                                alt={project.title}
                                                fill
                                                className="object-cover transition-transform duration-700 group-hover/image:scale-110"
                                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                            />
                                        </motion.div>

                                        {/* Category Badge - Floating */}
                                        <div className="absolute top-4 right-4 z-20">
                                            <motion.span
                                                initial={{ opacity: 0, y: -20 }}
                                                whileInView={{ opacity: 1, y: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: index * 0.2 }}
                                                className="px-3 py-1.5 rounded-full glass-effect text-xs font-bold backdrop-blur-sm border border-white/10 shadow-lg"
                                            >
                                                {project.category}
                                            </motion.span>
                                        </div>

                                        {/* Project Stats - Floating on Hover */}
                                        <motion.div
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.3 }}
                                            className="absolute bottom-4 left-4 right-4 z-20 opacity-0 group-hover/image:opacity-100 transition-opacity duration-500"
                                        >
                                            <div className="flex justify-between">
                                                {project.stats.map((stat, i) => (
                                                    <motion.div
                                                        key={i}
                                                        initial={{ opacity: 0, scale: 0.8 }}
                                                        whileInView={{ opacity: 1, scale: 1 }}
                                                        viewport={{ once: true }}
                                                        transition={{ delay: i * 0.1 + 0.2 }}
                                                        className="text-center"
                                                    >
                                                        <div className={`text-xl font-bold ${stat.color}`}>{stat.value}</div>
                                                        <div className="text-xs text-white/80">{stat.label}</div>
                                                    </motion.div>
                                                ))}
                                            </div>
                                        </motion.div>
                                    </div>

                                    {/* Project Info Section */}
                                    <div className="flex-1 p-4 sm:p-5 flex flex-col">
                                        {/* Project Title with Animation */}
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.1 + 0.2 }}
                                            className="mb-3"
                                        >
                                            <h3 className="text-xl sm:text-2xl font-bold mb-1 bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                                                {project.title}
                                            </h3>
                                            <p className="text-sm text-cosmic-text-secondary/90">{project.subtitle}</p>
                                        </motion.div>

                                        {/* Tech Stack Tags - Subtle */}
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            whileInView={{ opacity: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.1 + 0.3 }}
                                            className="mb-4 flex flex-wrap gap-1"
                                        >
                                            {project.tech.slice(0, 3).map((tech, i) => (
                                                <span
                                                    key={i}
                                                    className="px-2 py-0.5 rounded-full text-xs bg-white/5 text-white/60 border border-white/10"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                            {project.tech.length > 3 && (
                                                <span className="px-2 py-0.5 rounded-full text-xs bg-white/5 text-white/60 border border-white/10">
                                                    +{project.tech.length - 3}
                                                </span>
                                            )}
                                        </motion.div>

                                        {/* Action Buttons - Modern Design */}
                                        <div className="flex gap-2 mt-auto pt-4 border-t border-white/10">
                                            <Button
                                                variant="outline"
                                                onClick={() => window.open(project.github, '_blank')}
                                                className="flex-1 rounded-full border-cosmic-primary/30 hover:bg-cosmic-primary/10 hover:border-cosmic-primary transition-all duration-300 group/btn py-2 px-3"
                                            >
                                                <Github className="w-4 h-4 mr-2 group-hover/btn:scale-110 transition-transform duration-300" />
                                                <span className="text-sm">Code</span>
                                            </Button>
                                            <Button
                                                onClick={() => window.open(project.live, '_blank')}
                                                className={`flex-1 rounded-full bg-gradient-to-r ${project.primaryColor} text-white hover:shadow-cosmic-lg transition-all duration-300 group/btn py-2 px-3`}
                                            >
                                                <ExternalLink className="w-4 h-4 mr-2 group-hover/btn:scale-110 transition-transform duration-300" />
                                                <span className="text-sm">Live</span>
                                            </Button>
                                            <Button
                                                onClick={() => handleViewDetails(project.id)}
                                                variant="outline"
                                                className="rounded-full border-cosmic-accent/30 hover:bg-cosmic-accent/10 hover:border-cosmic-accent transition-all duration-300 group/btn py-2 px-3 min-w-[40px]"
                                            >
                                                <Eye className="w-4 h-4 group-hover/btn:scale-110 transition-transform duration-300" />
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Animated Glow Effect */}
                            <div className={`absolute -inset-1 rounded-lg sm:rounded-xl md:rounded-2xl bg-gradient-to-r ${project.primaryColor} blur-lg sm:blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 -z-10`} />

                            {/* Fixed Particles - No Math.random */}
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                {[...Array(5)].map((_, i) => {
                                    // Fixed positions to avoid hydration mismatch
                                    const positions = [
                                        { x: 10, y: 20 },
                                        { x: 80, y: 40 },
                                        { x: 50, y: 70 },
                                        { x: 20, y: 50 },
                                        { x: 70, y: 10 }
                                    ];
                                    const pos = positions[i] || { x: 50, y: 50 };

                                    return (
                                        <motion.div
                                            key={i}
                                            className="absolute w-1 h-1 bg-gradient-to-r from-cosmic-primary to-cosmic-secondary rounded-full"
                                            style={{
                                                left: `${pos.x}%`,
                                                top: `${pos.y}%`,
                                            }}
                                            animate={{
                                                opacity: [0, 0.7, 0],
                                                scale: [0, 1, 0],
                                            }}
                                            transition={{
                                                duration: 3,
                                                repeat: Infinity,
                                                delay: i * 0.5,
                                                ease: "easeInOut"
                                            }}
                                        />
                                    );
                                })}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Call to Action */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                    className="text-center mt-12 sm:mt-16"
                >
                    <div className="inline-flex items-center px-6 py-3 rounded-full glass-effect border border-cosmic-primary/30">
                        <Sparkles className="w-4 h-4 mr-2 text-cosmic-accent" />
                        <span className="text-sm font-medium">
                            Click <span className="text-cosmic-accent font-semibold">&quot;Details&quot;</span> for in-depth project insights
                        </span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ProjectsSection;