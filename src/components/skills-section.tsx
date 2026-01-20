/* eslint-disable @typescript-eslint/no-explicit-any */
// components/skills-section.tsx
"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import {
    Code2, Database, Server, Layout, Cloud, Shield, Cpu,
    Zap, Terminal, GitBranch, Lock, Layers, Wrench,
    ChevronRight, Star, Sparkles, Brain, Rocket,
    Menu, X, Smartphone, Monitor
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

// ================== MOBILE UI COMPONENTS ==================

interface MobileCategoryCardsProps {
    skillCategories: Array<{
        icon: React.ReactNode;
        title: string;
        mobileTitle: string;
        description: string;
        skills: Array<{
            name: string;
            level: number;
            color: string;
            icon: React.ReactNode;
            projects: number;
        }>;
    }>;
    activeCategory: number;
    setActiveCategory: (index: number) => void;
    mobileMenuOpen: boolean;
    setMobileMenuOpen: (open: boolean) => void;
    animatedItems: { [key: string]: boolean };
    handleDistributionClick: (catIndex: number, categoryTitle: string) => void;
    getCategoryProgress: (category: any) => number;
    getProficiencyLevel: (average: number) => string;
}

const MobileCategoryCards = ({
    skillCategories,
    activeCategory,
    setActiveCategory,
    mobileMenuOpen,
    setMobileMenuOpen,
    animatedItems,
    handleDistributionClick,
    getCategoryProgress,
    getProficiencyLevel
}: MobileCategoryCardsProps) => (
    <div className="lg:hidden">
        {/* Mobile Category Selection */}
        <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold">Categories</h3>
                <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="p-2 rounded-lg glass-effect border border-white/10"
                >
                    {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
            </div>

            {mobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mb-6"
                >
                    <div className="grid grid-cols-2 gap-2">
                        {skillCategories.map((category, index) => (
                            <button
                                key={category.title}
                                onClick={() => {
                                    setActiveCategory(index);
                                    setMobileMenuOpen(false);
                                }}
                                className={`p-3 rounded-xl flex flex-col items-center justify-center transition-all ${activeCategory === index
                                    ? 'bg-gradient-to-r from-cosmic-primary/20 to-cosmic-secondary/20 border border-cosmic-primary/30'
                                    : 'glass-effect border border-white/10'
                                    }`}
                            >
                                <div className={`p-2 rounded-full mb-2 ${activeCategory === index
                                    ? 'bg-gradient-to-r from-cosmic-primary to-cosmic-secondary'
                                    : 'bg-white/5'
                                    }`}>
                                    {category.icon}
                                </div>
                                <span className="text-sm font-medium">{category.mobileTitle}</span>
                            </button>
                        ))}
                    </div>
                </motion.div>
            )}
        </div>

        {/* Current Category Card - Mobile */}
        <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mb-6"
        >
            <Card className="glass-effect border-white/10 shadow-cosmic">
                <CardContent className="p-5">
                    <div className="flex items-center mb-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cosmic-primary/30 to-cosmic-secondary/30 flex items-center justify-center mr-3">
                            {skillCategories[activeCategory].icon}
                        </div>
                        <div>
                            <h3 className="text-lg font-bold">{skillCategories[activeCategory].title}</h3>
                            <p className="text-sm text-cosmic-text-secondary">
                                {skillCategories[activeCategory].description}
                            </p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        {skillCategories[activeCategory].skills.map((skill, index) => (
                            <div key={skill.name} className="relative">
                                <div className="flex justify-between items-center mb-2">
                                    <div className="flex items-center gap-2">
                                        <div className={`p-1.5 rounded-lg bg-gradient-to-r ${skill.color} bg-opacity-20`}>
                                            {skill.icon}
                                        </div>
                                        <span className="font-medium text-sm">{skill.name}</span>
                                    </div>
                                    <span className="text-sm font-bold bg-gradient-to-r from-cosmic-secondary to-cosmic-accent bg-clip-text text-transparent">
                                        {skill.level}%
                                    </span>
                                </div>

                                <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${skill.level}%` }}
                                        transition={{ duration: 1, delay: index * 0.1 }}
                                        className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </motion.div>

        {/* Skills Distribution - Mobile */}
        <Card className="glass-effect border-white/10 shadow-cosmic mb-6">
            <CardContent className="p-5">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold">Skills Overview</h3>
                    <Smartphone className="w-5 h-5 text-cosmic-accent" />
                </div>

                <div className="space-y-4">
                    {skillCategories.map((category, catIndex) => {
                        const categoryAverage = getCategoryProgress(category);
                        const categoryValue = Math.round(categoryAverage);
                        const isAnimating = animatedItems[category.title];

                        return (
                            <button
                                key={category.title}
                                onClick={() => handleDistributionClick(catIndex, category.title)}
                                className="w-full p-3 rounded-lg hover:bg-white/5 transition-colors text-left relative overflow-hidden"
                            >
                                {isAnimating && (
                                    <motion.div
                                        initial={{ width: "0%" }}
                                        animate={{ width: "100%" }}
                                        transition={{ duration: 0.6 }}
                                        className="absolute inset-0 bg-gradient-to-r from-cosmic-primary/10 to-cosmic-secondary/10"
                                    />
                                )}

                                <div className="flex items-center justify-between relative z-10">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-cosmic-primary/20 to-cosmic-secondary/20 flex items-center justify-center">
                                            {category.icon}
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-sm">{category.mobileTitle}</h4>
                                            <p className="text-xs text-cosmic-text-secondary">
                                                {getProficiencyLevel(categoryAverage)}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <div className="w-16 h-1.5 rounded-full bg-white/10 overflow-hidden relative">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: isAnimating ? "100%" : `${categoryValue}%` }}
                                                transition={{ duration: 0.6 }}
                                                className="absolute h-full bg-gradient-to-r from-cosmic-primary to-cosmic-secondary rounded-full"
                                            />
                                        </div>
                                        <span className="text-sm font-medium bg-gradient-to-r from-cosmic-secondary to-cosmic-accent bg-clip-text text-transparent">
                                            {categoryValue}%
                                        </span>
                                    </div>
                                </div>
                            </button>
                        );
                    })}
                </div>

                {/* Mobile Stats */}
                <div className="mt-6 pt-4 border-t border-white/10">
                    <h4 className="text-sm font-bold mb-3">Summary</h4>
                    <div className="grid grid-cols-2 gap-3">
                        <div className="text-center p-3 rounded-lg bg-white/5">
                            <div className="text-lg font-bold bg-gradient-to-r from-cosmic-primary to-cosmic-secondary bg-clip-text text-transparent">
                                90+
                            </div>
                            <div className="text-xs text-cosmic-text-secondary">Avg Skill</div>
                        </div>
                        <div className="text-center p-3 rounded-lg bg-white/5">
                            <div className="text-lg font-bold bg-gradient-to-r from-cosmic-accent to-cosmic-primary bg-clip-text text-transparent">
                                30+
                            </div>
                            <div className="text-xs text-cosmic-text-secondary">Projects</div>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>

        {/* Stack Cards - Mobile */}
        <div className="space-y-4">
            <Card className="glass-effect border border-cosmic-primary/20 shadow-cosmic">
                <CardContent className="p-5">
                    <div className="flex items-center mb-4">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-500/20 to-cyan-400/20 flex items-center justify-center mr-3">
                            <Code2 className="w-5 h-5 text-blue-400" />
                        </div>
                        <div>
                            <h4 className="font-bold text-gradient-primary">MERN Stack</h4>
                            <p className="text-xs text-cosmic-text-secondary">JavaScript Full Stack</p>
                        </div>
                    </div>
                    <div className="space-y-2">
                        {["MongoDB", "Express.js", "React.js", "Node.js"].map((tech) => (
                            <div key={tech} className="flex items-center text-sm">
                                <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-400 to-cyan-300 mr-2" />
                                {tech}
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            <Card className="glass-effect border border-cosmic-accent/20 shadow-cosmic">
                <CardContent className="p-5">
                    <div className="flex items-center mb-4">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-400/20 flex items-center justify-center mr-3">
                            <Database className="w-5 h-5 text-purple-400" />
                        </div>
                        <div>
                            <h4 className="font-bold text-gradient-accent">PREN Stack</h4>
                            <p className="text-xs text-cosmic-text-secondary">TypeScript Full Stack</p>
                        </div>
                    </div>
                    <div className="space-y-2">
                        {["PostgreSQL", "React.js", "Express.js", "Node.js"].map((tech) => (
                            <div key={tech} className="flex items-center text-sm">
                                <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-purple-400 to-pink-300 mr-2" />
                                {tech}
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
);

// ================== DESKTOP UI COMPONENTS ==================

interface DesktopLayoutProps {
    skillCategories: Array<{
        icon: React.ReactNode;
        title: string;
        mobileTitle: string;
        description: string;
        skills: Array<{
            name: string;
            level: number;
            color: string;
            icon: React.ReactNode;
            projects: number;
        }>;
    }>;
    activeCategory: number;
    setActiveCategory: (index: number) => void;
    hoveredSkill: string | null;
    setHoveredSkill: (skill: string | null) => void;
    animatedItems: { [key: string]: boolean };
    handleDistributionClick: (catIndex: number, categoryTitle: string) => void;
    getCategoryProgress: (category: any) => number;
    getProficiencyLevel: (average: number) => string;
}

const DesktopLayout = ({
    skillCategories,
    activeCategory,
    setActiveCategory,
    hoveredSkill,
    setHoveredSkill,
    animatedItems,
    handleDistributionClick,
    getCategoryProgress,
    getProficiencyLevel
}: DesktopLayoutProps) => (
    <div className="hidden lg:block">
        {/* Desktop Header */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
            {skillCategories.map((category, index) => (
                <motion.button
                    key={category.title}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveCategory(index)}
                    className={`px-6 py-3 rounded-2xl font-medium transition-all duration-300 flex items-center gap-3 ${activeCategory === index
                        ? 'bg-gradient-to-r from-cosmic-primary/20 to-cosmic-secondary/20 border border-cosmic-primary/30 text-white shadow-cosmic'
                        : 'glass-effect border border-white/10 text-cosmic-text-secondary hover:border-cosmic-primary/20'
                        }`}
                >
                    <div className={`p-2 rounded-full ${activeCategory === index
                        ? 'bg-gradient-to-r from-cosmic-primary to-cosmic-secondary'
                        : 'bg-white/5'
                        }`}>
                        {category.icon}
                    </div>
                    <span>{category.title}</span>
                    {activeCategory === index && (
                        <ChevronRight className="w-4 h-4" />
                    )}
                </motion.button>
            ))}
        </div>

        {/* Desktop Main Content */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {/* Selected Category Details */}
            <motion.div
                key={activeCategory}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
            >
                <Card className="glass-effect border-white/10 shadow-cosmic-xl h-full">
                    <CardContent className="p-8">
                        <div className="flex items-start justify-between mb-8">
                            <div>
                                <div className="flex items-center mb-4">
                                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cosmic-primary/30 to-cosmic-secondary/30 flex items-center justify-center mr-4 backdrop-blur-sm">
                                        {skillCategories[activeCategory].icon}
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold">{skillCategories[activeCategory].title}</h3>
                                        <p className="text-cosmic-text-secondary mt-1">
                                            {skillCategories[activeCategory].description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                className="text-cosmic-primary"
                            >
                                <Star className="w-6 h-6" />
                            </motion.div>
                        </div>

                        <div className="space-y-6">
                            {skillCategories[activeCategory].skills.map((skill, index) => (
                                <motion.div
                                    key={skill.name}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    onMouseEnter={() => setHoveredSkill(skill.name)}
                                    onMouseLeave={() => setHoveredSkill(null)}
                                    className="relative group"
                                >
                                    <div className="flex justify-between items-center mb-3">
                                        <div className="flex items-center gap-3">
                                            <div className={`p-2 rounded-lg bg-gradient-to-r ${skill.color} bg-opacity-20`}>
                                                {skill.icon}
                                            </div>
                                            <div>
                                                <h4 className="font-semibold">{skill.name}</h4>
                                                <div className="flex items-center gap-2">
                                                    <div className="flex">
                                                        {[...Array(5)].map((_, i) => (
                                                            <div
                                                                key={i}
                                                                className={`w-1.5 h-1.5 rounded-full mx-0.5 ${i < Math.floor(skill.level / 20)
                                                                    ? `bg-gradient-to-r ${skill.color}`
                                                                    : 'bg-white/10'
                                                                    }`}
                                                            />
                                                        ))}
                                                    </div>
                                                    <span className="text-xs text-cosmic-text-secondary">
                                                        {skill.projects}+ projects
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <span className="text-lg font-bold bg-gradient-to-r from-cosmic-secondary to-cosmic-accent bg-clip-text text-transparent">
                                            {skill.level}%
                                        </span>
                                    </div>

                                    <div className="relative h-2 rounded-full bg-white/5 overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${skill.level}%` }}
                                            transition={{ duration: 1, delay: index * 0.1 }}
                                            className={`absolute h-full rounded-full bg-gradient-to-r ${skill.color} ${hoveredSkill === skill.name ? 'shadow-lg shadow-current/30' : ''
                                                }`}
                                        />
                                        {hoveredSkill === skill.name && (
                                            <motion.div
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                                            />
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </motion.div>

            {/* All Skills Overview */}
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
            >
                <Card className="glass-effect border-white/10 shadow-cosmic-xl h-full">
                    <CardContent className="p-8">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-2xl font-bold">Skills Distribution</h3>
                            <Monitor className="w-6 h-6 text-cosmic-accent" />
                        </div>

                        <div className="space-y-6">
                            {skillCategories.map((category, catIndex) => {
                                const categoryAverage = getCategoryProgress(category);
                                const categoryValue = Math.round(categoryAverage);
                                const isAnimating = animatedItems[category.title];

                                return (
                                    <motion.div
                                        key={category.title}
                                        whileHover={{ scale: 1.02, x: 5 }}
                                        className="flex items-center justify-between p-4 rounded-xl hover:bg-white/5 transition-all cursor-pointer relative overflow-hidden"
                                        onClick={() => handleDistributionClick(catIndex, category.title)}
                                    >
                                        {isAnimating && (
                                            <motion.div
                                                initial={{ width: "0%" }}
                                                animate={{ width: "100%" }}
                                                transition={{ duration: 0.6, ease: "easeOut" }}
                                                className="absolute inset-0 bg-gradient-to-r from-cosmic-primary/10 to-cosmic-secondary/10"
                                                style={{ zIndex: 0 }}
                                            />
                                        )}

                                        {isAnimating && (
                                            <motion.div
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                transition={{ duration: 0.3 }}
                                                className="absolute inset-0 bg-gradient-to-r from-cosmic-primary/5 via-cosmic-secondary/5 to-transparent blur-sm"
                                                style={{ zIndex: 0 }}
                                            />
                                        )}

                                        <div className="flex items-center gap-4 relative z-10">
                                            <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-cosmic-primary/20 to-cosmic-secondary/20 flex items-center justify-center">
                                                {category.icon}
                                            </div>
                                            <div>
                                                <h4 className="font-semibold">{category.title}</h4>
                                                <p className="text-sm text-cosmic-text-secondary">
                                                    {category.skills.length} skills • {getProficiencyLevel(categoryAverage)}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2 relative z-10">
                                            <div className="w-24 h-2 rounded-full bg-white/10 overflow-hidden relative">
                                                <div className="absolute inset-0 bg-gradient-to-r from-cosmic-primary/20 to-cosmic-secondary/20" />

                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={isAnimating ?
                                                        {
                                                            width: "100%",
                                                            transition: {
                                                                duration: 0.6,
                                                                ease: "easeOut"
                                                            }
                                                        } :
                                                        {
                                                            width: `${categoryValue}%`,
                                                            transition: {
                                                                duration: 0.8,
                                                                delay: catIndex * 0.1
                                                            }
                                                        }
                                                    }
                                                    className="absolute h-full bg-gradient-to-r from-cosmic-primary to-cosmic-secondary rounded-full"
                                                    style={{ zIndex: 1 }}
                                                />

                                                {isAnimating && (
                                                    <motion.div
                                                        initial={{ x: "-100%" }}
                                                        animate={{ x: "100%" }}
                                                        transition={{ duration: 0.6, ease: "easeInOut" }}
                                                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                                                        style={{ zIndex: 2 }}
                                                    />
                                                )}
                                            </div>

                                            <motion.div
                                                animate={isAnimating ?
                                                    {
                                                        scale: [1, 1.2, 1],
                                                        transition: { duration: 0.6 }
                                                    } : {}
                                                }
                                                className="flex items-center"
                                            >
                                                <span className="text-sm font-medium bg-gradient-to-r from-cosmic-secondary to-cosmic-accent bg-clip-text text-transparent">
                                                    {categoryValue}%
                                                </span>
                                                <ChevronRight className="w-4 h-4 text-cosmic-text-secondary ml-2" />
                                            </motion.div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>

                        {/* Proficiency Stats */}
                        <div className="mt-10 pt-8 border-t border-white/10">
                            <h4 className="text-xl font-bold mb-4">Proficiency Summary</h4>
                            <div className="grid grid-cols-3 gap-4">
                                {[
                                    { label: "Frontend", value: "Expert", color: "from-blue-500 to-cyan-400" },
                                    { label: "Backend", value: "Advanced", color: "from-green-500 to-emerald-400" },
                                    { label: "Full Stack", value: "Master", color: "from-purple-500 to-pink-400" },
                                ].map((stat, index) => (
                                    <motion.div
                                        key={stat.label}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        className="text-center p-4 rounded-xl bg-white/5"
                                    >
                                        <div className={`text-2xl font-bold mb-1 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                                            {stat.value}
                                        </div>
                                        <div className="text-sm text-cosmic-text-secondary">{stat.label}</div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>
        </div>

        {/* Stack Showcase - Desktop */}
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
        >
            <Card className="glass-effect border-white/10 shadow-cosmic-xl overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cosmic-primary/20 to-cosmic-accent/20 rounded-full blur-3xl" />
                <CardContent className="p-8 relative">
                    <div className="text-center mb-10">
                        <motion.h3
                            className="text-3xl font-bold mb-4"
                            whileInView={{ opacity: 1, y: 0 }}
                            initial={{ opacity: 0, y: 20 }}
                            viewport={{ once: true }}
                        >
                            Full Stack Architecture
                        </motion.h3>
                        <p className="text-cosmic-text-secondary max-w-2xl mx-auto">
                            Production-proven technology stacks for scalable applications
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {/* MERN Stack */}
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            className="relative group"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-cosmic-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            <div className="relative p-6 rounded-2xl border border-cosmic-primary/20 bg-gradient-to-br from-white/5 to-transparent">
                                <div className="flex items-center mb-6">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-500/20 to-cyan-400/20 flex items-center justify-center mr-4">
                                        <Code2 className="w-6 h-6 text-blue-400" />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-gradient-primary">MERN Stack</h4>
                                        <p className="text-sm text-cosmic-text-secondary">JavaScript Full Stack</p>
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    {["MongoDB", "Express.js", "React.js", "Node.js", "Mongoose", "Redux"].map((tech, index) => (
                                        <motion.div
                                            key={tech}
                                            initial={{ opacity: 0, x: -10 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.05 }}
                                            viewport={{ once: true }}
                                            className="flex items-center p-3 rounded-lg hover:bg-white/5 transition-colors"
                                        >
                                            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-400/20 flex items-center justify-center mr-3">
                                                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-400 to-cyan-300" />
                                            </div>
                                            <span className="font-medium">{tech}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        {/* PREN Stack */}
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            className="relative group"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-cosmic-accent/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            <div className="relative p-6 rounded-2xl border border-cosmic-accent/20 bg-gradient-to-br from-white/5 to-transparent">
                                <div className="flex items-center mb-6">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-400/20 flex items-center justify-center mr-4">
                                        <Database className="w-6 h-6 text-purple-400" />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-gradient-accent">PREN Stack</h4>
                                        <p className="text-sm text-cosmic-text-secondary">TypeScript Full Stack</p>
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    {["PostgreSQL", "React.js", "Express.js", "Node.js", "Prisma", "Next.js"].map((tech, index) => (
                                        <motion.div
                                            key={tech}
                                            initial={{ opacity: 0, x: -10 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.05 }}
                                            viewport={{ once: true }}
                                            className="flex items-center p-3 rounded-lg hover:bg-white/5 transition-colors"
                                        >
                                            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-400/20 flex items-center justify-center mr-3">
                                                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-400 to-pink-300" />
                                            </div>
                                            <span className="font-medium">{tech}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Stack Comparison */}
                    <div className="mt-10 pt-8 border-t border-white/10 text-center">
                        <p className="text-cosmic-text-secondary">
                            <span className="text-cosmic-primary font-semibold">8+</span> production applications built •
                            <span className="text-cosmic-secondary font-semibold"> 95%</span> code coverage •
                            <span className="text-cosmic-accent font-semibold"> 99.9%</span> uptime
                        </p>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    </div>
);

// ================== MAIN COMPONENT ==================

const SkillsSection = () => {
    const [activeCategory, setActiveCategory] = useState(0);
    const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
    const [animatedItems, setAnimatedItems] = useState<{ [key: string]: boolean }>({});
    const [isMobile, setIsMobile] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // Check screen size
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 1024);
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);

        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const skillCategories = [
        {
            icon: <Layout className="w-6 h-6 lg:w-8 lg:h-8" />,
            title: "Frontend Development",
            mobileTitle: "Frontend",
            description: "Modern UI/UX with cutting-edge frameworks",
            skills: [
                {
                    name: "React.js",
                    level: 95,
                    color: "from-blue-500 to-cyan-400",
                    icon: <Code2 className="w-4 h-4" />,
                    projects: 12
                },
                {
                    name: "Next.js",
                    level: 90,
                    color: "from-gray-800 to-gray-600",
                    icon: <Zap className="w-4 h-4" />,
                    projects: 8
                },
                {
                    name: "TypeScript",
                    level: 88,
                    color: "from-blue-600 to-blue-400",
                    icon: <Terminal className="w-4 h-4" />,
                    projects: 10
                },
                {
                    name: "Tailwind CSS",
                    level: 95,
                    color: "from-teal-500 to-cyan-400",
                    icon: <Layers className="w-4 h-4" />,
                    projects: 15
                },
                {
                    name: "Redux Toolkit",
                    level: 85,
                    color: "from-purple-600 to-pink-500",
                    icon: <Brain className="w-4 h-4" />,
                    projects: 6
                },
            ]
        },
        {
            icon: <Server className="w-6 h-6 lg:w-8 lg:h-8" />,
            title: "Backend Development",
            mobileTitle: "Backend",
            description: "Robust server-side solutions",
            skills: [
                {
                    name: "Node.js",
                    level: 92,
                    color: "from-green-600 to-emerald-400",
                    icon: <Server className="w-4 h-4" />,
                    projects: 10
                },
                {
                    name: "Express.js",
                    level: 90,
                    color: "from-gray-700 to-gray-500",
                    icon: <Code2 className="w-4 h-4" />,
                    projects: 8
                },
                {
                    name: "REST APIs",
                    level: 94,
                    color: "from-indigo-600 to-purple-500",
                    icon: <Terminal className="w-4 h-4" />,
                    projects: 12
                },
                {
                    name: "GraphQL",
                    level: 80,
                    color: "from-pink-600 to-rose-500",
                    icon: <GitBranch className="w-4 h-4" />,
                    projects: 4
                },
                {
                    name: "Microservices",
                    level: 82,
                    color: "from-orange-500 to-yellow-400",
                    icon: <Cloud className="w-4 h-4" />,
                    projects: 3
                },
            ]
        },
        {
            icon: <Database className="w-6 h-6 lg:w-8 lg:h-8" />,
            title: "Database & ORM",
            mobileTitle: "Database",
            description: "Data modeling and optimization",
            skills: [
                {
                    name: "MongoDB",
                    level: 88,
                    color: "from-green-500 to-emerald-400",
                    icon: <Database className="w-4 h-4" />,
                    projects: 9
                },
                {
                    name: "PostgreSQL",
                    level: 85,
                    color: "from-blue-700 to-blue-500",
                    icon: <Database className="w-4 h-4" />,
                    projects: 7
                },
                {
                    name: "Prisma",
                    level: 87,
                    color: "from-gray-800 to-gray-600",
                    icon: <Wrench className="w-4 h-4" />,
                    projects: 5
                },
                {
                    name: "Redis",
                    level: 75,
                    color: "from-red-700 to-red-500",
                    icon: <Zap className="w-4 h-4" />,
                    projects: 3
                },
                {
                    name: "Mongoose",
                    level: 90,
                    color: "from-red-600 to-orange-500",
                    icon: <Code2 className="w-4 h-4" />,
                    projects: 8
                },
            ]
        },
        {
            icon: <Cloud className="w-6 h-6 lg:w-8 lg:h-8" />,
            title: "DevOps & Cloud",
            mobileTitle: "DevOps",
            description: "Deployment and infrastructure",
            skills: [
                {
                    name: "Docker",
                    level: 80,
                    color: "from-blue-600 to-cyan-400",
                    icon: <Cloud className="w-4 h-4" />,
                    projects: 6
                },
                {
                    name: "AWS",
                    level: 75,
                    color: "from-orange-600 to-yellow-500",
                    icon: <Cloud className="w-4 h-4" />,
                    projects: 4
                },
                {
                    name: "Git",
                    level: 95,
                    color: "from-orange-700 to-red-500",
                    icon: <GitBranch className="w-4 h-4" />,
                    projects: 15
                },
                {
                    name: "CI/CD",
                    level: 78,
                    color: "from-green-600 to-teal-400",
                    icon: <Zap className="w-4 h-4" />,
                    projects: 5
                },
                {
                    name: "Nginx",
                    level: 70,
                    color: "from-green-700 to-green-500",
                    icon: <Server className="w-4 h-4" />,
                    projects: 3
                },
            ]
        },
        {
            icon: <Shield className="w-6 h-6 lg:w-8 lg:h-8" />,
            title: "Security & Auth",
            mobileTitle: "Security",
            description: "Secure authentication systems",
            skills: [
                {
                    name: "NextAuth.js",
                    level: 88,
                    color: "from-purple-600 to-pink-500",
                    icon: <Shield className="w-4 h-4" />,
                    projects: 7
                },
                {
                    name: "JWT",
                    level: 92,
                    color: "from-gray-700 to-gray-500",
                    icon: <Lock className="w-4 h-4" />,
                    projects: 10
                },
                {
                    name: "OAuth 2.0",
                    level: 83,
                    color: "from-blue-500 to-cyan-400",
                    icon: <Lock className="w-4 h-4" />,
                    projects: 6
                },
                {
                    name: "Firebase Auth",
                    level: 85,
                    color: "from-yellow-600 to-orange-400",
                    icon: <Shield className="w-4 h-4" />,
                    projects: 5
                },
                {
                    name: "Rate Limiting",
                    level: 80,
                    color: "from-green-600 to-emerald-400",
                    icon: <Zap className="w-4 h-4" />,
                    projects: 4
                },
            ]
        },
        {
            icon: <Brain className="w-6 h-6 lg:w-8 lg:h-8" />,
            title: "Architecture",
            mobileTitle: "Architecture",
            description: "System design and patterns",
            skills: [
                {
                    name: "Clean Architecture",
                    level: 85,
                    color: "from-teal-500 to-cyan-400",
                    icon: <Brain className="w-4 h-4" />,
                    projects: 8
                },
                {
                    name: "System Design",
                    level: 88,
                    color: "from-orange-600 to-yellow-500",
                    icon: <Layers className="w-4 h-4" />,
                    projects: 6
                },
                {
                    name: "Testing",
                    level: 80,
                    color: "from-green-600 to-emerald-400",
                    icon: <Wrench className="w-4 h-4" />,
                    projects: 7
                },
                {
                    name: "Performance",
                    level: 87,
                    color: "from-indigo-600 to-purple-500",
                    icon: <Zap className="w-4 h-4" />,
                    projects: 9
                },
                {
                    name: "MVC/MVVM",
                    level: 90,
                    color: "from-blue-600 to-blue-400",
                    icon: <Layers className="w-4 h-4" />,
                    projects: 10
                },
            ]
        }
    ];

    const floatingAnimation = {
        y: [-5, 5],
        transition: {
            duration: 2,
            repeat: Infinity,
            repeatType: "reverse" as const,
            ease: "easeInOut" as const
        }
    };

    const getCategoryProgress = (category: typeof skillCategories[0]) => {
        const total = category.skills.reduce((acc, skill) => acc + skill.level, 0);
        return total / category.skills.length;
    };

    const getProficiencyLevel = (average: number) => {
        if (average >= 90) return "Expert";
        if (average >= 80) return "Advanced";
        if (average >= 70) return "Intermediate";
        return "Proficient";
    };

    const handleDistributionClick = (catIndex: number, categoryTitle: string) => {
        setActiveCategory(catIndex);
        setMobileMenuOpen(false);

        setAnimatedItems(prev => ({
            ...prev,
            [categoryTitle]: true
        }));

        setTimeout(() => {
            setAnimatedItems(prev => ({
                ...prev,
                [categoryTitle]: false
            }));
        }, 1000);
    };

    return (
        <section id="skills" className="py-12 lg:py-20 relative overflow-hidden">
            {/* Animated Background Elements */}
            <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="absolute top-10 lg:top-20 left-5 lg:left-10 w-48 h-48 lg:w-72 lg:h-72 rounded-full bg-gradient-to-r from-cosmic-primary/10 via-cosmic-secondary/5 to-transparent blur-3xl"
            />
            <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.3 }}
                className="absolute bottom-10 lg:bottom-20 right-5 lg:right-10 w-40 h-40 lg:w-64 lg:h-64 rounded-full bg-gradient-to-r from-cosmic-accent/10 via-cosmic-primary/5 to-transparent blur-3xl"
            />

            {/* Floating Particles */}
            {[...Array(3)].map((_, i) => (
                <motion.div
                    key={i}
                    animate={floatingAnimation}
                    className="absolute w-1 h-1 bg-cosmic-primary/30 rounded-full hidden lg:block"
                    style={{
                        left: `${20 + i * 15}%`,
                        top: `${20 + i * 10}%`,
                    }}
                />
            ))}

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Header - Responsive */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
                    className="text-center mb-8 lg:mb-16"
                >
                    <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        whileInView={{ scale: 1, rotate: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                        className="inline-flex items-center px-4 py-2 lg:px-6 lg:py-3 rounded-full glass-effect mb-4 lg:mb-6 border border-cosmic-secondary/30 shadow-cosmic"
                    >
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            className="mr-2 lg:mr-3"
                        >
                            <Cpu className="w-4 h-4 lg:w-5 lg:h-5 text-cosmic-accent" />
                        </motion.div>
                        <span className="text-sm lg:text-base font-semibold tracking-wide bg-gradient-to-r from-cosmic-secondary to-cosmic-accent bg-clip-text text-transparent">
                            TECHNICAL MASTERY
                        </span>
                        <motion.div
                            animate={{ rotate: -360 }}
                            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                            className="ml-2 lg:ml-3"
                        >
                            <Sparkles className="w-4 h-4 lg:w-5 lg:h-5 text-cosmic-primary" />
                        </motion.div>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, duration: 0.7 }}
                        className="text-3xl md:text-5xl lg:text-7xl xl:text-8xl font-heading font-bold mb-4 lg:mb-6"
                    >
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cosmic-secondary via-white to-cosmic-accent">
                            Technical
                        </span>
                        <br />
                        <motion.span
                            className="text-gradient-primary relative inline-block"
                            whileHover={{ scale: isMobile ? 1 : 1.05 }}
                        >
                            Arsenal
                            <motion.span
                                animate={{ width: ["0%", "100%", "0%"] }}
                                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                                className="absolute -bottom-1 lg:-bottom-2 left-0 h-0.5 lg:h-1 bg-gradient-to-r from-cosmic-secondary to-cosmic-accent rounded-full"
                            />
                        </motion.span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="text-base md:text-lg lg:text-xl xl:text-2xl text-cosmic-text-secondary max-w-2xl lg:max-w-4xl mx-auto leading-relaxed px-4"
                    >
                        Mastery in both <span className="text-cosmic-secondary font-semibold">MERN</span> and
                        <span className="text-cosmic-primary font-semibold"> PREN</span> stacks with extensive experience in building
                        <span className="text-cosmic-accent font-semibold"> scalable, production-ready</span> applications.
                    </motion.p>
                </motion.div>

                {/* Responsive Layout */}
                <MobileCategoryCards
                    skillCategories={skillCategories}
                    activeCategory={activeCategory}
                    setActiveCategory={setActiveCategory}
                    mobileMenuOpen={mobileMenuOpen}
                    setMobileMenuOpen={setMobileMenuOpen}
                    animatedItems={animatedItems}
                    handleDistributionClick={handleDistributionClick}
                    getCategoryProgress={getCategoryProgress}
                    getProficiencyLevel={getProficiencyLevel}
                />
                <DesktopLayout
                    skillCategories={skillCategories}
                    activeCategory={activeCategory}
                    setActiveCategory={setActiveCategory}
                    hoveredSkill={hoveredSkill}
                    setHoveredSkill={setHoveredSkill}
                    animatedItems={animatedItems}
                    handleDistributionClick={handleDistributionClick}
                    getCategoryProgress={getCategoryProgress}
                    getProficiencyLevel={getProficiencyLevel}
                />
            </div>
        </section>
    );
};

export default SkillsSection;