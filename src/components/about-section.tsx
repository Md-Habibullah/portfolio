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
    BookOpen,
    Heart,
    Music,
    GamepadIcon,
    Users2,
    BrainCircuit,
    Target as TargetIcon,
    TrendingUp,
    Coffee,
    MessageSquare,
    Palette,
    Dumbbell
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const AboutSection = () => {
    const containerRef = useRef(null);
    const [activeTab, setActiveTab] = useState("journey");

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.2]);

    const stats = [
        { label: "Coding Journey", value: "5+", icon: <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />, color: "from-cosmic-primary to-cosmic-secondary" },
        { label: "Projects Built", value: "30+", icon: <Briefcase className="w-4 h-4 sm:w-5 sm:h-5" />, color: "from-cosmic-accent to-cosmic-primary" },
        { label: "Tech Stack", value: "15+", icon: <Code className="w-4 h-4 sm:w-5 sm:h-5" />, color: "from-cosmic-secondary to-cosmic-accent" },
        { label: "Focus Areas", value: "Full Stack", icon: <TargetIcon className="w-4 h-4 sm:w-5 sm:h-5" />, color: "from-cosmic-primary to-cosmic-accent" },
    ];

    const journeyTimeline = [
        {
            year: "2019",
            title: "The Beginning",
            description: "Started coding journey with HTML & CSS",
            icon: <Code2 className="w-4 h-4 sm:w-5 sm:h-5" />,
            color: "border-l-blue-500",
            gradient: "from-blue-500/10 via-blue-500/5 to-transparent"
        },
        {
            year: "2020",
            title: "Building Foundations",
            description: "Learned Bootstrap & JavaScript, built first projects",
            icon: <Layers className="w-4 h-4 sm:w-5 sm:h-5" />,
            color: "border-l-green-500",
            gradient: "from-green-500/10 via-green-500/5 to-transparent"
        },
        {
            year: "2021",
            title: "Formal Education",
            description: "Started Diploma in Computer Science & Engineering",
            icon: <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5" />,
            color: "border-l-purple-500",
            gradient: "from-purple-500/10 via-purple-500/5 to-transparent"
        },
        {
            year: "2022",
            title: "Frontend Mastery",
            description: "Mastered React & built complex frontend applications",
            icon: <Brain className="w-4 h-4 sm:w-5 sm:h-5" />,
            color: "border-l-cyan-500",
            gradient: "from-cyan-500/10 via-cyan-500/5 to-transparent"
        },
        {
            year: "2023",
            title: "Backend Development",
            description: "Learned Express, MongoDB, Firebase - Became Junior Developer",
            icon: <Database className="w-4 h-4 sm:w-5 sm:h-5" />,
            color: "border-l-orange-500",
            gradient: "from-orange-500/10 via-orange-500/5 to-transparent"
        },
        {
            year: "2024-2025",
            title: "Full Stack Evolution",
            description: "Mastered TypeScript, Redux, Next.js, PostgreSQL, Prisma & industry architecture",
            icon: <Rocket className="w-4 h-4 sm:w-5 sm:h-5" />,
            color: "border-l-cosmic-accent",
            gradient: "from-cosmic-accent/10 via-cosmic-accent/5 to-transparent"
        }
    ];

    const personalityTraits = [
        { icon: <BrainCircuit className="w-4 h-4 sm:w-5 sm:h-5" />, title: "Adaptable", desc: "Thrives in any environment", color: "text-blue-400" },
        { icon: <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5" />, title: "Selectively Social", desc: "Introvert/Extrovert balance", color: "text-purple-400" },
        { icon: <TargetIcon className="w-4 h-4 sm:w-5 sm:h-5" />, title: "Solution-Focused", desc: "Direct & effective communication", color: "text-green-400" },
        { icon: <Users2 className="w-4 h-4 sm:w-5 sm:h-5" />, title: "Team Player", desc: "Great with close colleagues", color: "text-cyan-400" },
        { icon: <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5" />, title: "Continuous Learner", desc: "Always improving skills", color: "text-orange-400" },
        { icon: <Coffee className="w-4 h-4 sm:w-5 sm:h-5" />, title: "Relaxed Professional", desc: "Calm under pressure", color: "text-yellow-400" },
    ];

    const hobbies = [
        { icon: <GamepadIcon className="w-5 h-5 sm:w-6 sm:h-6" />, title: "Gaming", desc: "Strategy & adventure games", color: "from-blue-500 to-cyan-500" },
        { icon: <Music className="w-5 h-5 sm:w-6 sm:h-6" />, title: "Music", desc: "All genres, coding companion", color: "from-purple-500 to-pink-500" },
        { icon: <Users2 className="w-5 h-5 sm:w-6 sm:h-6" />, title: "Socializing", desc: "Hangouts with close friends", color: "from-green-500 to-emerald-500" },
        { icon: <Palette className="w-5 h-5 sm:w-6 sm:h-6" />, title: "Tour", desc: "Traveling to new places", color: "from-orange-500 to-yellow-500" },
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
                            <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-cosmic-accent" />
                        </motion.div>
                        <span className="text-xs sm:text-sm md:text-base font-semibold tracking-wide">GET TO KNOW ME</span>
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
                            The Person
                        </span>
                        <br />
                        <span className="text-gradient-primary relative inline-block mt-1 sm:mt-2">
                            Behind The Code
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
                        A passionate developer who codes with <span className="text-cosmic-primary font-semibold">heart</span>,
                        solves problems with <span className="text-cosmic-secondary font-semibold">logic</span>, and
                        grows through <span className="text-cosmic-accent font-semibold">every challenge</span>.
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
                        </motion.div>
                    ))}
                </motion.div>

                {/* Main Content Grid - Responsive */}
                <div className="grid lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
                    {/* Left Column - Tabs Content */}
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
                                        { id: "journey", label: "My Journey", icon: <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4" /> },
                                        { id: "personality", label: "Personality", icon: <BrainCircuit className="w-3 h-3 sm:w-4 sm:h-4" /> },
                                        { id: "hobbies", label: "Hobbies", icon: <Heart className="w-3 h-3 sm:w-4 sm:h-4" /> }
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
                                        {/* Journey Tab */}
                                        {activeTab === "journey" && (
                                            <div className="space-y-6">
                                                <div className="p-4 sm:p-6 rounded-lg sm:rounded-xl bg-gradient-to-br from-cosmic-dark/50 to-cosmic-darker/50 border border-white/10">
                                                    <h4 className="text-lg sm:text-xl font-bold mb-4 flex items-center gap-3">
                                                        <TargetIcon className="w-5 h-5 sm:w-6 sm:h-6 text-cosmic-accent" />
                                                        My Programming Journey
                                                    </h4>
                                                    <p className="text-sm sm:text-base text-cosmic-text-secondary leading-relaxed mb-6">
                                                        My coding adventure began in <span className="text-cosmic-primary font-semibold">2019</span> with HTML and CSS.
                                                        What started as curiosity turned into passion, evolving through Bootstrap and JavaScript in <span className="text-cosmic-secondary font-semibold">2020</span>.
                                                    </p>
                                                    <p className="text-sm sm:text-base text-cosmic-text-secondary leading-relaxed mb-6">
                                                        In <span className="text-purple-400 font-semibold">2021</span>, I formalized my education with a Diploma in Computer Science & Engineering.
                                                        <span className="text-cyan-400 font-semibold"> 2022</span> was the year of React mastery, building complex frontend applications.
                                                    </p>
                                                    <p className="text-sm sm:text-base text-cosmic-text-secondary leading-relaxed">
                                                        <span className="text-orange-400 font-semibold">2023</span> marked my transition to full-stack with Express, MongoDB, and Firebase.
                                                        Now, I&apos;ve evolved into a <span className="text-cosmic-accent font-semibold">confident full-stack developer</span> mastering TypeScript, Next.js, PostgreSQL, Prisma, and industry-standard architectures.
                                                    </p>
                                                </div>

                                                <div className="space-y-4 sm:space-y-6">
                                                    {journeyTimeline.map((step, index) => (
                                                        <motion.div
                                                            key={index}
                                                            initial={{ opacity: 0, x: -15 }}
                                                            whileInView={{ opacity: 1, x: 0 }}
                                                            viewport={{ once: true }}
                                                            transition={{ delay: index * 0.1 }}
                                                            whileHover={{ scale: 1.02, y: -2 }}
                                                            className={`p-3 sm:p-4 rounded-lg sm:rounded-xl border-l-4 ${step.color} bg-gradient-to-r ${step.gradient}`}
                                                        >
                                                            <div className="flex items-start gap-3 sm:gap-4">
                                                                <div className="p-2 sm:p-3 rounded-full bg-white/10">
                                                                    {step.icon}
                                                                </div>
                                                                <div className="flex-1">
                                                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-1">
                                                                        <h5 className="text-base sm:text-lg font-bold">{step.title}</h5>
                                                                        <span className="px-2 sm:px-3 py-1 rounded-full bg-white/5 text-xs sm:text-sm font-medium mt-1 sm:mt-0">
                                                                            {step.year}
                                                                        </span>
                                                                    </div>
                                                                    <p className="text-sm text-cosmic-text-secondary">{step.description}</p>
                                                                </div>
                                                            </div>
                                                        </motion.div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {/* Personality Tab */}
                                        {activeTab === "personality" && (
                                            <div className="space-y-6">
                                                <div className="p-4 sm:p-6 rounded-lg sm:rounded-xl bg-gradient-to-br from-cosmic-dark/50 to-cosmic-darker/50 border border-white/10">
                                                    <h4 className="text-lg sm:text-xl font-bold mb-4 flex items-center gap-3">
                                                        <Users2 className="w-5 h-5 sm:w-6 sm:h-6 text-cosmic-primary" />
                                                        My Personality & Work Style
                                                    </h4>
                                                    <p className="text-sm sm:text-base text-cosmic-text-secondary leading-relaxed mb-4">
                                                        I&apos;m <span className="text-blue-400 font-semibold">selectively social</span> - an introvert with new people, but completely
                                                        extroverted with those I&apos;m close to. I don&apos;t shy away from conversations when needed,
                                                        but I don&apos;t initiate unnecessary small talk either.
                                                    </p>
                                                    <p className="text-sm sm:text-base text-cosmic-text-secondary leading-relaxed mb-4">
                                                        What defines me is my <span className="text-green-400 font-semibold">adaptability</span>. I can match any environment,
                                                        work with diverse teams, and thrive under different circumstances. I&apos;m not a public speaker,
                                                        but I communicate effectively one-on-one or in small groups.
                                                    </p>
                                                    <p className="text-sm sm:text-base text-cosmic-text-secondary leading-relaxed">
                                                        In work, I love <span className="text-orange-400 font-semibold">challenging projects</span> that push my limits and
                                                        teach me new things. Every obstacle is an opportunity to grow.
                                                    </p>
                                                </div>

                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                                                    {personalityTraits.map((trait, index) => (
                                                        <motion.div
                                                            key={trait.title}
                                                            initial={{ opacity: 0, y: 15 }}
                                                            animate={{ opacity: 1, y: 0 }}
                                                            transition={{ delay: index * 0.1 }}
                                                            whileHover={{ scale: 1.03, y: -3 }}
                                                            className="p-3 sm:p-4 rounded-lg sm:rounded-xl glass-effect border border-white/5"
                                                        >
                                                            <div className="flex items-start gap-2 sm:gap-3">
                                                                <div className={`p-1.5 sm:p-2 rounded-lg ${trait.color.replace('text-', 'bg-')}/10`}>
                                                                    <div className={trait.color}>
                                                                        {trait.icon}
                                                                    </div>
                                                                </div>
                                                                <div>
                                                                    <h4 className="text-sm sm:text-base font-semibold mb-1">{trait.title}</h4>
                                                                    <p className="text-xs sm:text-sm text-cosmic-text-secondary">{trait.desc}</p>
                                                                </div>
                                                            </div>
                                                        </motion.div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {/* Hobbies Tab */}
                                        {activeTab === "hobbies" && (
                                            <div className="space-y-6">
                                                <div className="p-4 sm:p-6 rounded-lg sm:rounded-xl bg-gradient-to-br from-cosmic-dark/50 to-cosmic-darker/50 border border-white/10">
                                                    <h4 className="text-lg sm:text-xl font-bold mb-4 flex items-center gap-3">
                                                        <GamepadIcon className="w-5 h-5 sm:w-6 sm:h-6 text-cosmic-secondary" />
                                                        Life Beyond Code
                                                    </h4>
                                                    <p className="text-sm sm:text-base text-cosmic-text-secondary leading-relaxed">
                                                        When I&apos;m not building digital solutions, you&apos;ll find me immersed in
                                                        <span className="text-blue-400 font-semibold"> gaming adventures</span>, discovering new
                                                        <span className="text-purple-400 font-semibold"> music</span> across all genres, or
                                                        <span className="text-green-400 font-semibold"> hanging out with close friends</span>.
                                                    </p>
                                                    <p className="text-sm sm:text-base text-cosmic-text-secondary leading-relaxed mt-4">
                                                        These activities recharge my creativity and keep me balanced.
                                                        Gaming teaches me strategy, music fuels my focus during coding sessions,
                                                        and social connections keep me grounded.
                                                    </p>
                                                </div>

                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                                                    {hobbies.map((hobby, index) => (
                                                        <motion.div
                                                            key={hobby.title}
                                                            initial={{ opacity: 0, scale: 0.9 }}
                                                            whileInView={{ opacity: 1, scale: 1 }}
                                                            viewport={{ once: true }}
                                                            transition={{ delay: index * 0.1 }}
                                                            whileHover={{ scale: 1.05, y: -5 }}
                                                            className="relative overflow-hidden rounded-xl sm:rounded-2xl group"
                                                        >
                                                            <div className={`absolute inset-0 bg-gradient-to-br ${hobby.color} opacity-20 group-hover:opacity-30 transition-opacity duration-300`} />
                                                            <div className="relative p-4 sm:p-6 glass-effect border border-white/10 h-full">
                                                                <div className="flex flex-col items-center text-center">
                                                                    <div className={`p-3 sm:p-4 rounded-full bg-gradient-to-br ${hobby.color} mb-3 sm:mb-4`}>
                                                                        {hobby.icon}
                                                                    </div>
                                                                    <h4 className="text-base sm:text-lg font-bold mb-1 sm:mb-2">{hobby.title}</h4>
                                                                    <p className="text-xs sm:text-sm text-cosmic-text-secondary">{hobby.desc}</p>
                                                                </div>
                                                            </div>
                                                        </motion.div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </motion.div>
                                </AnimatePresence>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Right Column - Additional Info */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-30px" }}
                        transition={{ duration: 0.5, type: "spring", delay: 0.2 }}
                        className="space-y-4 sm:space-y-6 md:space-y-8"
                    >
                        {/* Personal Info Card */}
                        <Card className="glass-effect border-white/10 shadow-cosmic-lg sm:shadow-cosmic-lg overflow-hidden">
                            <CardContent className="p-4 sm:p-6 md:p-8">
                                <div className="flex items-center justify-between mb-6 md:mb-8">
                                    <h3 className="text-xl sm:text-2xl font-bold flex items-center gap-2 sm:gap-3">
                                        <motion.div
                                            animate={{ rotate: [0, 360] }}
                                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                        >
                                            <Users2 className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-cosmic-primary" />
                                        </motion.div>
                                        <span className="text-gradient-primary text-lg sm:text-xl md:text-2xl">Personal Info</span>
                                    </h3>
                                </div>

                                <div className="space-y-4 sm:space-y-6">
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

                                    <motion.div
                                        whileHover={{ scale: 1.02, y: -2 }}
                                        className="flex items-center p-3 sm:p-4 rounded-lg sm:rounded-xl bg-gradient-to-r from-cosmic-accent/5 to-transparent border border-cosmic-accent/10"
                                    >
                                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-r from-cosmic-accent/20 to-cosmic-primary/20 flex items-center justify-center mr-3 sm:mr-4">
                                            <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-cosmic-accent" />
                                        </div>
                                        <div>
                                            <p className="text-xs sm:text-sm text-cosmic-text-secondary">Education</p>
                                            <p className="text-sm sm:text-base md:text-lg font-semibold">Diploma in CSE</p>
                                            <p className="text-xs text-cosmic-text-secondary/70">Rangpur Polytechnic Institute</p>
                                        </div>
                                    </motion.div>
                                </div>

                                {/* Current Focus */}
                                <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-white/10">
                                    <h4 className="text-base sm:text-lg font-bold mb-3 sm:mb-4 flex items-center gap-2">
                                        <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-cosmic-accent" />
                                        What I Love in Work
                                    </h4>
                                    <p className="text-sm text-cosmic-text-secondary mb-3">
                                        I thrive on <span className="text-cosmic-primary font-semibold">challenges</span> that push my boundaries.
                                        Each new problem is an opportunity to learn and grow.
                                    </p>
                                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                                        {["Complex Problems", "Learning Opportunities", "Innovative Solutions", "Technical Challenges"].map((item, index) => (
                                            <motion.span
                                                key={item}
                                                initial={{ opacity: 0, scale: 0 }}
                                                whileInView={{ opacity: 1, scale: 1 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: index * 0.1 }}
                                                whileHover={{ scale: 1.1, y: -2 }}
                                                className="px-2 sm:px-3 py-1 sm:py-1.5 rounded-full glass-effect text-xs sm:text-sm font-medium hover:bg-gradient-to-r hover:from-cosmic-primary/20 hover:to-cosmic-secondary/20 transition-all duration-300 cursor-pointer border border-white/5"
                                            >
                                                {item}
                                            </motion.span>
                                        ))}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Philosophy Card */}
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
                                    <div className="flex items-center justify-between mb-3 sm:mb-4">
                                        <h4 className="text-sm sm:text-base md:text-lg font-bold flex items-center gap-2">
                                            <motion.div
                                                animate={{ rotate: 360 }}
                                                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                            >
                                                <TargetIcon className="w-4 h-4 sm:w-5 sm:h-5 text-cosmic-primary" />
                                            </motion.div>
                                            Development Philosophy
                                        </h4>
                                    </div>

                                    <div className="space-y-3 sm:space-y-4">
                                        <div className="flex items-start gap-2 sm:gap-3">
                                            <div className="p-1.5 sm:p-2 rounded-full bg-gradient-to-r from-cosmic-primary/20 to-cosmic-secondary/20 mt-0.5">
                                                <Code2 className="w-3 h-3 sm:w-4 sm:h-4 text-cosmic-primary" />
                                            </div>
                                            <p className="text-xs sm:text-sm text-cosmic-text-secondary">
                                                <span className="text-white font-medium">Code with Purpose:</span> Every line should solve real problems
                                            </p>
                                        </div>

                                        <div className="flex items-start gap-2 sm:gap-3">
                                            <div className="p-1.5 sm:p-2 rounded-full bg-gradient-to-r from-cosmic-secondary/20 to-cosmic-accent/20 mt-0.5">
                                                <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 text-cosmic-secondary" />
                                            </div>
                                            <p className="text-xs sm:text-sm text-cosmic-text-secondary">
                                                <span className="text-white font-medium">Learn Constantly:</span> Technology evolves, and so should I
                                            </p>
                                        </div>

                                        <div className="flex items-start gap-2 sm:gap-3">
                                            <div className="p-1.5 sm:p-2 rounded-full bg-gradient-to-r from-cosmic-accent/20 to-cosmic-primary/20 mt-0.5">
                                                <Shield className="w-3 h-3 sm:w-4 sm:h-4 text-cosmic-accent" />
                                            </div>
                                            <p className="text-xs sm:text-sm text-cosmic-text-secondary">
                                                <span className="text-white font-medium">Build for Impact:</span> Create solutions that matter
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>

                        {/* Quick Facts */}
                        <Card className="glass-effect border-white/10 shadow-cosmic-lg sm:shadow-cosmic-lg">
                            <CardContent className="p-4 sm:p-6">
                                <h4 className="text-sm sm:text-base md:text-lg font-bold mb-3 sm:mb-4 flex items-center gap-2">
                                    <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-cosmic-accent" />
                                    Quick Facts About Me
                                </h4>
                                <ul className="space-y-2 sm:space-y-3">
                                    {[
                                        "Started coding at 15 years old",
                                        "Self-taught most advanced technologies",
                                        "Love clean, maintainable code",
                                        "Believe in work-life balance",
                                        "Always curious about new tech",
                                        "Value deep work over busy work"
                                    ].map((fact, index) => (
                                        <motion.li
                                            key={fact}
                                            initial={{ opacity: 0, x: -10 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.05 }}
                                            className="flex items-center gap-2 text-xs sm:text-sm text-cosmic-text-secondary"
                                        >
                                            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gradient-to-r from-cosmic-primary to-cosmic-secondary" />
                                            {fact}
                                        </motion.li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>

                {/* Final Quote Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                    className="mt-8 sm:mt-12 md:mt-16 lg:mt-20"
                >
                    <Card className="glass-effect border-white/10 shadow-cosmic-lg sm:shadow-cosmic-lg overflow-hidden relative group">
                        <CardContent className="p-6 sm:p-8 md:p-10 relative z-10">
                            <div className="text-center max-w-3xl mx-auto">
                                <motion.div
                                    animate={{ scale: [1, 1.1, 1] }}
                                    transition={{ duration: 3, repeat: Infinity }}
                                    className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-gradient-to-r from-cosmic-primary/20 to-cosmic-secondary/20 mb-4 sm:mb-6"
                                >
                                    <Quote className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-cosmic-primary" />
                                </motion.div>

                                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 sm:mb-6">
                                    <span className="text-gradient-primary">My Mantra</span>
                                </h3>

                                <p className="text-sm sm:text-base md:text-xl text-cosmic-text-secondary leading-relaxed mb-6 sm:mb-8 italic">
                                    Code is not just about making things work—it&apos;s about creating solutions that make life better,
                                    learning with every challenge, and growing with every line written.
                                </p>

                                <div className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-3 rounded-full bg-gradient-to-r from-cosmic-primary/10 to-cosmic-secondary/10 border border-cosmic-primary/20">
                                    <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-cosmic-accent" />
                                    <span className="text-xs sm:text-sm md:text-base text-cosmic-text font-semibold">
                                        Passionate Developer • Continuous Learner • Problem Solver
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

// Add missing Quote icon component
const Quote = ({ className }: { className?: string }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
    </svg>
);

export default AboutSection;