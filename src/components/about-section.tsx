// components/about-section.tsx
"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import {
    Calendar,
    MapPin,
    GraduationCap,
    Briefcase,
    Star,
    Code,
    Target,
    Cpu,
    Zap,
    Layers,
    Database,
    Globe,
    Shield,
    Rocket,
    Sparkles,
    Users,
    Code2,
    Brain,
    BookOpen
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const AboutSection = () => {
    const containerRef = useRef(null);
    const [activeTab, setActiveTab] = useState("personal");

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.2]);

    const stats = [
        { label: "Years Experience", value: "3+", icon: <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />, color: "from-cosmic-primary to-cosmic-secondary" },
        { label: "Projects Completed", value: "20+", icon: <Briefcase className="w-4 h-4 sm:w-5 sm:h-5" />, color: "from-cosmic-accent to-cosmic-primary" },
        { label: "Technologies", value: "15+", icon: <Code className="w-4 h-4 sm:w-5 sm:h-5" />, color: "from-cosmic-secondary to-cosmic-accent" },
        { label: "Database Mastery", value: "2+", icon: <Database className="w-4 h-4 sm:w-5 sm:h-5" />, color: "from-cosmic-primary to-cosmic-accent" },
    ];

    const experiences = [
        {
            year: "2020-2024",
            role: "Diploma in Computer Science",
            place: "Rangpur Polytechnic Institute",
            icon: <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5" />,
            color: "border-l-cosmic-primary",
            gradient: "from-cosmic-primary/10 via-cosmic-primary/5 to-transparent"
        },
        {
            year: "3 Years",
            role: "Full Stack Development",
            place: "Professional Coding Experience",
            icon: <Cpu className="w-4 h-4 sm:w-5 sm:h-5" />,
            color: "border-l-cosmic-secondary",
            gradient: "from-cosmic-secondary/10 via-cosmic-secondary/5 to-transparent"
        },
        {
            year: "2 Projects",
            role: "Enterprise Level Systems",
            place: "Production-Grade MERN & PREN Applications",
            icon: <Target className="w-4 h-4 sm:w-5 sm:h-5" />,
            color: "border-l-cosmic-accent",
            gradient: "from-cosmic-accent/10 via-cosmic-accent/5 to-transparent"
        },
        {
            year: "15+ Projects",
            role: "Production-Ready Applications",
            place: "Full-Stack Web Solutions",
            icon: <Rocket className="w-4 h-4 sm:w-5 sm:h-5" />,
            color: "border-l-orange-500",
            gradient: "from-orange-500/10 via-orange-500/5 to-transparent"
        },
        {
            year: "Continuous",
            role: "Lifelong Learner",
            place: "Always Updating Skills & Learning New Technologies",
            icon: <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />,
            color: "border-l-orange-500",
            gradient: "from-yellow-500/10 via-yellow-500/5 to-transparent"
        }
    ];

    const expertiseAreas = [
        { icon: <Layers className="w-4 h-4 sm:w-5 sm:h-5" />, title: "Full Stack Architecture", desc: "End-to-end system design", color: "text-cosmic-primary" },
        { icon: <Shield className="w-4 h-4 sm:w-5 sm:h-5" />, title: "Authentication Systems", desc: "Multi-role security", color: "text-cosmic-secondary" },
        { icon: <Zap className="w-4 h-4 sm:w-5 sm:h-5" />, title: "High-performance APIs", desc: "Optimized backend services", color: "text-cosmic-accent" },
        { icon: <Database className="w-4 h-4 sm:w-5 sm:h-5" />, title: "Database Design", desc: "SQL & NoSQL optimization", color: "text-cosmic-primary" },
        { icon: <Globe className="w-4 h-4 sm:w-5 sm:h-5" />, title: "Scalable Applications", desc: "Cloud-ready solutions", color: "text-cosmic-secondary" },
        { icon: <Rocket className="w-4 h-4 sm:w-5 sm:h-5" />, title: "Modern Stack Implementation", desc: "Latest tech adoption", color: "text-cosmic-accent" },
    ];

    return (
        <section id="about" className="py-12 sm:py-16 md:py-20 lg:py-32 relative overflow-hidden" ref={containerRef}>
            {/* Parallax Background Elements - Responsive */}
            <motion.div style={{ y, opacity }} className="absolute inset-0">
                <div className="absolute top-0 left-1/4 w-48 h-48 sm:w-64 sm:h-64 md:w-96 md:h-96">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cosmic-primary/5 sm:from-cosmic-primary/10 to-transparent blur-xl sm:blur-2xl md:blur-3xl" />
                    <div className="absolute inset-10 rounded-full bg-gradient-to-r from-cosmic-secondary/3 sm:from-cosmic-secondary/5 to-transparent blur-lg sm:blur-xl animate-pulse-slow" />
                </div>
                <div className="absolute bottom-0 right-1/4 w-40 h-40 sm:w-48 sm:h-48 md:w-[500px] md:h-[500px]">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cosmic-accent/5 sm:from-cosmic-accent/8 to-transparent blur-xl sm:blur-2xl md:blur-3xl" />
                    <div className="absolute inset-8 sm:inset-20 rounded-full bg-gradient-to-r from-cosmic-primary/2 sm:from-cosmic-primary/3 to-transparent blur-lg sm:blur-xl animate-pulse-slow" style={{ animationDelay: "1s" }} />
                </div>
            </motion.div>

            {/* Animated Grid Pattern */}
            <div className="absolute inset-0 opacity-[0.01] sm:opacity-[0.02]">
                <div className="absolute inset-0" style={{
                    backgroundImage: `radial-gradient(circle at 1px 1px, rgba(108, 99, 255, 0.3) 1px, transparent 0)`,
                    backgroundSize: '30px 30px',
                }} />
            </div>

            {/* Floating Particles - Responsive */}
            {[...Array(6)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute rounded-full bg-gradient-to-r from-cosmic-primary/5 sm:from-cosmic-primary/10 to-cosmic-secondary/5 sm:to-cosmic-secondary/10"
                    animate={{
                        y: [0, -20, 0],
                        x: [0, Math.sin(i) * 15, 0],
                        scale: [1, 1.05, 1],
                    }}
                    transition={{
                        duration: 4 + i,
                        repeat: Infinity,
                        delay: i * 0.5,
                        ease: "easeInOut"
                    }}
                    style={{
                        width: `${15 + (i * 3)}px`,
                        height: `${15 + (i * 3)}px`,
                        left: `${10 + (i * 15)}%`,
                        top: `${10 + (i * 12)}%`,
                        filter: 'blur(6px) sm:blur(8px)'
                    }}
                />
            ))}

            <div className="container mx-auto px-4 sm:px-6 relative z-10">
                {/* Section Header with Enhanced Animation - Responsive */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
                    className="text-center mb-8 sm:mb-12 md:mb-16"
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
                        <span className="text-xs sm:text-sm md:text-base font-semibold tracking-wide">ABOUT THE DEVELOPER</span>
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
                            Behind The
                        </span>
                        <br />
                        <span className="text-gradient-primary relative inline-block mt-1 sm:mt-2">
                            Code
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
                        A passionate developer with <span className="text-cosmic-primary font-semibold">3+ years</span> of hands-on experience
                        crafting <span className="text-cosmic-secondary font-semibold">scalable solutions</span> and
                        <span className="text-cosmic-accent font-semibold"> industry-standard systems</span>.
                    </motion.p>
                </motion.div>

                {/* Stats Overview - Responsive */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 md:gap-4 mb-8 sm:mb-10 md:mb-12"
                >
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, type: "spring" }}
                            whileHover={{ scale: 1.05, y: -5 }}
                            className="p-3 sm:p-4 md:p-6 rounded-lg sm:rounded-xl md:rounded-2xl glass-effect border border-white/5 hover:border-cosmic-primary/20 transition-all duration-300"
                        >
                            <div className="flex items-center justify-between mb-2 sm:mb-3">
                                <div className={`p-1.5 sm:p-2 md:p-2.5 rounded-lg bg-gradient-to-r ${stat.color}/10`}>
                                    <div className={stat.color.replace('from-', 'text-').replace(' to-', '/')}>
                                        {stat.icon}
                                    </div>
                                </div>
                                <span className="text-xl sm:text-2xl md:text-3xl font-bold text-gradient-primary">
                                    {stat.value}
                                </span>
                            </div>
                            <h4 className="text-xs sm:text-sm md:text-base font-semibold mb-1">{stat.label}</h4>
                            <p className="text-xs text-cosmic-text-secondary/70 sm:text-cosmic-text-secondary">
                                {stat.label.includes("Experience") && "Professional Development"}
                                {stat.label.includes("Projects") && "Successfully Delivered"}
                                {stat.label.includes("Technologies") && "Mastered"}
                                {stat.label.includes("Database") && "Production Ready"}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Main Content Grid - Responsive */}
                <div className="grid lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
                    {/* Left Column - Personal Details with Tabs */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="lg:col-span-2"
                    >
                        <Card className="glass-effect border-white/10 shadow-cosmic-lg sm:shadow-cosmic-lg overflow-hidden h-full">
                            <CardContent className="p-4 sm:p-6 md:p-8">
                                {/* Tabs - Responsive */}
                                <div className="flex border-b border-white/10 mb-6 md:mb-8 overflow-x-auto">
                                    {[
                                        { id: "personal", label: "Personal", icon: <Users className="w-3 h-3 sm:w-4 sm:h-4" /> },
                                        { id: "technical", label: "Technical", icon: <Code2 className="w-3 h-3 sm:w-4 sm:h-4" /> },
                                        { id: "education", label: "Education", icon: <GraduationCap className="w-3 h-3 sm:w-4 sm:h-4" /> }
                                    ].map((tab) => (
                                        <button
                                            key={tab.id}
                                            onClick={() => setActiveTab(tab.id)}
                                            className={`flex items-center gap-1 sm:gap-2 px-3 py-2 sm:px-4 sm:py-3 text-xs sm:text-sm font-medium border-b-2 transition-all duration-300 flex-shrink-0 ${activeTab === tab.id
                                                ? "border-cosmic-primary text-cosmic-primary"
                                                : "border-transparent text-cosmic-text-secondary hover:text-white"
                                                }`}
                                        >
                                            {tab.icon}
                                            {tab.label}
                                        </button>
                                    ))}
                                </div>

                                {/* Tab Content */}
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={activeTab}
                                        initial={{ opacity: 0, y: 15 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -15 }}
                                        transition={{ duration: 0.3 }}
                                        className="space-y-4 sm:space-y-6"
                                    >
                                        {activeTab === "personal" && (
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                                                <div className="space-y-3 sm:space-y-4">
                                                    <motion.div
                                                        whileHover={{ scale: 1.02, y: -2 }}
                                                        className="flex items-center p-3 sm:p-4 rounded-lg sm:rounded-xl bg-gradient-to-r from-cosmic-primary/5 to-transparent border border-cosmic-primary/10"
                                                    >
                                                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-r from-cosmic-primary/20 to-cosmic-secondary/20 flex items-center justify-center mr-3 sm:mr-4">
                                                            <Calendar className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-cosmic-primary" />
                                                        </div>
                                                        <div>
                                                            <p className="text-xs sm:text-sm text-cosmic-text-secondary">Birthday</p>
                                                            <p className="text-sm sm:text-base md:text-lg font-semibold">19 December 2004</p>
                                                        </div>
                                                    </motion.div>
                                                    <motion.div
                                                        whileHover={{ scale: 1.02, y: -2 }}
                                                        className="flex items-center p-3 sm:p-4 rounded-lg sm:rounded-xl bg-gradient-to-r from-cosmic-secondary/5 to-transparent border border-cosmic-secondary/10"
                                                    >
                                                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-r from-cosmic-secondary/20 to-cosmic-accent/20 flex items-center justify-center mr-3 sm:mr-4">
                                                            <MapPin className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-cosmic-secondary" />
                                                        </div>
                                                        <div>
                                                            <p className="text-xs sm:text-sm text-cosmic-text-secondary">Location</p>
                                                            <p className="text-sm sm:text-base md:text-lg font-semibold">Rangpur, Bangladesh</p>
                                                        </div>
                                                    </motion.div>
                                                </div>
                                                <div className="p-4 sm:p-6 rounded-lg sm:rounded-xl bg-gradient-to-br from-cosmic-dark/50 to-cosmic-darker/50 border border-white/10">
                                                    <h4 className="text-sm sm:text-base md:text-lg font-bold mb-3 sm:mb-4 flex items-center gap-2">
                                                        <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5 text-cosmic-accent" />
                                                        Education
                                                    </h4>
                                                    <div className="space-y-2 sm:space-y-3">
                                                        <div>
                                                            <p className="text-sm sm:text-base md:text-lg font-semibold">Diploma in CSE</p>
                                                            <p className="text-xs sm:text-sm text-cosmic-text-secondary">Rangpur Polytechnic Institute</p>
                                                            <p className="text-xs text-cosmic-text-secondary/70 mt-1">Graduating 2025</p>
                                                        </div>
                                                        <div className="pt-2 sm:pt-3 border-t border-white/10">
                                                            <p className="text-xs sm:text-sm text-cosmic-text-secondary">
                                                                Specialized in Full Stack Development with hands-on projects
                                                                in modern web technologies.
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {activeTab === "technical" && (
                                            <div className="space-y-4 sm:space-y-6">
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                                                    {expertiseAreas.map((area, index) => (
                                                        <motion.div
                                                            key={area.title}
                                                            initial={{ opacity: 0, y: 15 }}
                                                            animate={{ opacity: 1, y: 0 }}
                                                            transition={{ delay: index * 0.1 }}
                                                            whileHover={{ scale: 1.02, y: -2 }}
                                                            className="p-3 sm:p-4 rounded-lg sm:rounded-xl glass-effect border border-white/5"
                                                        >
                                                            <div className="flex items-start gap-2 sm:gap-3">
                                                                <div className={`p-1.5 sm:p-2 rounded-lg ${area.color.replace('text-', 'bg-')}/10`}>
                                                                    <div className={area.color}>
                                                                        {area.icon}
                                                                    </div>
                                                                </div>
                                                                <div>
                                                                    <h4 className="text-sm sm:text-base font-semibold mb-1">{area.title}</h4>
                                                                    <p className="text-xs sm:text-sm text-cosmic-text-secondary">{area.desc}</p>
                                                                </div>
                                                            </div>
                                                        </motion.div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {activeTab === "education" && (
                                            <div className="space-y-4 sm:space-y-6">
                                                <motion.div
                                                    whileHover={{ scale: 1.02 }}
                                                    className="p-4 sm:p-6 rounded-lg sm:rounded-xl bg-gradient-to-br from-cosmic-primary/5 to-cosmic-secondary/5 border border-white/10"
                                                >
                                                    <h4 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Learning Journey</h4>
                                                    <div className="space-y-3 sm:space-y-4">
                                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:p-4 rounded-lg bg-white/5">
                                                            <div>
                                                                <p className="text-sm sm:text-base md:text-lg font-semibold">Diploma in Computer Science & Engineering</p>
                                                                <p className="text-xs sm:text-sm text-cosmic-text-secondary">Rangpur Polytechnic Institute</p>
                                                            </div>
                                                            <span className="mt-2 sm:mt-0 px-2 sm:px-3 py-1 rounded-full bg-cosmic-primary/10 text-cosmic-primary text-xs sm:text-sm font-medium">
                                                                2023-2025
                                                            </span>
                                                        </div>
                                                        <div className="text-xs sm:text-sm text-cosmic-text-secondary">
                                                            <p>
                                                                Comprehensive education covering software development,
                                                                database management, web technologies, and system architecture
                                                                with practical project experience.
                                                            </p>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            </div>
                                        )}
                                    </motion.div>
                                </AnimatePresence>

                                {/* Experience Timeline */}
                                <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-white/10">
                                    <h4 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 flex items-center gap-2">
                                        <Briefcase className="w-4 h-4 sm:w-5 sm:h-5 text-cosmic-secondary" />
                                        Experience Timeline
                                    </h4>
                                    <div className="space-y-4 sm:space-y-6">
                                        {experiences.map((exp, index) => (
                                            <motion.div
                                                key={index}
                                                initial={{ opacity: 0, x: -15 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: index * 0.2 }}
                                                whileHover={{ scale: 1.02, y: -2 }}
                                                className={`p-3 sm:p-4 rounded-lg sm:rounded-xl border-l-4 ${exp.color} bg-gradient-to-r ${exp.gradient}`}
                                            >
                                                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                                                    <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-0">
                                                        <div className="p-1.5 sm:p-2 rounded-full bg-white/5">
                                                            {exp.icon}
                                                        </div>
                                                        <div>
                                                            <h5 className="text-sm sm:text-base md:text-lg font-bold">{exp.role}</h5>
                                                            <p className="text-xs sm:text-sm text-cosmic-text-secondary">{exp.place}</p>
                                                        </div>
                                                    </div>
                                                    <span className="px-2 sm:px-3 py-1 rounded-full bg-white/5 text-xs sm:text-sm font-medium">
                                                        {exp.year}
                                                    </span>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Right Column - Experience Timeline */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-30px" }}
                        transition={{ duration: 0.5, type: "spring", delay: 0.2 }}
                        className="space-y-4 sm:space-y-6 md:space-y-8"
                    >
                        {/* Experience Card */}
                        <Card className="glass-effect border-white/10 shadow-cosmic-lg sm:shadow-cosmic-lg overflow-hidden">
                            <CardContent className="p-4 sm:p-6 md:p-8">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 md:mb-8">
                                    <h3 className="text-xl sm:text-2xl font-bold flex items-center gap-2 sm:gap-3 mb-2 sm:mb-0">
                                        <motion.div
                                            animate={{ rotate: [0, 360] }}
                                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                        >
                                            <Briefcase className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-cosmic-secondary" />
                                        </motion.div>
                                        <span className="text-gradient-accent text-lg sm:text-xl md:text-2xl">Development Journey</span>
                                    </h3>
                                    <div className="px-2 sm:px-3 py-1 rounded-full bg-gradient-to-r from-cosmic-accent/10 to-cosmic-primary/10">
                                        <span className="text-xs font-semibold text-cosmic-accent">TIMELINE</span>
                                    </div>
                                </div>

                                {/* Animated Timeline */}
                                <div className="space-y-6 md:space-y-8 relative">
                                    {/* Timeline Line */}
                                    <div className="absolute left-4 sm:left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cosmic-primary/30 via-cosmic-secondary/30 to-cosmic-accent/30" />

                                    {experiences.map((exp, index) => (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, x: 15 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.2 }}
                                            className="flex items-start relative"
                                        >
                                            {/* Timeline Dot */}
                                            <motion.div
                                                animate={{ scale: [1, 1.2, 1] }}
                                                transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                                                className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full ${exp.color === "border-l-cosmic-primary" ? "bg-gradient-to-r from-cosmic-primary/20 to-cosmic-primary/5" : exp.color === "border-l-cosmic-secondary" ? "bg-gradient-to-r from-cosmic-secondary/20 to-cosmic-secondary/5" : "bg-gradient-to-r from-cosmic-accent/20 to-cosmic-accent/5"} flex items-center justify-center mr-3 sm:mr-4 relative z-10`}
                                            >
                                                <div className="text-white">
                                                    {exp.icon}
                                                </div>
                                                <div className="absolute inset-0 rounded-full animate-ping opacity-20" />
                                            </motion.div>

                                            <div className="flex-1">
                                                <div className="flex items-center mb-1 sm:mb-2">
                                                    <span className="px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-gradient-to-r from-cosmic-primary/10 to-cosmic-secondary/10 text-cosmic-primary text-xs sm:text-sm font-bold mr-2 sm:mr-3">
                                                        {exp.year}
                                                    </span>
                                                </div>
                                                <h4 className="text-sm sm:text-base md:text-xl font-bold mb-1">{exp.role}</h4>
                                                <p className="text-xs sm:text-sm text-cosmic-text-secondary">{exp.place}</p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>

                                {/* Expertise Highlights */}
                                <div className="mt-6 sm:mt-8 md:mt-10 pt-6 sm:pt-8 border-t border-white/10">
                                    <h4 className="text-base sm:text-lg font-bold mb-4 sm:mb-6 flex items-center gap-2">
                                        <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-cosmic-accent" />
                                        Core Expertise
                                    </h4>
                                    <div className="grid grid-cols-2 gap-2 sm:gap-3">
                                        {expertiseAreas.map((point, index) => (
                                            <motion.div
                                                key={index}
                                                initial={{ opacity: 0, scale: 0.9 }}
                                                whileInView={{ opacity: 1, scale: 1 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: index * 0.1 }}
                                                whileHover={{ scale: 1.05 }}
                                                className="flex items-center gap-1 sm:gap-2 p-2 sm:p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all duration-300"
                                            >
                                                <div className={`${point.color}`}>
                                                    {point.icon}
                                                </div>
                                                <span className="text-xs sm:text-sm font-medium">{point.title}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Tech Focus Card with Glow Effect */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="relative"
                        >
                            <div className="absolute -inset-1 bg-gradient-to-r from-cosmic-primary/10 sm:from-cosmic-primary/20 via-cosmic-secondary/10 sm:via-cosmic-secondary/20 to-cosmic-accent/10 sm:to-cosmic-accent/20 rounded-lg sm:rounded-xl md:rounded-2xl blur-lg sm:blur-xl opacity-50 sm:opacity-70 animate-pulse-slow" />
                            <Card className="glass-effect border-white/10 shadow-cosmic-lg sm:shadow-cosmic-lg relative">
                                <CardContent className="p-4 sm:p-6">
                                    <h4 className="text-sm sm:text-base md:text-lg font-bold mb-3 sm:mb-4 flex items-center gap-2">
                                        <motion.div
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                        >
                                            <Rocket className="w-4 h-4 sm:w-5 sm:h-5 text-cosmic-accent" />
                                        </motion.div>
                                        Current Focus Stack
                                    </h4>
                                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                                        {["Next.js 15", "TypeScript 5", "Node.js 20", "PostgreSQL", "MongoDB", "Prisma 5", "React 18", "Redux Toolkit", "Tailwind CSS", "Express.js", "GraphQL", "AWS"].map((tech, index) => (
                                            <motion.span
                                                key={tech}
                                                initial={{ opacity: 0, scale: 0 }}
                                                whileInView={{ opacity: 1, scale: 1 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: index * 0.05 }}
                                                whileHover={{ scale: 1.1, y: -2 }}
                                                className="px-2 sm:px-3 py-1 sm:py-1.5 rounded-full glass-effect text-xs sm:text-sm font-medium hover:bg-gradient-to-r hover:from-cosmic-primary/20 hover:to-cosmic-secondary/20 transition-all duration-300 cursor-pointer border border-white/5"
                                            >
                                                {tech}
                                            </motion.span>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Philosophy Section with Enhanced Visuals - Responsive */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                    className="mt-8 sm:mt-12 md:mt-16 lg:mt-20"
                >
                    <Card className="glass-effect border-white/10 shadow-cosmic-lg sm:shadow-cosmic-lg overflow-hidden relative group">
                        {/* Animated Background Pattern */}
                        <div className="absolute inset-0 opacity-5 sm:opacity-10">
                            <div className="absolute inset-0" style={{
                                backgroundImage: `radial-gradient(circle at 25% 25%, rgba(108, 99, 255, 0.2) 0%, transparent 50%),
                                                  radial-gradient(circle at 75% 75%, rgba(54, 209, 220, 0.2) 0%, transparent 50%)`,
                            }} />
                        </div>

                        <CardContent className="p-6 sm:p-8 md:p-10 relative z-10">
                            <div className="text-center max-w-3xl mx-auto">
                                <motion.div
                                    animate={{ scale: [1, 1.1, 1] }}
                                    transition={{ duration: 3, repeat: Infinity }}
                                    className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-gradient-to-r from-cosmic-primary/20 to-cosmic-secondary/20 mb-4 sm:mb-6"
                                >
                                    <Target className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-cosmic-primary" />
                                </motion.div>

                                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 sm:mb-6">
                                    <span className="text-gradient-primary">Developer</span>{" "}
                                    <span className="text-gradient-accent">Philosophy</span>
                                </h3>

                                <p className="text-sm sm:text-base md:text-xl text-cosmic-text-secondary leading-relaxed mb-6 sm:mb-8">
                                    With <span className="text-cosmic-primary font-bold">3+ years</span> of intensive coding experience,
                                    I&apos;ve mastered both <span className="text-cosmic-secondary font-bold">MERN</span> and
                                    <span className="text-cosmic-accent font-bold"> PREN</span> stacks, building
                                    <span className="text-gradient-primary font-bold"> industry-standard systems</span> with complex architectures
                                    including <span className="text-cosmic-primary">multi-role authentication</span>,
                                    <span className="text-cosmic-secondary"> scalable APIs</span>, and
                                    <span className="text-cosmic-accent"> high-performance frontends</span>.
                                </p>

                                <div className="inline-flex items-center px-4 sm:px-5 py-2 sm:py-3 rounded-full bg-gradient-to-r from-cosmic-primary/10 to-cosmic-secondary/10 border border-cosmic-primary/20">
                                    <span className="text-xs sm:text-sm md:text-base text-cosmic-text font-semibold">
                                        Building Tomorrow&apos;s Web Today
                                    </span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </section>
    );
};

export default AboutSection;